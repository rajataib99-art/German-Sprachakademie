import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '2mb' }));

// Dedicated v1beta client for Gemini 3.8 TTS (required for speech_config & speech_metadata)
let audioAiClient: GoogleGenAI | null = null;
function getAudioAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in the server environment.');
  }
  if (!audioAiClient) {
    audioAiClient = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return audioAiClient;
}

const ALLOWED_TTS_VOICES = new Set(['Kore', 'Puck', 'Charon', 'Fenrir', 'Zephyr']);
const TTS_CACHE_MAX = 150;
const ttsCache = new Map<string, Buffer>();

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in the server environment.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function getApiStatusMessage(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('GEMINI_API_KEY is not configured')) {
    return {
      status: 503,
      message: 'AI features are currently unavailable because no API key is configured. All local lessons, cheat sheets, exercises, and dynamic offline TELC exams remain fully usable.',
    };
  }
  if (raw.includes('PERMISSION_DENIED') || raw.includes('API_KEY_INVALID') || raw.includes('403')) {
    return {
      status: 403,
      message: 'The configured API key was rejected. Please verify your key in Settings > Secrets.',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      message: 'API rate limit or quota reached. You can retry shortly or use the offline dynamic TELC generator.',
    };
  }
  return { status: 500, message: raw || 'Unexpected error communicating with the AI service.' };
}

// Health & availability check (never leaks key value)
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, aiConfigured: Boolean(process.env.GEMINI_API_KEY) });
});

// 0. Native German Studio Text-to-Speech (Gemini 3.8 Flash Lite TTS with server cache)
app.get('/api/tts/status', (_req, res) => {
  res.json({ available: Boolean(process.env.GEMINI_API_KEY), voices: Array.from(ALLOWED_TTS_VOICES) });
});

app.post('/api/tts', async (req, res) => {
  try {
    const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    if (!rawText) {
      res.status(400).json({ error: 'Text is required for speech synthesis.' });
      return;
    }
    const text = rawText.slice(0, 1200);
    const requestedVoice = typeof req.body?.voice === 'string' ? req.body.voice : 'Kore';
    const voice = ALLOWED_TTS_VOICES.has(requestedVoice) ? requestedVoice : 'Kore';
    const style =
      typeof req.body?.style === 'string' && req.body.style.trim()
        ? req.body.style.trim().slice(0, 240)
        : 'Warm, natural, crystal-clear native Standard German (Hochdeutsch) speaker and certified TELC German examiner. Authentic pronunciation, natural intonation and phrasing, no robotic cadence.';

    const cacheKey = `${voice}::${style}::${text}`;
    const cached = ttsCache.get(cacheKey);
    if (cached) {
      // Refresh LRU order
      ttsCache.delete(cacheKey);
      ttsCache.set(cacheKey, cached);
      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Cache-Control', 'private, max-age=86400');
      res.setHeader('X-TTS-Cache', 'hit');
      res.send(cached);
      return;
    }

    const audioAi = getAudioAiClient();
    const interaction = await audioAi.interactions.create({
      model: 'gemini-3.8-flash-lite-tts',
      input: [
        {
          type: 'text',
          text,
          annotations: [
            {
              type: 'speech_metadata',
              style,
            },
          ],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [
          {
            language: 'de-DE',
            voice,
          },
        ],
      },
      store: false,
    });

    const base64Audio = interaction.output_audio?.data;
    if (!base64Audio) {
      res.status(502).json({ error: 'No audio data returned by the speech synthesis service.' });
      return;
    }

    const wavBuffer = Buffer.from(base64Audio, 'base64');
    if (ttsCache.size >= TTS_CACHE_MAX) {
      const oldestKey = ttsCache.keys().next().value;
      if (oldestKey) ttsCache.delete(oldestKey);
    }
    ttsCache.set(cacheKey, wavBuffer);

    res.setHeader('Content-Type', 'audio/wav');
    res.setHeader('Cache-Control', 'private, max-age=86400');
    res.setHeader('X-TTS-Cache', 'miss');
    res.send(wavBuffer);
  } catch (err) {
    const info = getApiStatusMessage(err);
    res.status(info.status).json({ error: info.message });
  }
});

// 1. Context-aware AI German Tutor
app.post('/api/tutor', async (req, res) => {
  try {
    const { message, history = [], context = {}, germanOnly = false } = req.body ?? {};
    if (!message || typeof message !== 'string') {
      res.status(400).json({ error: 'A message string is required.' });
      return;
    }

    const ai = getAiClient();
    const level = context.level || 'A1';
    const completedLessons = context.completedLessons ?? 0;
    const vocabMastered = context.vocabMastered ?? 0;
    const recentMistakes = Array.isArray(context.recentMistakes)
      ? context.recentMistakes.slice(0, 8).map((m: { question?: string; userAnswer?: string; correctAnswer?: string; topic?: string }) =>
          `- [${m.topic || 'General'}] "${m.question || ''}" | learner wrote: "${m.userAnswer || ''}" | correct: "${m.correctAnswer || ''}"`
        ).join('\n')
      : 'None recorded yet.';

    const systemInstruction = `You are a patient, expert German language teacher inside Sprachakademie (a personal A1–B1 & TELC exam preparation academy).
Learner profile:
- Current CEFR level: ${level}
- Completed lessons: ${completedLessons}
- Vocabulary learned: ${vocabMastered}
- Recent mistakes:
${recentMistakes}

Guidelines:
- ${germanOnly ? 'Respond in clear, natural German appropriate for CEFR ' + level + '. Keep sentences clear and idiomatic.' : 'Explain grammar and feedback clearly in English, with natural German examples and English translations.'}
- Always double-check German noun genders (der/die/das), cases, adjective endings, and verb positions before answering.
- When correcting a sentence, show: (1) Corrected sentence, (2) What changed & why, (3) One short follow-up practice prompt.
- Format cleanly with short paragraphs and plain bullet points. Do not invent fake progress numbers.`;

    const transcript = (Array.isArray(history) ? history.slice(-10) : [])
      .map((turn: { role?: string; text?: string }) => `${turn.role === 'assistant' ? 'Tutor' : 'Learner'}: ${turn.text || ''}`)
      .join('\n\n');

    const prompt = transcript
      ? `${transcript}\n\nLearner: ${message}\n\nTutor:`
      : message;

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: prompt,
      system_instruction: systemInstruction,
      store: false,
    });

    res.json({ reply: interaction.output_text || 'I could not generate a response. Please try again.' });
  } catch (err) {
    const info = getApiStatusMessage(err);
    res.status(info.status).json({ error: info.message });
  }
});

