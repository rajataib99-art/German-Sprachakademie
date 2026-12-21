import React, { useMemo, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Eye, EyeOff, Mic, MicOff, Play, Search, Shuffle, Square, XCircle } from 'lucide-react';
import {
  DIALOGUES_DB,
  LISTENING_ACTIVITIES,
  READING_PASSAGES,
  SPEAKING_TASKS,
  WRITING_TASKS,
} from '../data/skillsData';
import { Level, PracticeQuestion } from '../types/academy';
import { getSpeechRecognition, isTtsSupported, speakGerman, stopSpeaking } from '../utils/speech';
import { AudioButton } from './AudioButton';
import { PracticeRunner } from './PracticeRunner';

interface AiFeedback {
  scoreOutOf100: number;
  summary: string;
  strengths: string[];
  corrections: { original: string; corrected: string; explanation: string }[];
  improvedVersion: string;
  nextTip: string;
}

/* ───────────── 1. READING VIEW ───────────── */
export const ReadingView: React.FC<{
  speechRate: number;
  onAnswer: (q: PracticeQuestion, answer: string, isCorrect: boolean) => void;
  onMarkDone: (id: string) => void;
  completedIds: string[];
}> = ({ speechRate, onAnswer, onMarkDone, completedIds }) => {
  const [selectedId, setSelectedId] = useState(READING_PASSAGES[0].id);
  const [showTranslation, setShowTranslation] = useState(false);
  const [levelFilter, setLevelFilter] = useState<'All' | Level>('All');
  const [search, setSearch] = useState('');
  const [listPage, setListPage] = useState(0);
  const pageSize = 10;

  const filteredPassages = useMemo(() => {
    const q = search.trim().toLowerCase();
    return READING_PASSAGES.filter((r) => {
      if (levelFilter !== 'All' && r.level !== levelFilter) return false;
      if (q && !r.title.toLowerCase().includes(q) && !r.format.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [levelFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filteredPassages.length / pageSize));
  const safePage = Math.min(listPage, totalPages - 1);
  const pageItems = filteredPassages.slice(safePage * pageSize, (safePage + 1) * pageSize);

  const passage =
    READING_PASSAGES.find((r) => r.id === selectedId) || filteredPassages[0] || READING_PASSAGES[0];

  const questions: PracticeQuestion[] = passage.questions.map((q) => ({
    id: q.id,
    level: passage.level,
    topic: passage.title,
    category: 'reading',
    type: 'multiple_choice',
    question: q.question,
    options: q.options,
    answer: q.options[q.correctIndex],
    translation: passage.title,
    explanation: q.explanation,
    difficulty: 'medium',
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Reading Practice (Leseverstehen)</h1>
          <p className="mt-1 text-sm text-slate-600 tabular-nums">
            {READING_PASSAGES.length} passages across A1–B1 · {completedIds.filter((id) => id.startsWith('RD-')).length} completed. Keep translation hidden while answering.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (filteredPassages.length === 0) return;
            const pick = filteredPassages[Math.floor(Math.random() * filteredPassages.length)];
            setSelectedId(pick.id);
            setShowTranslation(false);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg cursor-pointer"
        >
          <Shuffle className="w-3.5 h-3.5" />
          Random Passage
        </button>
      </div>

      {/* Filter & Paginated Selector */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[180px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setListPage(0);
              }}
              placeholder="Search passages by title or format..."
              className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-200 rounded-lg bg-slate-50 focus:bg-white"
            />
          </div>
          {(['All', 'A1', 'A2', 'B1'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setLevelFilter(lvl);
                setListPage(0);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
                levelFilter === lvl
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
          {pageItems.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => {
                setSelectedId(r.id);
                setShowTranslation(false);
              }}
              className={`px-3 py-2 text-left text-xs rounded-lg border cursor-pointer transition-colors ${
                r.id === passage.id
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-400'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] opacity-80">
                <span>{r.level} · {r.format}</span>
                {completedIds.includes(r.id) && <span>✓</span>}
              </div>
              <div className="font-semibold truncate mt-0.5">{r.title}</div>
            </button>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs text-slate-600 tabular-nums">
            <button
              type="button"
              disabled={safePage === 0}
              onClick={() => setListPage((p) => Math.max(0, p - 1))}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded-md cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Prev
            </button>
            <span>Page {safePage + 1} of {totalPages} ({filteredPassages.length} passages)</span>
            <button
              type="button"
              disabled={safePage + 1 >= totalPages}
              onClick={() => setListPage((p) => Math.min(totalPages - 1, p + 1))}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded-md cursor-pointer"
            >
              Next <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
          <div>
            <div className="text-xs text-blue-700 font-medium">{passage.level} · {passage.format}</div>
            <h2 className="text-xl font-semibold text-slate-900 mt-0.5">{passage.title}</h2>
          </div>
          <div className="flex items-center gap-2">
            <AudioButton text={passage.germanText} rate={speechRate} label="Read Aloud" />
            <button
              type="button"
              onClick={() => setShowTranslation((s) => !s)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              {showTranslation ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showTranslation ? 'Hide Translation' : 'Show Translation'}
            </button>
          </div>
        </div>

        <p className="font-serif text-base leading-8 text-slate-900 whitespace-pre-line">{passage.germanText}</p>

        {showTranslation && (
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-600 whitespace-pre-line">
            {passage.englishTranslation}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-xs">
          <div>
            <h3 className="font-semibold text-slate-900 mb-1.5">Key Vocabulary</h3>
            <ul className="space-y-1 text-slate-700">
              {passage.vocabNotes.map((v) => (
                <li key={v.word}><strong>{v.word}</strong> — {v.meaning}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 mb-1.5">Grammar Highlights</h3>
            <ul className="space-y-1 text-slate-700 list-disc pl-4">
              {passage.grammarHighlights.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <PracticeRunner
        title="Comprehension Check"
        questions={questions}
        speechRate={speechRate}
        onAnswer={onAnswer}
        onAllCorrect={(pct) => { if (pct >= 50) onMarkDone(passage.id); }}
      />
    </div>
  );
};

/* ───────────── 2. LISTENING VIEW ───────────── */
export const ListeningView: React.FC<{
  speechRate: number;
  onAnswer: (q: PracticeQuestion, answer: string, isCorrect: boolean) => void;
  onMarkDone: (id: string) => void;
  completedIds: string[];
}> = ({ speechRate, onAnswer, onMarkDone, completedIds }) => {
  const [selectedId, setSelectedId] = useState(LISTENING_ACTIVITIES[0].id);
  const [rate, setRate] = useState(speechRate);
  const [playing, setPlaying] = useState(false);
  const [showScript, setShowScript] = useState(false);
  const [showEn, setShowEn] = useState(false);

  const act = LISTENING_ACTIVITIES.find((l) => l.id === selectedId) || LISTENING_ACTIVITIES[0];
  const fullScript = act.scriptLines.map((l) => l.de).join(' ');

  const playAudio = () => {
    if (!isTtsSupported()) return;
    if (playing) {
      stopSpeaking();
      setPlaying(false);
    } else {
      setPlaying(true);
      speakGerman(fullScript, rate, () => setPlaying(false));
    }
  };

  const questions: PracticeQuestion[] = act.questions.map((q) => ({
    id: q.id,
    level: act.level,
    topic: act.title,
    category: 'listening',
    type: 'multiple_choice',
    question: q.question,
    options: q.options,
    answer: q.options[q.correctIndex],
    translation: act.title,
    explanation: q.explanation,
    difficulty: 'medium',
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Listening Practice (Hörverstehen)</h1>
        <p className="mt-1 text-sm text-slate-600">
          Audio is generated live with your browser’s synthetic German voice (de-DE text-to-speech).
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {LISTENING_ACTIVITIES.map((l) => (
          <button
            key={l.id}
            type="button"
            onClick={() => {
              stopSpeaking();
              setPlaying(false);
              setSelectedId(l.id);
              setShowScript(false);
              setShowEn(false);
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg border cursor-pointer ${
              l.id === act.id
                ? 'bg-blue-700 text-white border-blue-700'
                : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400'
            }`}
          >
            {l.level} · {l.title} {completedIds.includes(l.id) ? '✓' : ''}
          </button>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div>
          <div className="text-xs text-blue-700 font-medium">{act.level} · {act.speakers} · Synthetic German Speech</div>
          <h2 className="text-xl font-semibold text-slate-900 mt-0.5">{act.title}</h2>
          <p className="text-sm text-slate-600">{act.situation}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 p-4 bg-slate-50 border border-slate-200 rounded-xl">
          <button
            type="button"
            onClick={playAudio}
            disabled={!isTtsSupported()}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-400 rounded-lg cursor-pointer"
          >
            {playing ? <Square className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
            {playing ? 'Stop Audio' : 'Play Listening Audio'}
          </button>

          <select
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="px-3 py-2 text-xs font-medium border border-slate-200 rounded-lg bg-white"
          >
            <option value={0.75}>Speed: 0.75× (Slow)</option>
            <option value={0.95}>Speed: 0.95× (Natural)</option>
            <option value={1.15}>Speed: 1.15× (Exam Fast)</option>
          </select>

          <button
            type="button"
            onClick={() => setShowScript((s) => !s)}
            className="px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg cursor-pointer"
          >
            {showScript ? 'Hide Transcript' : 'Show German Transcript'}
          </button>

          <button
            type="button"
            onClick={() => setShowEn((s) => !s)}
            className="px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg cursor-pointer"
          >
            {showEn ? 'Hide Translation' : 'Show Translation'}
          </button>
        </div>

        {!isTtsSupported() && (
          <p className="text-xs text-rose-700">Your browser does not support speech synthesis — reveal the transcript below to practice reading comprehension.</p>
        )}

        {showScript && (
          <div className="space-y-2 p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm">
            {act.scriptLines.map((line, i) => (
              <div key={i}>
                <span className="font-semibold text-slate-900">{line.speaker}:</span> {line.de}
                {showEn && <div className="text-xs text-slate-500 mt-0.5">{line.en}</div>}
              </div>
            ))}
          </div>
        )}
      </div>

      <PracticeRunner
        title="Listening Questions"
        questions={questions}
        speechRate={rate}
        onAnswer={onAnswer}
        onAllCorrect={(pct) => { if (pct >= 50) onMarkDone(act.id); }}
      />
    </div>
  );
};

/* ───────────── 3. WRITING VIEW ───────────── */
export const WritingView: React.FC<{
  speechRate: number;
  savedWritings: Record<string, string>;
  onSaveText: (id: string, text: string) => void;
  onMarkDone: (id: string) => void;
}> = ({ speechRate, savedWritings, onSaveText, onMarkDone }) => {
  const [selectedId, setSelectedId] = useState(WRITING_TASKS[0].id);
  const [showModel, setShowModel] = useState(false);
  const [loadingAi, setLoadingAi] = useState(false);
  const [feedback, setFeedback] = useState<AiFeedback | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [levelFilter, setLevelFilter] = useState<'All' | Level>('All');
  const [search, setSearch] = useState('');
  const [listPage, setListPage] = useState(0);
  const pageSize = 10;

  const filteredTasks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return WRITING_TASKS.filter((w) => {
      if (levelFilter !== 'All' && w.level !== levelFilter) return false;
      if (q && !w.title.toLowerCase().includes(q) && !w.register.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [levelFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filteredTasks.length / pageSize));
  const safePage = Math.min(listPage, totalPages - 1);
  const pageItems = filteredTasks.slice(safePage * pageSize, (safePage + 1) * pageSize);

  const task = WRITING_TASKS.find((w) => w.id === selectedId) || filteredTasks[0] || WRITING_TASKS[0];
  const text = savedWritings[task.id] || '';
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  const requestAiFeedback = async () => {
    setLoadingAi(true);
    setAiError(null);
    setFeedback(null);
    try {
      const resp = await fetch('/api/check-writing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          prompt: task.germanPrompt,
          level: task.level,
          contentPoints: task.contentPoints,
          mode: 'writing',
        }),
      });
      const contentType = resp.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('AI grading requires the backend server (not available on static GitHub Pages). Use Show Model Answer to self-check.');
      }
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Could not evaluate writing.');
      setFeedback(data);
      onMarkDone(task.id);
    } catch (e) {
      setAiError(e instanceof Error ? e.message : 'Unable to reach AI evaluator.');
    } finally {
      setLoadingAi(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Writing Practice (Schreiben)</h1>
          <p className="mt-1 text-sm text-slate-600 tabular-nums">
            {WRITING_TASKS.length} formal & informal email/letter prompts across A1–B1 with model answers and AI grading.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (filteredTasks.length === 0) return;
            const pick = filteredTasks[Math.floor(Math.random() * filteredTasks.length)];
            setSelectedId(pick.id);
            setShowModel(false);
            setFeedback(null);
            setAiError(null);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg cursor-pointer"
        >
          <Shuffle className="w-3.5 h-3.5" />
          Random Task
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[180px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setListPage(0);
              }}
              placeholder="Search writing prompts..."
              className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-200 rounded-lg bg-slate-50 focus:bg-white"
            />
          </div>
          {(['All', 'A1', 'A2', 'B1'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setLevelFilter(lvl);
                setListPage(0);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
                levelFilter === lvl
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
          {pageItems.map((w) => (
            <button
              key={w.id}
              type="button"
              onClick={() => {
                setSelectedId(w.id);
                setShowModel(false);
                setFeedback(null);
                setAiError(null);
              }}
              className={`px-3 py-2 text-left text-xs rounded-lg border cursor-pointer transition-colors ${
                w.id === task.id
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-400'
              }`}
            >
              <div className="text-[11px] opacity-80">{w.level} · {w.register}</div>
              <div className="font-semibold truncate mt-0.5">{w.title}</div>
            </button>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs text-slate-600 tabular-nums">
            <button
              type="button"
              disabled={safePage === 0}
              onClick={() => setListPage((p) => Math.max(0, p - 1))}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded-md cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Prev
            </button>
            <span>Page {safePage + 1} of {totalPages} ({filteredTasks.length} tasks)</span>
            <button
              type="button"
              disabled={safePage + 1 >= totalPages}
              onClick={() => setListPage((p) => Math.min(totalPages - 1, p + 1))}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded-md cursor-pointer"
            >
              Next <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div>
            <div className="text-xs text-blue-700 font-medium">{task.level} · {task.register} · Minimum {task.minWords} words</div>
            <h2 className="text-lg font-semibold text-slate-900 mt-0.5">{task.germanPrompt}</h2>
            <p className="text-xs text-slate-500 mt-1">{task.englishInstructions}</p>
          </div>

          <ul className="space-y-1 text-sm text-slate-700 list-disc pl-5 bg-slate-50 p-3.5 rounded-lg border border-slate-200">
            {task.contentPoints.map((cp) => (
              <li key={cp}>{cp}</li>
            ))}
          </ul>

          <textarea
            rows={10}
            value={text}
            onChange={(e) => onSaveText(task.id, e.target.value)}
            placeholder="Write your German email here (automatically saved)..."
            className="w-full p-4 text-sm border border-slate-300 rounded-xl focus:border-blue-600 bg-white leading-relaxed"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className={`text-xs font-medium tabular-nums ${wordCount >= task.minWords ? 'text-emerald-700' : 'text-slate-500'}`}>
              Word count: {wordCount} / {task.minWords}+ recommended
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setShowModel((s) => !s)}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
              >
                {showModel ? 'Hide Model Answer' : 'Show Model Answer'}
              </button>
              <button
                type="button"
                disabled={loadingAi || wordCount < 5}
                onClick={requestAiFeedback}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 rounded-lg cursor-pointer"
              >
                {loadingAi ? 'Grading...' : 'Grade with AI Examiner'}
              </button>
            </div>
          </div>

          {aiError && (
            <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-800">{aiError}</div>
          )}

          {feedback && (
            <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-900">AI Examiner Feedback</h3>
                <span className="font-mono font-bold text-blue-700 tabular-nums">{feedback.scoreOutOf100} / 100</span>
              </div>
              <p className="text-slate-700">{feedback.summary}</p>
              {feedback.corrections?.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-slate-200">
                  <div className="text-xs font-semibold text-slate-500">Corrections</div>
                  {feedback.corrections.map((c, i) => (
                    <div key={i} className="text-xs">
                      <span className="text-rose-700 line-through">{c.original}</span> → <span className="text-emerald-800 font-semibold">{c.corrected}</span>
                      <div className="text-slate-600">{c.explanation}</div>
                    </div>
                  ))}
                </div>
              )}
              <div className="pt-2 border-t border-slate-200">
                <div className="text-xs font-semibold text-slate-500 mb-1">Polished Version</div>
                <p className="text-xs whitespace-pre-line text-slate-800 bg-white p-3 rounded-lg border border-slate-200">{feedback.improvedVersion}</p>
              </div>
            </div>
          )}

          {showModel && (
            <div className="p-5 bg-emerald-50/50 border border-emerald-200 rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-emerald-900">Model Answer</h3>
                <AudioButton text={task.modelAnswer} rate={speechRate} label="Listen" />
              </div>
              <p className="text-sm whitespace-pre-line text-slate-900">{task.modelAnswer}</p>
              <p className="text-xs text-slate-600 pt-2 border-t border-emerald-200">{task.modelTranslation}</p>
            </div>
          )}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 h-fit">
          <div>
            <h3 className="text-xs font-semibold text-slate-500 mb-2">Recommended Structure</h3>
            <ol className="list-decimal pl-4 space-y-1 text-xs text-slate-700">
              {task.structure.map((s) => <li key={s}>{s}</li>)}
            </ol>
          </div>
          <div className="pt-3 border-t border-slate-100">
            <h3 className="text-xs font-semibold text-slate-500 mb-2">Useful Phrases</h3>
            <div className="space-y-1.5">
              {task.usefulPhrases.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => onSaveText(task.id, text ? `${text} ${p}` : p)}
                  className="block w-full text-left text-xs px-2.5 py-1.5 bg-slate-50 hover:bg-blue-50 text-slate-800 rounded-md border border-slate-200 cursor-pointer"
                >
                  + {p}
                </button>
              ))}
            </div>
          </div>
          <div className="pt-3 border-t border-slate-100">
            <h3 className="text-xs font-semibold text-slate-500 mb-1.5">Avoid These Mistakes</h3>
            <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600">
              {task.commonMistakes.map((m) => <li key={m}>{m}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ───────────── 4. SPEAKING VIEW ───────────── */
export const SpeakingView: React.FC<{
  speechRate: number;
  onMarkDone: (id: string) => void;
}> = ({ speechRate, onMarkDone }) => {
  const [selectedId, setSelectedId] = useState(SPEAKING_TASKS[0].id);
  const [transcript, setTranscript] = useState('');
  const [recording, setRecording] = useState(false);
  const [showSample, setShowSample] = useState(false);
  const [micNote, setMicNote] = useState<string | null>(null);
  const [levelFilter, setLevelFilter] = useState<'All' | Level>('All');
  const [search, setSearch] = useState('');
  const [listPage, setListPage] = useState(0);
  const pageSize = 10;

  const filteredTasks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SPEAKING_TASKS.filter((s) => {
      if (levelFilter !== 'All' && s.level !== levelFilter) return false;
      if (q && !s.title.toLowerCase().includes(q) && !s.part.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [levelFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filteredTasks.length / pageSize));
  const safePage = Math.min(listPage, totalPages - 1);
  const pageItems = filteredTasks.slice(safePage * pageSize, (safePage + 1) * pageSize);

  const task = SPEAKING_TASKS.find((s) => s.id === selectedId) || filteredTasks[0] || SPEAKING_TASKS[0];
  const Recognition = getSpeechRecognition();

  const toggleMic = () => {
    if (!Recognition) {
      setMicNote('Speech recognition is not supported in this browser. You can type your spoken answer manually below.');
      return;
    }
    setMicNote(null);
    if (recording) {
      setRecording(false);
      return;
    }
    const rec = new Recognition();
    rec.lang = 'de-DE';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    setRecording(true);
    rec.onresult = (event) => {
      const spoken = event.results[0]?.[0]?.transcript || '';
      setTranscript((prev) => (prev ? `${prev} ${spoken}` : spoken));
      onMarkDone(task.id);
    };
    rec.onerror = () => {
      setMicNote('Microphone access denied or unavailable. Type your answer manually below.');
      setRecording(false);
    };
    rec.onend = () => setRecording(false);
    rec.start();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Speaking Practice (Sprechen)</h1>
          <p className="mt-1 text-sm text-slate-600 tabular-nums">
            {SPEAKING_TASKS.length} TELC Teil 1, 2 & 3 speaking prompts across A1–B1 with microphone practice and model answers.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (filteredTasks.length === 0) return;
            const pick = filteredTasks[Math.floor(Math.random() * filteredTasks.length)];
            setSelectedId(pick.id);
            setTranscript('');
            setShowSample(false);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg cursor-pointer"
        >
          <Shuffle className="w-3.5 h-3.5" />
          Random Prompt
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[180px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setListPage(0);
              }}
              placeholder="Search speaking topics or parts..."
              className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-200 rounded-lg bg-slate-50 focus:bg-white"
            />
          </div>
          {(['All', 'A1', 'A2', 'B1'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setLevelFilter(lvl);
                setListPage(0);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
                levelFilter === lvl
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
          {pageItems.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setSelectedId(s.id);
                setTranscript('');
                setShowSample(false);
              }}
              className={`px-3 py-2 text-left text-xs rounded-lg border cursor-pointer transition-colors ${
                s.id === task.id
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-400'
              }`}
            >
              <div className="text-[11px] opacity-80">{s.level} · {s.part}</div>
              <div className="font-semibold truncate mt-0.5">{s.title}</div>
            </button>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs text-slate-600 tabular-nums">
            <button
              type="button"
              disabled={safePage === 0}
              onClick={() => setListPage((p) => Math.max(0, p - 1))}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded-md cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Prev
            </button>
            <span>Page {safePage + 1} of {totalPages} ({filteredTasks.length} prompts)</span>
            <button
              type="button"
              disabled={safePage + 1 >= totalPages}
              onClick={() => setListPage((p) => Math.min(totalPages - 1, p + 1))}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded-md cursor-pointer"
            >
              Next <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div>
          <div className="text-xs text-blue-700 font-medium">{task.level} · {task.part}</div>
          <h2 className="text-xl font-semibold text-slate-900 mt-0.5">{task.title}</h2>
          <p className="text-sm text-slate-800 mt-1">{task.prompt}</p>
          <p className="text-xs text-slate-500 mt-1">{task.englishGuidance}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {task.usefulPhrases.map((p) => (
            <span key={p} className="text-xs px-2.5 py-1 bg-slate-100 text-slate-800 rounded-md font-medium">{p}</span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={toggleMic}
            className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg cursor-pointer ${
              recording ? 'bg-rose-700 text-white' : 'bg-blue-700 text-white hover:bg-blue-800'
            }`}
          >
            {recording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            {recording ? 'Listening (German)...' : 'Speak into Microphone'}
          </button>
          <button
            type="button"
            onClick={() => setShowSample((s) => !s)}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
          >
            {showSample ? 'Hide Sample Answer' : 'Show Sample Answer'}
          </button>
        </div>

        {micNote && <div className="text-xs text-amber-800 bg-amber-50 border border-amber-200 p-3 rounded-lg">{micNote}</div>}

        <textarea
          rows={5}
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          placeholder="Your spoken transcript (or type manually here to rehearse)..."
          className="w-full p-3.5 text-sm border border-slate-300 rounded-xl bg-white"
        />

        {showSample && (
          <div className="p-4 bg-emerald-50/60 border border-emerald-200 rounded-xl space-y-2">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold text-emerald-900">Sample Answer</div>
              <AudioButton text={task.sampleAnswer} rate={speechRate} label="Hear Sample" />
            </div>
            <p className="text-sm text-slate-900">{task.sampleAnswer}</p>
            <p className="text-xs text-slate-600">{task.sampleTranslation}</p>
            <div className="text-xs text-slate-700 pt-2 border-t border-emerald-200">
              <strong>Pronunciation tip:</strong> {task.pronunciationTip}
            </div>
          </div>
        )}

        <div className="pt-3 border-t border-slate-100">
          <h3 className="text-xs font-semibold text-slate-500 mb-2">Examiner Follow-Up Questions</h3>
          <div className="space-y-2">
            {task.followUpQuestions.map((f) => (
              <div key={f.q} className="text-sm p-3 bg-slate-50 rounded-lg">
                <div className="font-medium text-slate-900">{f.q}</div>
                <div className="text-xs text-slate-600 mt-0.5">Sample reply: {f.sampleA}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ───────────── 5. DIALOGUES VIEW ───────────── */
export const DialoguesView: React.FC<{
  speechRate: number;
  onAnswer: (q: PracticeQuestion, answer: string, isCorrect: boolean) => void;
}> = ({ speechRate, onAnswer }) => {
  const [selectedId, setSelectedId] = useState(DIALOGUES_DB[0].id);
  const [rolePlay, setRolePlay] = useState(false);
  const [showEn, setShowEn] = useState(true);
  const [quizChoice, setQuizChoice] = useState<string | null>(null);
  const [levelFilter, setLevelFilter] = useState<'All' | Level>('All');
  const [scenarioFilter, setScenarioFilter] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [listPage, setListPage] = useState(0);
  const pageSize = 10;

  const scenarios = useMemo(
    () => Array.from(new Set(DIALOGUES_DB.map((item) => item.situation.split(' — ')[0]))),
    []
  );

  const filteredDialogues = useMemo(() => {
    const q = search.trim().toLowerCase();
    return DIALOGUES_DB.filter((item) => {
      if (levelFilter !== 'All' && item.level !== levelFilter) return false;
      if (scenarioFilter !== 'All' && !item.situation.startsWith(scenarioFilter)) return false;
      if (q && !item.title.toLowerCase().includes(q) && !item.situation.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [levelFilter, scenarioFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filteredDialogues.length / pageSize));
  const safePage = Math.min(listPage, totalPages - 1);
  const pageItems = filteredDialogues.slice(safePage * pageSize, (safePage + 1) * pageSize);

  const d = DIALOGUES_DB.find((x) => x.id === selectedId) || filteredDialogues[0] || DIALOGUES_DB[0];
  const quizCorrect = quizChoice === d.missingWordQuiz.answer;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Everyday Dialogues & Role-Play</h1>
          <p className="mt-1 text-sm text-slate-600 tabular-nums">
            {DIALOGUES_DB.length} real-life dialogue variations across A1–B1. Switch on Role-Play mode to hide Speaker B lines.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (filteredDialogues.length === 0) return;
            const pick = filteredDialogues[Math.floor(Math.random() * filteredDialogues.length)];
            setSelectedId(pick.id);
            setQuizChoice(null);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg cursor-pointer"
        >
          <Shuffle className="w-3.5 h-3.5" />
          Random Dialogue
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[180px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setListPage(0);
              }}
              placeholder="Search 500 dialogues by topic or situation..."
              className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-200 rounded-lg bg-slate-50 focus:bg-white"
            />
          </div>
          <select
            value={scenarioFilter}
            onChange={(e) => {
              setScenarioFilter(e.target.value);
              setListPage(0);
            }}
            className="px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg bg-white text-slate-700 max-w-[240px]"
          >
            <option value="All">All Scenarios ({scenarios.length})</option>
            {scenarios.map((sc) => (
              <option key={sc} value={sc}>{sc}</option>
            ))}
          </select>
          {(['All', 'A1', 'A2', 'B1'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setLevelFilter(lvl);
                setListPage(0);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
                levelFilter === lvl
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
          {pageItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSelectedId(item.id);
                setQuizChoice(null);
              }}
              className={`px-3 py-2 text-left text-xs rounded-lg border cursor-pointer transition-colors ${
                item.id === d.id
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-400'
              }`}
            >
              <div className="text-[11px] opacity-80">{item.level} · {item.id}</div>
              <div className="font-semibold truncate mt-0.5">{item.title}</div>
            </button>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs text-slate-600 tabular-nums">
            <button
              type="button"
              disabled={safePage === 0}
              onClick={() => setListPage((p) => Math.max(0, p - 1))}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded-md cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Prev
            </button>
            <div className="flex items-center gap-2">
              <span>Showing {safePage * pageSize + 1}–{Math.min(filteredDialogues.length, (safePage + 1) * pageSize)} of {filteredDialogues.length}</span>
              <select
                value={safePage}
                onChange={(e) => setListPage(Number(e.target.value))}
                className="px-2 py-1 border border-slate-200 rounded-md bg-white text-slate-700"
              >
                {Array.from({ length: totalPages }, (_, i) => (
                  <option key={i} value={i}>
                    Page {i + 1} / {totalPages}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              disabled={safePage + 1 >= totalPages}
              onClick={() => setListPage((p) => Math.min(totalPages - 1, p + 1))}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded-md cursor-pointer"
            >
              Next <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
          <div>
            <div className="text-xs text-blue-700 font-medium">{d.level} · {d.situation}</div>
            <h2 className="text-xl font-semibold text-slate-900">{d.title}</h2>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setRolePlay((r) => !r)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
                rolePlay ? 'bg-blue-700 text-white border-blue-700' : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              {rolePlay ? 'Role-Play ON (B hidden)' : 'Enable Role-Play'}
            </button>
            <button
              type="button"
              onClick={() => setShowEn((e) => !e)}
              className="px-3 py-1.5 text-xs font-medium bg-slate-100 text-slate-700 rounded-lg cursor-pointer"
            >
              {showEn ? 'Hide EN' : 'Show EN'}
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {d.lines.map((line, i) => {
            const hidden = rolePlay && line.speaker === 'B';
            return (
              <div
                key={i}
                className={`p-3.5 rounded-xl border ${
                  line.speaker === 'A' ? 'bg-slate-50 border-slate-200' : 'bg-blue-50/50 border-blue-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-slate-500">{line.name} ({line.speaker})</div>
                    <div className="text-sm font-medium text-slate-900 mt-0.5">
                      {hidden ? 'Your turn — reply out loud in German!' : line.de}
                    </div>
                    {showEn && <div className="text-xs text-slate-600 mt-0.5">{line.en}</div>}
                    {!hidden && line.alt && (
                      <div className="text-xs text-blue-700 mt-1">Alternative: {line.alt}</div>
                    )}
                  </div>
                  {!hidden && <AudioButton text={line.de} rate={speechRate} />}
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-4 border-t border-slate-200 text-xs text-slate-700">
          <strong>Grammar highlight:</strong> {d.grammarNote}
        </div>

        {/* Missing word drill */}
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2.5">
          <div className="text-xs font-semibold text-slate-500">Quick Dialogue Gap-Fill</div>
          <p className="text-sm font-medium text-slate-900">{d.missingWordQuiz.maskedDe}</p>
          <div className="flex flex-wrap gap-2">
            {d.missingWordQuiz.options.map((opt) => (
              <button
                key={opt}
                type="button"
                disabled={quizChoice !== null}
                onClick={() => {
                  setQuizChoice(opt);
                  onAnswer(
                    {
                      id: `DL-Q-${d.id}`,
                      level: d.level,
                      topic: d.title,
                      category: 'grammar',
                      type: 'multiple_choice',
                      question: d.missingWordQuiz.maskedDe,
                      options: d.missingWordQuiz.options,
                      answer: d.missingWordQuiz.answer,
                      translation: d.title,
                      explanation: d.missingWordQuiz.explanation,
                      difficulty: 'easy',
                    },
                    opt,
                    opt === d.missingWordQuiz.answer
                  );
                }}
                className={`px-3.5 py-1.5 text-sm font-medium rounded-lg border cursor-pointer ${
                  quizChoice === null
                    ? 'bg-white border-slate-200 hover:border-blue-500'
                    : opt === d.missingWordQuiz.answer
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-800'
                    : opt === quizChoice
                    ? 'bg-rose-50 border-rose-600 text-rose-800'
                    : 'bg-slate-100 border-slate-200 text-slate-400'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
          {quizChoice !== null && (
            <div className={`text-xs flex items-center gap-1.5 ${quizCorrect ? 'text-emerald-800' : 'text-rose-800'}`}>
              {quizCorrect ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
              {d.missingWordQuiz.explanation}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
