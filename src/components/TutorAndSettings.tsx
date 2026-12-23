import React, { useEffect, useRef, useState } from 'react';
import { Download, Loader2, Send, Upload, Volume2 } from 'lucide-react';
import { CURRICULUM_LESSONS } from '../data/curriculumData';
import { GRAMMAR_TOPICS } from '../data/grammarData';
import { VOCABULARY_DB } from '../data/vocabularyData';
import {
  ALL_FLASHCARDS,
  DIALOGUES_DB,
  LISTENING_ACTIVITIES,
  READING_PASSAGES,
  SPEAKING_TASKS,
  WRITING_TASKS,
} from '../data/skillsData';
import { TELC_PHRASES } from '../data/cheatSheetsData';
import { CHEAT_SHEET_QUIZZES_50 } from '../data/cheatSheetQuizzes';
import { SENTENCE_TOPIC_GROUPS } from '../data/sentenceBuilderData';
import { TELC_BLUEPRINTS } from '../data/telcData';
import { UserProgressState } from '../types/academy';
import { exportProgressJson } from '../utils/storage';
import {
  AudioEngineMode,
  checkStudioTtsAvailability,
  getRankedGermanVoices,
  RankedVoice,
  speakGerman,
  stopSpeaking,
  STUDIO_VOICES,
} from '../utils/speech';

/* ───────────── AI GERMAN TUTOR ───────────── */
interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

export const TutorView: React.FC<{ progress: UserProgressState }> = ({ progress }) => {
  const [messages, setMessages] = useState<ChatTurn[]>([
    {
      role: 'assistant',
      text: `Hallo! I am your personal German tutor. I know you are currently focusing on CEFR ${progress.currentLevel} (${progress.completedLessons.length} lessons completed, ${progress.mistakes.filter((m) => !m.resolved).length} open mistakes). Ask me to explain any grammar rule, check a German sentence, drill Dativ/Akkusativ verbs, or practice a TELC Sprechen Teil 2/3 conversation!`,
    },
  ]);
  const [input, setInput] = useState('');
  const [germanOnly, setGermanOnly] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = async (textToSend?: string) => {
    const content = (textToSend ?? input).trim();
    if (!content || loading) return;

    const nextHistory = [...messages, { role: 'user' as const, text: content }];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);
    setError(null);

    try {
      const resp = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: content,
          history: messages.slice(-8),
          germanOnly,
          context: {
            level: progress.currentLevel,
            completedLessons: progress.completedLessons.length,
            vocabMastered: progress.learnedVocabIds.length,
            recentMistakes: progress.mistakes.filter((m) => !m.resolved).slice(0, 6),
          },
        }),
      });
      const contentType = resp.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('The AI Tutor requires the backend server and is not available on static GitHub Pages hosting.');
      }
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Tutor request failed.');
      setMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to reach AI Tutor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">AI German Tutor</h1>
          <p className="mt-1 text-sm text-slate-600">
            Adapts explanations to your active {progress.currentLevel} level and recent mistakes.
          </p>
        </div>
        <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={germanOnly}
            onChange={(e) => setGermanOnly(e.target.checked)}
            className="rounded border-slate-300"
          />
          German-only immersion mode
        </label>
      </div>

      {/* Starter prompts */}
      <div className="flex flex-wrap gap-2">
        {[
          'Explain when to use Dativ vs. Akkusativ with 5 examples',
          'Check my recent mistakes and quiz me on my weakest rule',
          'Give me a TELC B1 Sprechen Teil 3 planning role-play',
          'Correct this sentence: Gestern ich habe nach Berlin gefahren weil ich will arbeiten.',
        ].map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => sendMessage(prompt)}
            className="text-xs px-3 py-1.5 bg-white border border-slate-200 hover:border-blue-400 rounded-lg text-slate-700 cursor-pointer"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Chat container */}
      <div className="bg-white border border-slate-200 rounded-xl flex flex-col h-[500px]">
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  m.role === 'user'
                    ? 'bg-blue-700 text-white'
                    : 'bg-slate-50 border border-slate-200 text-slate-900'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          {loading && <div className="text-xs text-slate-500">Tutor is writing...</div>}
        </div>

        {error && <div className="mx-5 mb-2 p-2.5 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-800">{error}</div>}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="p-3 border-t border-slate-200 flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a grammar question or paste a German sentence to correct..."
            className="flex-1 px-4 py-2.5 text-sm border border-slate-300 rounded-lg bg-white"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 rounded-lg cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