// 2. Writing & Speaking Feedback Evaluator
app.post('/api/check-writing', async (req, res) => {
  try {
    const { text, prompt, level = 'A1', contentPoints = [], mode = 'writing' } = req.body ?? {};
    if (!text || typeof text !== 'string' || text.trim().length < 3) {
      res.status(400).json({ error: 'Please write or record a German response first.' });
      return;
    }

    const ai = getAiClient();
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: `You are a TELC-certified German examiner grading a learner's ${mode} submission at CEFR level ${level}. Be encouraging, precise, and accurate with German grammar. Return strictly valid JSON matching the requested schema.`,
      input: `Task Prompt: ${prompt || 'General German response'}
Required Content Points: ${Array.isArray(contentPoints) ? contentPoints.join(' | ') : 'Cover the prompt clearly.'}
CEFR Level: ${level}

Learner's German submission:
"""
${text.trim()}
"""

Evaluate grammar, vocabulary, word order, register (du/Sie), and task completion.`,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            scoreOutOf100: { type: 'integer' },
            summary: { type: 'string' },
            strengths: { type: 'array', items: { type: 'string' } },
            corrections: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  original: { type: 'string' },
                  corrected: { type: 'string' },
                  explanation: { type: 'string' },
                },
                required: ['original', 'corrected', 'explanation'],
              },
            },
            improvedVersion: { type: 'string' },
            nextTip: { type: 'string' },
          },
          required: ['scoreOutOf100', 'summary', 'strengths', 'corrections', 'improvedVersion', 'nextTip'],
        },
      },
    });

    const parsed = JSON.parse(interaction.output_text || '{}');
    res.json(parsed);
  } catch (err) {
    const info = getApiStatusMessage(err);
    res.status(info.status).json({ error: info.message });
  }
});

function parseJsonSafe(raw: string): Record<string, unknown> {
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  const parsed = JSON.parse(cleaned || '{}');
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('AI returned an unexpected non-object response.');
  }
  return parsed as Record<string, unknown>;
}

function isValidExamPayload(exam: Record<string, unknown>): boolean {
  return (
    typeof exam.title === 'string' &&
    Array.isArray(exam.reading) &&
    exam.reading.length > 0 &&
    Array.isArray(exam.listening) &&
    exam.listening.length > 0 &&
    Array.isArray(exam.grammar) &&
    exam.grammar.length > 0 &&
    Boolean(exam.writing && typeof exam.writing === 'object') &&
    Array.isArray(exam.speaking) &&
    exam.speaking.length > 0
  );
}

