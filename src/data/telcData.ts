import { GeneratedTelcExam, TelcExamLevel } from '../types/academy';
import { randomizeGeneratedExam } from '../utils/random';
import { GRAMMAR_TOPICS } from './grammarData';
import { CHEAT_SHEET_QUIZZES_50 } from './cheatSheetQuizzes';
import { LISTENING_ACTIVITIES, READING_PASSAGES, SPEAKING_TASKS, WRITING_TASKS } from './skillsData';

export interface TelcExamBlueprint {
  level: TelcExamLevel;
  officialName: string;
  subtitle: string;
  durationTotalMin: number;
  passRule: string;
  sections: { name: string; duration: string; points: string; details: string }[];
  strategies: string[];
}

export const TELC_BLUEPRINTS: TelcExamBlueprint[] = [
  {
    level: 'A1',
    officialName: 'Start Deutsch 1 / telc Deutsch A1',
    subtitle: 'Entry-level everyday communication',
    durationTotalMin: 80,
    passRule: '60 / 100 points overall (no separate written/oral hurdle).',
    sections: [
      { name: 'Hören (Listening)', duration: '20 min', points: '25 pts', details: '3 parts: short dialogues, public announcements, phone messages.' },
      { name: 'Lesen (Reading)', duration: '25 min', points: '25 pts', details: '3 parts: short notes/emails, ads/websites, signs & notices.' },
      { name: 'Schreiben (Writing)', duration: '20 min', points: '25 pts', details: 'Form completion (5 fields) + short email (~30 words, 3 bullet points).' },
      { name: 'Sprechen (Speaking)', duration: '15 min', points: '25 pts', details: 'Teil 1: Introduce yourself · Teil 2: Ask/answer questions with cards · Teil 3: Polite requests.' },
    ],
    strategies: [
      'Underline W-words and numbers (dates, prices, times) before listening starts.',
      'In Schreiben, write all 3 bullet points clearly — spelling perfection matters less than completeness.',
      'In Sprechen Teil 3, always pair your request with "bitte" and "Vielen Dank!".',
    ],
  },
  {
    level: 'A2',
    officialName: 'Start Deutsch 2 / telc Deutsch A2',
    subtitle: 'Routine situations, travel & personal experiences',
    durationTotalMin: 90,
    passRule: '60 / 100 points overall.',
    sections: [
      { name: 'Hören (Listening)', duration: '20 min', points: '25 pts', details: '3 parts: voicemail/announcements, radio news/tips, conversations.' },
      { name: 'Lesen (Reading)', duration: '25 min', points: '25 pts', details: '3 parts: department directory/ads, article detail questions, classifieds.' },
      { name: 'Schreiben (Writing)', duration: '25 min', points: '25 pts', details: 'Form filling + informal/semi-formal email (~50 words, 3 bullet points).' },
      { name: 'Sprechen (Speaking)', duration: '15 min', points: '25 pts', details: 'Teil 1: Introduce yourself · Teil 2: Conversation about everyday topic · Teil 3: Negotiate/plan something together.' },
    ],
    strategies: [
      'Master Perfekt (haben/sein + Partizip II) for talking about past holidays and weekends.',
      'Use "weil" and "dass" correctly in your email to earn higher grammar points.',
      'In Sprechen Teil 3, actively suggest times AND react to your partner’s ideas.',
    ],
  },
  {
    level: 'B1',
    officialName: 'Zertifikat Deutsch / telc Deutsch B1',
    subtitle: 'Independent user — workplace, opinions & complex texts',
    durationTotalMin: 165,
    passRule: '60% in written part (135/225) AND 60% in oral part (45/75).',
    sections: [
      { name: 'Lesen + Sprachbausteine', duration: '90 min', points: '120 pts', details: 'Reading Parts 1–3 (headings, article, ads) + Grammar cloze Parts 1–2.' },
      { name: 'Hören (Listening)', duration: '30 min', points: '75 pts', details: '3 parts: global understanding, radio interview details, short announcements.' },
      { name: 'Schreiben (Writing)', duration: '30 min', points: '45 pts', details: 'Personal or semi-formal email responding to 4 mandatory bullet points (~100–120 words).' },
      { name: 'Sprechen (Speaking)', duration: '15 min (+20m prep)', points: '75 pts', details: 'Teil 1: Get to know each other · Teil 2: Discuss a topic / short presentation · Teil 3: Plan an event together.' },
    ],
    strategies: [
      'Never skip Sprachbausteine — practice prepositions, adjective endings, and connectors daily.',
      'Hit ALL 4 bullet points in Schreiben with a clear greeting, paragraph structure, and sign-off.',
      'In Sprechen Teil 2, use B1 connectors: "Einerseits... andererseits", "Obwohl", "Meiner Meinung nach".',
    ],
  },
  {
    level: 'A2-B1',
    officialName: 'telc Deutsch A2·B1 (Dual-Level Exam)',
    subtitle: 'Single exam awarding either A2 or B1 based on your score',
    durationTotalMin: 120,
    passRule: 'A2 or B1 certificate awarded based on combined written & oral competency thresholds.',
    sections: [
      { name: 'Hören (Listening)', duration: '25 min', points: '40 pts', details: 'Everyday dialogues, public announcements, radio reports (4 parts).' },
      { name: 'Lesen & Sprachbausteine', duration: '45 min', points: '50 pts', details: 'Practical notices, emails, news texts, and grammar cloze.' },
      { name: 'Schreiben (Writing)', duration: '30 min', points: '30 pts', details: 'Write a message or email choosing between two prompts (A2–B1 register).' },
      { name: 'Sprechen (Speaking)', duration: '15 min', points: '30 pts', details: 'Teil 1: Self-intro · Teil 2: Picture/topic discussion · Teil 3: Plan together.' },
    ],
    strategies: [
      'Remember A2·B1 uses a different structure from standalone B1 — always practice timed reading + Sprachbausteine together.',
      'To push from A2 to B1, include subordinate clauses (weil, dass, wenn, obwohl) in both Writing and Speaking.',
    ],
  },
];

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Offline Dynamic Exam Assembler — creates a fresh randomized combination every single attempt
// prioritizing unseen items tracked in localStorage!
export function generateOfflineDynamicExam(
  level: TelcExamLevel,
  seenIds: string[] = []
): GeneratedTelcExam {
  const seenSet = new Set(seenIds);
  const allowedLevels = level === 'A2-B1' ? ['A2', 'B1'] : [level];

  const pickFresh = <T extends { id?: string }>(pool: T[], count: number): T[] => {
    const preferred = pool.filter((x) => allowedLevels.includes((x as { level?: string }).level || ''));
    const source = preferred.length >= count ? preferred : pool;
    const unseen = shuffle(source.filter((x) => !x.id || !seenSet.has(x.id)));
    const seen = shuffle(source.filter((x) => x.id && seenSet.has(x.id)));
    return [...unseen, ...seen].slice(0, count);
  };

  const readingPool = READING_PASSAGES;
  const listeningPool = LISTENING_ACTIVITIES;
  const writingPool = WRITING_TASKS;
  const speakingPool = SPEAKING_TASKS;

  const grammarPool = [
    ...GRAMMAR_TOPICS.flatMap((g) => g.practice),
    ...Object.values(CHEAT_SHEET_QUIZZES_50).flat(),
  ].filter((q) => q.type === 'multiple_choice' && q.options && q.options.length >= 3);

  const selectedReading = pickFresh(readingPool, 3);
  const selectedListening = pickFresh(listeningPool, 2);
  const selectedGrammar = pickFresh(grammarPool, 6);
  const selectedWriting = pickFresh(writingPool, 1)[0];
  const selectedSpeaking = pickFresh(speakingPool, 2);

  const usedSeedKeys = [
    ...selectedReading.map((r) => r.id),
    ...selectedListening.map((l) => l.id),
    ...selectedGrammar.map((g) => g.id),
    selectedWriting?.id || '',
    ...selectedSpeaking.map((s) => s.id),
  ].filter(Boolean);

  const runNumber = Math.floor(100 + Math.random() * 899);

  return randomizeGeneratedExam({
    id: `LOC-${level}-${Date.now()}`,
    level,
    title: `telc Deutsch ${level} Practice Simulation #${runNumber}`,
    source: 'local',
    createdAt: new Date().toISOString(),
    usedSeedKeys,
    reading: selectedReading.map((r, i) => ({
      partTitle: `Teil ${i + 1}: ${r.title} (${r.format})`,
      germanText: r.germanText,
      englishTranslation: r.englishTranslation,
      questions: r.questions.map((q) => ({
        question: q.question,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
      })),
    })),
    listening: selectedListening.map((l) => ({
      title: l.title,
      situation: l.situation,
      speakers: l.speakers,
      scriptGerman: l.scriptLines.map((line) => `${line.speaker}: ${line.de}`).join(' '),
      scriptEnglish: l.scriptLines.map((line) => `${line.speaker}: ${line.en}`).join('\n'),
      questions: l.questions.map((q) => ({
        question: q.question,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
      })),
    })),
    grammar: selectedGrammar.map((g) => {
      const opts = shuffle(g.options || [g.answer]);
      return {
        topic: g.topic,
        question: g.question,
        options: opts,
        correctIndex: Math.max(0, opts.indexOf(g.answer)),
        explanation: g.explanation,
      };
    }),
    writing: {
      germanPrompt: selectedWriting.germanPrompt,
      englishInstructions: selectedWriting.englishInstructions,
      register: selectedWriting.register,
      contentPoints: selectedWriting.contentPoints,
      minWords: selectedWriting.minWords,
      modelAnswer: selectedWriting.modelAnswer,
    },
    speaking: selectedSpeaking.map((s) => ({
      part: s.part,
      germanPrompt: `${s.title} — ${s.prompt}`,
      englishInstructions: s.englishGuidance,
      usefulPhrases: s.usefulPhrases,
      sampleAnswer: s.sampleAnswer,
    })),
  });
}
