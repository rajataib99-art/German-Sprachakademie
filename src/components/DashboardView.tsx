import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  FileText,
  Layers,
  MessageSquare,
  RefreshCcw,
} from 'lucide-react';
import { NavSection, UserProgressState } from '../types/academy';
import { CURRICULUM_LESSONS } from '../data/curriculumData';
import { GRAMMAR_TOPICS } from '../data/grammarData';
import { VOCABULARY_DB } from '../data/vocabularyData';
import { ALL_FLASHCARDS } from '../data/skillsData';
import { calculateStreak } from '../utils/storage';

interface DashboardViewProps {
  progress: UserProgressState;
  onNavigate: (section: NavSection) => void;
  onLevelChange: (level: 'A1' | 'A2' | 'B1') => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  progress,
  onNavigate,
  onLevelChange,
}) => {
  const streak = calculateStreak(progress.dailyActivity);
  const allStats = Object.values(progress.exerciseStats);
  const totalAttempts = allStats.reduce((s, x) => s + x.attempts, 0);
  const totalCorrect = allStats.reduce((s, x) => s + x.correct, 0);
  const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

  const now = Date.now();
  const dueCards = ALL_FLASHCARDS.filter((c) => {
    const p = progress.flashcards[c.id];
    return !p || p.nextReview <= now;
  }).length;

  const openMistakes = progress.mistakes.filter((m) => !m.resolved).length;

  // Build last 7 days real activity
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString('en-US', { weekday: 'short' });
    const entry = progress.dailyActivity[key];
    return { key, label, exercises: entry?.exercises ?? 0, minutes: entry?.minutes ?? 0 };
  });
  const maxEx = Math.max(5, ...last7Days.map((d) => d.exercises));

  const todayEntry = progress.dailyActivity[new Date().toISOString().slice(0, 10)];
  const todayMinutes = todayEntry?.minutes ?? 0;
  const targetPct = Math.min(100, Math.round((todayMinutes / Math.max(1, progress.dailyTargetMinutes)) * 100));

  const nextLesson =
    CURRICULUM_LESSONS.find(
      (l) => l.level === progress.currentLevel && !progress.completedLessons.includes(l.id)
    ) || CURRICULUM_LESSONS.find((l) => !progress.completedLessons.includes(l.id)) || CURRICULUM_LESSONS[0];

  const avgExam =
    progress.examHistory.length > 0
      ? Math.round(progress.examHistory.reduce((s, e) => s + e.overallPercent, 0) / progress.examHistory.length)
      : null;

  return (
    <div className="space-y-8">
      {/* Hero header */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div className="text-xs text-slate-500 mb-2">
            Personal German Academy · CEFR A1 → A2 → B1 · Four-Month TELC Track
          </div>
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-900 text-balance">
            Welcome back to Sprachakademie
          </h1>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Next up: <span className="font-medium text-slate-900">{nextLesson.title}</span> ({nextLesson.level} · ~{nextLesson.durationMin} min). Every concept includes interactive practice and saves directly to your browser.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('curriculum')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
            >
              Continue Learning
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('telc')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              <Award className="w-4 h-4" />
              New TELC Mock Exam
            </button>
          </div>
        </div>

        {/* Active Level Selector */}
        <div className="lg:w-72 shrink-0 pt-4 lg:pt-0 lg:border-l lg:border-slate-200 lg:pl-6 space-y-4">
          <div>
            <div className="text-xs font-medium text-slate-500 mb-2">Active Focus Level</div>
            <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
              {(['A1', 'A2', 'B1'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onLevelChange(lvl)}
                  className={`py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    progress.currentLevel === lvl
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-slate-600">Today’s study target</span>
              <span className="font-medium text-slate-900 tabular-nums">
                {todayMinutes} / {progress.dailyTargetMinutes} min
              </span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-700 rounded-full transition-all duration-300"
                style={{ width: `${targetPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Real-data KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Completed Lessons</div>
          <div className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
            {progress.completedLessons.length}
            <span className="text-sm font-normal text-slate-400"> / {CURRICULUM_LESSONS.length}</span>
          </div>
          <div className="mt-1 text-xs text-slate-500 tabular-nums">
            Grammar topics: {progress.completedGrammar.length}/{GRAMMAR_TOPICS.length}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Vocabulary Learned</div>
          <div className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
            {progress.learnedVocabIds.length}
            <span className="text-sm font-normal text-slate-400"> / {VOCABULARY_DB.length}</span>
          </div>
          <div className="mt-1 text-xs text-slate-500 tabular-nums">
            Flashcards due: {dueCards}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Practice Accuracy</div>
          <div className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
            {totalAttempts > 0 ? `${accuracy}%` : '—'}
          </div>
          <div className="mt-1 text-xs text-slate-500 tabular-nums">
            {totalAttempts} attempted · {openMistakes} open mistakes
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Study Streak · Mock Avg</div>
          <div className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
            {streak}d
            <span className="text-sm font-normal text-slate-400"> · {avgExam !== null ? `${avgExam}%` : 'No mocks yet'}</span>
          </div>
          <div className="mt-1 text-xs text-slate-500 tabular-nums">
            {progress.examHistory.length} TELC simulations taken
          </div>
        </div>
      </div>

      {/* Main 2-column grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 7-day Activity Bar Chart */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Weekly Learning Activity</h2>
              <p className="text-xs text-slate-500">Exercises answered per day over the last 7 days</p>
            </div>
            <span className="text-xs text-slate-500 tabular-nums">
              {last7Days.reduce((s, d) => s + d.exercises, 0)} total this week
            </span>
          </div>
          <div className="grid grid-cols-7 gap-3 items-end h-44 pt-4">
            {last7Days.map((day) => {
              const heightPct = day.exercises === 0 ? 4 : Math.max(12, Math.round((day.exercises / maxEx) * 100));
              return (
                <div key={day.key} className="flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-xs text-slate-600 tabular-nums font-medium">{day.exercises}</span>
                  <div className="w-full max-w-[44px] flex-1 flex items-end bg-slate-50 rounded-md overflow-hidden">
                    <div
                      className={`w-full rounded-t-md transition-all duration-300 ${
                        day.exercises > 0 ? 'bg-blue-700' : 'bg-slate-200'
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-500">{day.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Access Shortcuts */}
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-base font-semibold text-slate-900 mb-4">Quick Study Actions</h2>
          <div className="space-y-2">
            {[
              { section: 'cheatsheets' as NavSection, icon: FileText, title: 'Cheat Sheets & Gender Rules', sub: 'der/die/das, cases, verbs, TELC phrases' },
              { section: 'flashcards' as NavSection, icon: Layers, title: 'Spaced Repetition Review', sub: `${dueCards} cards ready for review` },
              { section: 'mistakes' as NavSection, icon: RefreshCcw, title: 'Review My Mistakes', sub: openMistakes > 0 ? `${openMistakes} questions to retry` : 'Zero open mistakes' },
              { section: 'planner' as NavSection, icon: Calendar, title: '112-Day Study Planner', sub: `${progress.completedPlannerDays.length}/112 days completed` },
              { section: 'grammar' as NavSection, icon: BookOpen, title: 'Grammar Academy', sub: 'Complete tables + instant drills' },
              { section: 'tutor' as NavSection, icon: MessageSquare, title: 'AI German Tutor', sub: 'Explain rules or correct writing' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.section}
                  type="button"
                  onClick={() => onNavigate(item.section)}
                  className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 text-left transition-colors cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-slate-900 truncate">{item.title}</div>
                    <div className="text-xs text-slate-500 truncate">{item.sub}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent mistakes summary */}
      {progress.mistakes.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-slate-900">Recent Mistakes to Revisit</h2>
            <button
              type="button"
              onClick={() => onNavigate('mistakes')}
              className="text-xs font-medium text-blue-700 hover:text-blue-800 cursor-pointer"
            >
              Open Mistake Center →
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {progress.mistakes.slice(0, 4).map((m) => (
              <div key={m.id} className="py-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                <div className="min-w-0">
                  <div className="font-medium text-slate-900 truncate">{m.question}</div>
                  <div className="text-xs text-slate-500">
                    {m.level} · {m.topic} · Your answer: <span className="text-rose-700">{m.userAnswer}</span> · Correct: <span className="text-emerald-700 font-medium">{m.correctAnswer}</span>
                  </div>
                </div>
                <span className="text-xs text-slate-500">{m.resolved ? 'Resolved' : `Missed ${m.attempts}×`}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