// 3. Dynamic Every-Time TELC Exam Generator (unique every call)
app.post('/api/telc/generate', async (req, res) => {
  try {
    const { level = 'A1', avoidTopics = [] } = req.body ?? {};
    const validLevels = ['A1', 'A2', 'B1', 'A2-B1'];
    const targetLevel = validLevels.includes(level) ? level : 'A1';
    const seed = `${Date.now()}-${Math.floor(Math.random() * 100000)}`;

    const ai = getAiClient();
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      generation_config: {
        thinking_level: 'low',
      },
      system_instruction: `You are an expert German curriculum designer creating 100% ORIGINAL practice mock examinations modeled on the structure of telc Deutsch ${targetLevel}. Never reproduce copyrighted TELC exam papers. Every exam must be fresh, realistic, natural German, and grammatically spotless. Verify every single question's correctIndex matches the options array accurately. Keep texts concise and authentic. Return strictly valid JSON.`,
      input: `Generate a brand-new, unique practice simulation for telc Deutsch ${targetLevel} (Unique Seed: ${seed}).
Avoid reusing these recent themes/titles: ${Array.isArray(avoidTopics) && avoidTopics.length ? avoidTopics.join(', ') : 'none'}.

Include:
- title: A descriptive German/English title for this unique mock set
- reading: 3 original reading items (each with partTitle, germanText, englishTranslation, and 2 multiple-choice questions with options[4], correctIndex 0-3, explanation)
- listening: 2 original listening scripts (realistic everyday dialogues or announcements with title, situation, speakers, scriptGerman, scriptEnglish, and 2 multiple-choice questions each with options[4], correctIndex 0-3, explanation)
- grammar: 6 original Sprachbausteine / grammar fill-in-the-blank multiple-choice questions (with question containing ___, options[4], correctIndex 0-3, explanation, topic)
- writing: 1 authentic writing prompt with germanPrompt, englishInstructions, register ("informell" or "formell"), contentPoints (3-4 bullet strings), minWords, and modelAnswer
- speaking: 2 speaking tasks — Teil 2 (theme/presentation/info exchange) and Teil 3 (planning together / negotiation), each with part, germanPrompt, englishInstructions, usefulPhrases (4 strings), sampleAnswer`,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            title: { type: 'string' },
            reading: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  partTitle: { type: 'string' },
                  germanText: { type: 'string' },
                  englishTranslation: { type: 'string' },
                  questions: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        question: { type: 'string' },
                        options: { type: 'array', items: { type: 'string' } },
                        correctIndex: { type: 'integer' },
                        explanation: { type: 'string' },
                      },
                      required: ['question', 'options', 'correctIndex', 'explanation'],
                    },
                  },
                },
                required: ['partTitle', 'germanText', 'englishTranslation', 'questions'],
              },
            },
            listening: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  title: { type: 'string' },
                  situation: { type: 'string' },
                  speakers: { type: 'string' },
                  scriptGerman: { type: 'string' },
                  scriptEnglish: { type: 'string' },
                  questions: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        question: { type: 'string' },
                        options: { type: 'array', items: { type: 'string' } },
                        correctIndex: { type: 'integer' },
                        explanation: { type: 'string' },
                      },
                      required: ['question', 'options', 'correctIndex', 'explanation'],
                    },
                  },
                },
                required: ['title', 'situation', 'speakers', 'scriptGerman', 'scriptEnglish', 'questions'],
              },
            },
            grammar: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  topic: { type: 'string' },
                  question: { type: 'string' },
                  options: { type: 'array', items: { type: 'string' } },
                  correctIndex: { type: 'integer' },
                  explanation: { type: 'string' },
                },
                required: ['topic', 'question', 'options', 'correctIndex', 'explanation'],
              },
            },
            writing: {
              type: 'object',
              properties: {
                germanPrompt: { type: 'string' },
                englishInstructions: { type: 'string' },
                register: { type: 'string' },
                contentPoints: { type: 'array', items: { type: 'string' } },
                minWords: { type: 'integer' },
                modelAnswer: { type: 'string' },
              },
              required: ['germanPrompt', 'englishInstructions', 'register', 'contentPoints', 'minWords', 'modelAnswer'],
            },
            speaking: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  part: { type: 'string' },
                  germanPrompt: { type: 'string' },
                  englishInstructions: { type: 'string' },
                  usefulPhrases: { type: 'array', items: { type: 'string' } },
                  sampleAnswer: { type: 'string' },
                },
                required: ['part', 'germanPrompt', 'englishInstructions', 'usefulPhrases', 'sampleAnswer'],
              },
            },
          },
          required: ['title', 'reading', 'listening', 'grammar', 'writing', 'speaking'],
        },
      },
    });

    const exam = parseJsonSafe(interaction.output_text || '{}');
    if (!isValidExamPayload(exam)) {
      res.status(502).json({ error: 'The generated exam was incomplete. Please try again.' });
      return;
    }

    res.json({
      id: `AI-${targetLevel}-${Date.now()}`,
      level: targetLevel,
      source: 'ai',
      createdAt: new Date().toISOString(),
      ...exam,
    });
  } catch (err) {
    const info = getApiStatusMessage(err);
    res.status(info.status).json({ error: info.message });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Sprachakademie server listening on http://localhost:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
