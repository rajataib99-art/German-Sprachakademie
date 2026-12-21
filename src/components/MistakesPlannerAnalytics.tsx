import React, { useState } from 'react';
import { Check, CheckCircle2, Trash2 } from 'lucide-react';
import { STUDY_PLAN_112 } from '../data/plannerData';
import { GRAMMAR_TOPICS } from '../data/grammarData';
import { CURRICULUM_LESSONS } from '../data/curriculumData';
import { VOCABULARY_DB } from '../data/vocabularyData';
import { NavSection, PracticeQuestion, UserProgressState } from '../types/academy';
import { calculateStreak } from '../utils/storage';

/* ───────────── MY MISTAKES CENTER ───────────── */
export const MistakesView: React.FC<{
  mistakes: UserProgressState['mistakes'];
  onClearResolved: () => void;
  onRetryAnswer: (q: PracticeQuestion, answer: string, isCorrect: boolean) => void;
}> = ({ mistakes, onClearResolved }) => {
  const [filterCat, setFilterCat] = useState('All');
  const categories = ['All', ...Array.from(new Set(mistakes.map((m) => m.category)))];
  const filtered = mistakes.filter((m) => filterCat === 'All' || m.category === filterCat);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">My Mistakes & Revision Centre</h1>
          <p className="mt-1 text-sm text-slate-600 tabular-nums">
            {mistakes.filter((m) => !m.resolved).length} open mistakes · {mistakes.filter((m) => m.resolved).length} resolved
          </p>
        </div>
        {mistakes.some((m) => m.resolved) && (
          <button
            type="button"
            onClick={onClearResolved}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear Resolved
          </button>
        )}
      </div>

      {mistakes.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-500">
          No mistakes recorded yet! Every wrong answer across Cheat Sheets, Grammar, Vocabulary, Sentence Builder, Reading, Listening, and TELC Exams is automatically logged here.
        </div>
      ) : (
        <>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilterCat(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border capitalize cursor-pointer ${
                  filterCat === cat
                    ? 'bg-blue-700 text-white border-blue-700'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                {cat.replace('_', ' ')}
              </button>
            ))}
          </div>

          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
            {filtered.map((m) => (
              <div key={m.id} className="p-5 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span>{m.level} · {m.topic} · {m.category.replace('_', ' ')} · Missed {m.attempts}×</span>
                  <span className={m.resolved ? 'text-emerald-700 font-semibold' : 'text-rose-700 font-semibold'}>
                    {m.resolved ? 'Resolved' : 'Needs Review'}
                  </span>
                </div>
                <p className="text-sm font-semibold text-slate-900">{m.question}</p>
                <div className="text-xs">
                  <span className="text-rose-700">Your answer: {m.userAnswer}</span>
                  <span className="mx-2 text-slate-300">·</span>
                  <span className="text-emerald-800 font-semibold">Correct: {m.correctAnswer}</span>
                </div>
                <p className="text-xs text-slate-600">{m.explanation}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

/* ───────────── 112-DAY STUDY PLANNER ───────────── */
export const PlannerView: React.FC<{
  progress: UserProgressState;
  onToggleTask: (taskId: string, day: number) => void;
  onNavigate: (section: NavSection) => void;
  onChangeTarget: (min: number) => void;
}> = ({ progress, onToggleTask, onNavigate, onChangeTarget }) => {
  const [phase, setPhase] = useState<'A1' | 'A2' | 'B1' | 'Consolidation'>('A1');
  const days = STUDY_PLAN_112.filter((d) => d.level === phase);

  const scaleFactor = progress.dailyTargetMinutes / 45;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">112-Day Study Planner (4 Months)</h1>
          <p className="mt-1 text-sm text-slate-600 tabular-nums">
            {progress.completedPlannerDays.length} / 112 days completed · Duration scaled to {progress.dailyTargetMinutes} min/day
          </p>
        </div>
        <select
          value={progress.dailyTargetMinutes}
          onChange={(e) => onChangeTarget(Number(e.target.value))}
          className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
        >
          {[15, 30, 45, 60, 90].map((m) => (
            <option key={m} value={m}>{m} min / day</option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap gap-1.5 p-1 bg-slate-200/70 rounded-xl w-fit">
        {([
          { id: 'A1', label: 'Days 1–28 · A1' },
          { id: 'A2', label: 'Days 29–56 · A2' },
          { id: 'B1', label: 'Days 57–84 · B1' },
          { id: 'Consolidation', label: 'Days 85–112 · Exam Prep' },
        ] as const).map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPhase(p.id)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg cursor-pointer ${
              phase === p.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {days.map((d) => {
          const allChecked = d.tasks.every((t) => progress.checkedPlannerTasks[t.id]);
          return (
            <div key={d.day} className={`bg-white border rounded-xl p-5 space-y-3 ${allChecked ? 'border-emerald-300 bg-emerald-50/20' : 'border-slate-200'}`}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-500">Day {d.day} · Week {d.week}</div>
                  <h2 className="text-sm font-semibold text-slate-900">{d.theme}</h2>
                </div>
                {allChecked && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" /> Complete
                  </span>
                )}
              </div>
              <div className="space-y-1.5">
                {d.tasks.map((t) => {
                  const checked = Boolean(progress.checkedPlannerTasks[t.id]);
                  const scaledMin = Math.max(3, Math.round(t.minutes * scaleFactor));
                  return (
                    <div key={t.id} className="flex items-center justify-between gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => onToggleTask(t.id, d.day)}
                        className="flex items-center gap-2 text-left flex-1 min-w-0 cursor-pointer"
                      >
                        <span className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${checked ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300 bg-white'}`}>
                          {checked && <Check className="w-3 h-3" />}
                        </span>
                        <span className={`truncate ${checked ? 'line-through text-slate-400' : 'text-slate-700'}`}>{t.label}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate(t.section)}
                        className="text-blue-700 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {scaledMin}m Open
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ───────────── PROGRESS ANALYTICS ───────────── */
export const AnalyticsView: React.FC<{ progress: UserProgressState }> = ({ progress }) => {
  const streak = calculateStreak(progress.dailyActivity);
  const allStats = Object.values(progress.exerciseStats);
  const totalAttempts = allStats.reduce((s, x) => s + x.attempts, 0);
  const totalCorrect = allStats.reduce((s, x) => s + x.correct, 0);
  const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

  const totalMinutes = Object.values(progress.dailyActivity).reduce((s, d) => s + d.minutes, 0);

  // Category weakness breakdown from real mistakes
  const catCounts: Record<string, number> = {};
  progress.mistakes.filter((m) => !m.resolved).forEach((m) => {
    catCounts[m.category] = (catCounts[m.category] || 0) + 1;
  });
  const weakRows = Object.entries(catCounts).sort((a, b) => b[1] - a[1]);

  const bars = [
    { label: 'Curriculum Lessons', value: progress.completedLessons.length, total: CURRICULUM_LESSONS.length },
    { label: 'Grammar Topics', value: progress.completedGrammar.length, total: GRAMMAR_TOPICS.length },
    { label: 'Vocabulary Learned', value: progress.learnedVocabIds.length, total: VOCABULARY_DB.length },
    { label: '112-Day Planner', value: progress.completedPlannerDays.length, total: 112 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Progress & Analytics</h1>
        <p className="mt-1 text-sm text-slate-600">All numbers below are calculated directly from your real saved study activity.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Current Streak</div>
          <div className="text-2xl font-semibold text-slate-900 mt-1">{streak} days</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Total Exercises</div>
          <div className="text-2xl font-semibold text-slate-900 mt-1">{totalAttempts}</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Overall Accuracy</div>
          <div className="text-2xl font-semibold text-slate-900 mt-1">{totalAttempts > 0 ? `${accuracy}%` : '—'}</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Estimated Study Time</div>
          <div className="text-2xl font-semibold text-slate-900 mt-1">{totalMinutes} min</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h2 className="text-base font-semibold text-slate-900">Completion Across Academy</h2>
          {bars.map((b) => {
            const pct = b.total > 0 ? Math.round((b.value / b.total) * 100) : 0;
            return (
              <div key={b.label} className="space-y-1.5">
                <div className="flex justify-between text-xs tabular-nums">
                  <span className="font-medium text-slate-700">{b.label}</span>
                  <span className="text-slate-500">{b.value} / {b.total} ({pct}%)</span>
                </div>
                <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-700 rounded-full" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <h2 className="text-base font-semibold text-slate-900">Open Weak Areas (by Category)</h2>
          {weakRows.length === 0 ? (
            <p className="text-sm text-slate-500">No weak areas flagged yet. As you practice, any missed topics will appear here.</p>
          ) : (
            <div className="space-y-2.5">
              {weakRows.map(([cat, count]) => (
                <div key={cat} className="flex items-center justify-between text-sm p-3 bg-slate-50 rounded-lg">
                  <span className="capitalize font-medium text-slate-800">{cat.replace('_', ' ')}</span>
                  <span className="text-xs font-semibold text-rose-700 tabular-nums">{count} open mistake{count === 1 ? '' : 's'}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