/* ───────────── SETTINGS, BACKUP & CONTENT INVENTORY ───────────── */
export const SettingsView: React.FC<{
  progress: UserProgressState;
  onImport: (data: UserProgressState) => void;
  onReset: () => void;
  onChangeSpeechRate: (rate: number) => void;
  onChangeAudioPrefs: (prefs: { audioEngine?: AudioEngineMode; studioVoice?: string; browserVoiceName?: string }) => void;
}> = ({ progress, onImport, onReset, onChangeSpeechRate, onChangeAudioPrefs }) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [studioStatus, setStudioStatus] = useState<'checking' | 'available' | 'offline'>('checking');
  const [browserVoices, setBrowserVoices] = useState<RankedVoice[]>([]);
  const [testingVoice, setTestingVoice] = useState<'idle' | 'loading' | 'playing'>('idle');
  const [lastVoiceSource, setLastVoiceSource] = useState<'studio' | 'browser' | null>(null);

  useEffect(() => {
    let active = true;
    checkStudioTtsAvailability(true).then((ok) => {
      if (active) setStudioStatus(ok ? 'available' : 'offline');
    });
    const refreshVoices = () => setBrowserVoices(getRankedGermanVoices());
    refreshVoices();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
      return () => {
        active = false;
        window.speechSynthesis.removeEventListener?.('voiceschanged', refreshVoices);
      };
    }
    return () => {
      active = false;
    };
  }, []);

  const testVoice = () => {
    if (testingVoice !== 'idle') {
      stopSpeaking();
      setTestingVoice('idle');
      return;
    }
    setTestingVoice('loading');
    speakGerman(
      'Guten Tag! Herzlich willkommen zur Prüfung telc Deutsch A1. Ich spreche klar und deutlich Hochdeutsch.',
      {
        rate: progress.speechRate,
        forceEngine: progress.audioEngine || 'studio',
        voice: progress.studioVoice || 'Kore',
        onLoading: () => setTestingVoice('loading'),
        onStart: () => setTestingVoice('playing'),
        onSourceUsed: (src) => setLastVoiceSource(src),
        onEnd: () => setTestingVoice('idle'),
      }
    );
  };

  const exportVocabCsv = () => {
    const header = 'ID,Level,Topic,Article,German,Plural,English,Example DE,Example EN';
    const rows = VOCABULARY_DB.map((v) =>
      [v.id, v.level, v.topic, v.article || '', v.german, v.plural || '', v.english, v.exampleDe, v.exampleEn]
        .map((val) => `"${String(val).replace(/"/g, '""')}"`)
        .join(',')
    );
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sprachakademie-vocabulary.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        onImport(parsed);
        setStatusMsg('Progress backup imported successfully!');
      } catch {
        setStatusMsg('Invalid JSON backup file. No changes made.');
      }
    };
    reader.readAsText(file);
  };

  const inventory = [
    ['Curriculum Lessons (A1–B1)', CURRICULUM_LESSONS.length],
    ['Grammar Topics with Tables & Drills', GRAMMAR_TOPICS.length],
    ['Vocabulary Entries', VOCABULARY_DB.length],
    ['Cheat Sheet Reference Sections', 9],
    ['Cheat Sheet Practice Questions (9 tabs × 100)', Object.values(CHEAT_SHEET_QUIZZES_50).flat().length],
    ['TELC Phrase Groups (Schreiben & Sprechen)', TELC_PHRASES.length],
    ['Sentence Builder Topics', SENTENCE_TOPIC_GROUPS.length],
    ['Sentence Builder Iterations', SENTENCE_TOPIC_GROUPS.reduce((sum, g) => sum + g.iterations.length, 0)],
    ['Reading Passages', READING_PASSAGES.length],
    ['Listening Scripts', LISTENING_ACTIVITIES.length],
    ['Writing Tasks', WRITING_TASKS.length],
    ['Speaking Tasks', SPEAKING_TASKS.length],
    ['Everyday Dialogues', DIALOGUES_DB.length],
    ['Flashcards (Spaced Repetition)', ALL_FLASHCARDS.length],
    ['TELC Exam Blueprints', TELC_BLUEPRINTS.length],
    ['Study Planner Days', 112],
  ];

  const activeEngine: AudioEngineMode = progress.audioEngine || 'studio';
  const activeVoice = progress.studioVoice || 'Kore';

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Settings, Voice Studio & Backup</h1>
        <p className="mt-1 text-sm text-slate-600">Customize your native German pronunciation voice and manage local backups.</p>
      </div>

      {/* Native German Pronunciation Studio */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900">German Pronunciation & Voice Studio</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Uses natural studio Hochdeutsch pronunciation when connected, with automatic neural browser fallback offline or on static hosting.
            </p>
          </div>
          <span className="text-xs font-medium text-slate-600">
            {studioStatus === 'checking'
              ? 'Checking studio audio...'
              : studioStatus === 'available'
                ? 'Studio Hochdeutsch: Ready'
                : 'Offline / Static: Using best device voice'}
          </span>
        </div>

        {/* Engine Toggle */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onChangeAudioPrefs({ audioEngine: 'studio' })}
            className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
              activeEngine === 'studio'
                ? 'bg-blue-50 border-blue-600 text-blue-900'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
            }`}
          >
            <div className="text-sm font-semibold">Studio Native German (Recommended)</div>
            <div className="text-xs opacity-80 mt-0.5">Natural examiner-grade Hochdeutsch pronunciation with instant replay caching.</div>
          </button>
          <button
            type="button"
            onClick={() => onChangeAudioPrefs({ audioEngine: 'browser' })}
            className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
              activeEngine === 'browser'
                ? 'bg-blue-50 border-blue-600 text-blue-900'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
            }`}
          >
            <div className="text-sm font-semibold">Device Browser Voice (Instant Offline)</div>
            <div className="text-xs opacity-80 mt-0.5">Uses the highest-ranked Neural / Natural German voice installed on your device.</div>
          </button>
        </div>

        {/* Studio Voice Selector */}
        {activeEngine === 'studio' && (
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-600">Studio Speaker (Hochdeutsch)</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {STUDIO_VOICES.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => onChangeAudioPrefs({ studioVoice: v.id })}
                  className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                    activeVoice === v.id
                      ? 'bg-blue-700 text-white border-blue-700'
                      : 'bg-white text-slate-800 border-slate-200 hover:border-blue-400'
                  }`}
                >
                  <div className="text-xs font-semibold">{v.label}</div>
                  <div className={`text-[11px] mt-0.5 ${activeVoice === v.id ? 'text-blue-100' : 'text-slate-500'}`}>
                    {v.description}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Fallback / Device Voice Picker */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-600">
            {activeEngine === 'browser' ? 'Selected German Device Voice' : 'Offline Fallback German Voice'}
          </label>
          {browserVoices.length === 0 ? (
            <p className="text-xs text-slate-500">
              No local German voices detected by this browser yet. For natural offline voices, use Microsoft Edge (Seraphina / Conrad Online Natural) or Chrome / Safari with German voice packs enabled.
            </p>
          ) : (
            <select
              value={progress.browserVoiceName || ''}
              onChange={(e) => onChangeAudioPrefs({ browserVoiceName: e.target.value })}
              className="w-full sm:w-96 px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white text-slate-800"
            >
              <option value="">Auto-select highest quality ({browserVoices[0].voice.name} · {browserVoices[0].qualityLabel})</option>
              {browserVoices.map((rv) => (
                <option key={rv.voice.name} value={rv.voice.name}>
                  {rv.voice.name} ({rv.voice.lang}) — {rv.qualityLabel}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Speed + Test */}
        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-slate-600">Speed</span>
            <input
              type="range"
              min={0.65}
              max={1.25}
              step={0.05}
              value={progress.speechRate}
              onChange={(e) => onChangeSpeechRate(Number(e.target.value))}
              className="w-44"
            />
            <span className="text-sm font-mono font-semibold text-slate-800 tabular-nums">{progress.speechRate.toFixed(2)}×</span>
          </div>

          <div className="flex items-center gap-3">
            {lastVoiceSource && (
              <span className="text-xs text-slate-500">
                Played via: <strong className="text-slate-700">{lastVoiceSource === 'studio' ? 'Studio Hochdeutsch' : 'Device Voice'}</strong>
              </span>
            )}
            <button
              type="button"
              onClick={testVoice}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
            >
              {testingVoice === 'loading' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Volume2 className="w-3.5 h-3.5" />}
              {testingVoice === 'idle' ? 'Test German Voice' : testingVoice === 'loading' ? 'Generating...' : 'Stop Test'}
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h2 className="text-base font-semibold text-slate-900">Backup & Export</h2>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => exportProgressJson(progress)}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Export Progress JSON
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            Import Backup JSON
          </button>
          <button
            type="button"
            onClick={exportVocabCsv}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-800 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Download Vocabulary CSV
          </button>
          <input ref={fileRef} type="file" accept=".json" className="hidden" onChange={handleFile} />
        </div>
        {statusMsg && <div className="text-xs text-emerald-700 font-medium">{statusMsg}</div>}

        <div className="pt-4 border-t border-slate-200">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="text-xs font-medium text-rose-700 hover:underline cursor-pointer"
            >
              Reset all local learning progress...
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-3 p-3.5 bg-rose-50 border border-rose-200 rounded-lg text-xs">
              <span className="font-medium text-rose-900">Permanently erase all saved lessons, flashcards, mistakes, and mock exam history?</span>
              <button
                type="button"
                onClick={() => {
                  onReset();
                  setConfirmReset(false);
                  setStatusMsg('Progress has been reset.');
                }}
                className="px-3 py-1.5 font-semibold text-white bg-rose-700 rounded-md cursor-pointer"
              >
                Yes, Reset Everything
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 font-medium text-slate-700 bg-white border border-slate-300 rounded-md cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Live Content Inventory */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200">
          <h2 className="text-base font-semibold text-slate-900">Verified Content Inventory (Actual Loaded Counts)</h2>
        </div>
        <div className="divide-y divide-slate-100 text-sm">
          {inventory.map(([label, count]) => (
            <div key={String(label)} className="px-5 py-2.5 flex justify-between">
              <span className="text-slate-700">{label}</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">{count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
