import React, { useMemo, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, RotateCcw, Shuffle, XCircle } from 'lucide-react';
import { Level, PracticeQuestion } from '../types/academy';
import { AudioButton } from './AudioButton';

interface PracticeRunnerProps {
  title?: string;
  questions: PracticeQuestion[];
  speechRate?: number;
  defaultPageSize?: number;
  onAnswer: (question: PracticeQuestion, userAnswer: string, isCorrect: boolean) => void;
  onAllCorrect?: (scorePercent: number) => void;
}

export const PracticeRunner: React.FC<PracticeRunnerProps> = ({
  title = 'Practice After This Concept',
  questions,
  speechRate = 0.95,
  defaultPageSize = 10,
  onAnswer,
  onAllCorrect,
}) => {
  const [levelFilter, setLevelFilter] = useState<'All' | Level>('All');
  const [shuffleKey, setShuffleKey] = useState(0);
  const [pageSize, setPageSize] = useState(defaultPageSize);
  const [page, setPage] = useState(0);

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});
  const [fillInputs, setFillInputs] = useState<Record<string, string>>({});

  const showControls = questions.length > 10;

  const filteredQuestions = useMemo(() => {
    const base =
      levelFilter === 'All' ? questions : questions.filter((q) => q.level === levelFilter);
    if (shuffleKey === 0) return base;
    const arr = [...base];
    for (let i = arr.length - 1; i > 0; i--) {
      const seed = Math.sin((i + 1) * (shuffleKey + 13.7)) * 10000;
      const j = Math.floor((seed - Math.floor(seed)) * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [questions, levelFilter, shuffleKey]);

  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / pageSize));
  const safePage = Math.min(page, totalPages - 1);
  const visibleQuestions = filteredQuestions.slice(safePage * pageSize, (safePage + 1) * pageSize);

  if (questions.length === 0) return null;

  const isQuestionCorrect = (q: PracticeQuestion) => {
    if (!submitted[q.id]) return false;
    const given = (answers[q.id] || '').trim().toLowerCase();
    const target = q.answer.trim().toLowerCase();
    const alts = (q.alternatives || []).map((a) => a.trim().toLowerCase());
    return given === target || alts.includes(given);
  };

  const totalAnswered = questions.filter((q) => submitted[q.id]).length;
  const totalCorrect = questions.filter(isQuestionCorrect).length;

  const checkAnswer = (q: PracticeQuestion, givenRaw: string) => {
    if (submitted[q.id]) return;
    const given = givenRaw.trim();
    if (!given) return;
    const target = q.answer.trim().toLowerCase();
    const alts = (q.alternatives || []).map((a) => a.trim().toLowerCase());
    const isCorrect = given.toLowerCase() === target || alts.includes(given.toLowerCase());

    setAnswers((prev) => ({ ...prev, [q.id]: given }));
    setSubmitted((prev) => ({ ...prev, [q.id]: true }));
    onAnswer(q, given, isCorrect);

    const nextAnswered = totalAnswered + 1;
    const nextCorrect = totalCorrect + (isCorrect ? 1 : 0);
    if (nextAnswered === questions.length && onAllCorrect) {
      onAllCorrect(Math.round((nextCorrect / questions.length) * 100));
    }
  };

  const resetAll = () => {
    setAnswers({});
    setSubmitted({});
    setFillInputs({});
    setPage(0);
  };

  const handleShuffle = () => {
    setShuffleKey((k) => k + 1);
    setPage(0);
  };

  return (
    <section className="mt-8 bg-white border border-slate-200 rounded-xl p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <h3 className="text-base font-semibold text-slate-900">{title}</h3>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
            {totalAnswered} of {questions.length} answered · {totalCorrect} correct · Mistakes auto-saved to My Mistakes
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {showControls && (
            <>
              <select
                value={levelFilter}
                onChange={(e) => {
                  setLevelFilter(e.target.value as 'All' | Level);
                  setPage(0);
                }}
                className="px-2.5 py-1.5 text-xs font-medium border border-slate-200 rounded-lg bg-slate-50 text-slate-700"
              >
                <option value="All">All Levels ({questions.length})</option>
                <option value="A1">A1 ({questions.filter((q) => q.level === 'A1').length})</option>
                <option value="A2">A2 ({questions.filter((q) => q.level === 'A2').length})</option>
                <option value="B1">B1 ({questions.filter((q) => q.level === 'B1').length})</option>
              </select>

              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPage(0);
                }}
                className="px-2.5 py-1.5 text-xs font-medium border border-slate-200 rounded-lg bg-slate-50 text-slate-700"
              >
                <option value={10}>10 / page</option>
                <option value={25}>25 / page</option>
                <option value={50}>50 / page</option>
                <option value={Math.max(100, filteredQuestions.length)}>Show all ({filteredQuestions.length})</option>
              </select>

              <button
                type="button"
                onClick={handleShuffle}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" />
                Shuffle
              </button>
            </>
          )}

          {totalAnswered > 0 && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Answers
            </button>
          )}
        </div>
      </div>

      {/* Progress Bar for larger question banks */}
      {showControls && (
        <div className="mt-3 h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-700 rounded-full transition-all duration-300"
            style={{ width: `${Math.round((totalAnswered / Math.max(1, questions.length)) * 100)}%` }}
          />
        </div>
      )}

      {/* Question List */}
      <div className="divide-y divide-slate-100">
        {visibleQuestions.map((q, idx) => {
          const displayNum = safePage * pageSize + idx + 1;
          const isDone = Boolean(submitted[q.id]);
          const given = answers[q.id] || '';
          const alts = (q.alternatives || []).map((a) => a.trim().toLowerCase());
          const isCorrect =
            isDone &&
            (given.trim().toLowerCase() === q.answer.trim().toLowerCase() ||
              alts.includes(given.trim().toLowerCase()));

          return (
            <div key={q.id} className="py-5 first:pt-4 last:pb-1">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-slate-500 mb-1 tabular-nums">
                    Question {displayNum} of {filteredQuestions.length} · {q.level} · {q.topic}
                  </div>
                  <p className="text-sm font-medium text-slate-900 leading-relaxed">{q.question}</p>
                </div>
                <AudioButton text={q.question.replace('___', q.answer)} rate={speechRate} label="Listen" />
              </div>

              {q.type === 'multiple_choice' && q.options ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {q.options.map((opt) => {
                    const selected = isDone && given === opt;
                    const isAnswer = isDone && opt === q.answer;
                    let cls =
                      'px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors text-left';
                    if (!isDone) {
                      cls += ' bg-white border-slate-200 text-slate-800 hover:border-blue-600 hover:bg-blue-50 cursor-pointer';
                    } else if (isAnswer) {
                      cls += ' bg-emerald-50 border-emerald-600 text-emerald-800';
                    } else if (selected && !isCorrect) {
                      cls += ' bg-rose-50 border-rose-600 text-rose-800';
                    } else {
                      cls += ' bg-slate-50 border-slate-200 text-slate-400';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={isDone}
                        onClick={() => checkAnswer(q, opt)}
                        className={cls}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <form
                  className="mt-3 flex flex-wrap items-center gap-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    checkAnswer(q, fillInputs[q.id] || '');
                  }}
                >
                  <input
                    type="text"
                    disabled={isDone}
                    value={isDone ? given : fillInputs[q.id] || ''}
                    onChange={(e) => setFillInputs((p) => ({ ...p, [q.id]: e.target.value }))}
                    placeholder="Type your German answer..."
                    className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white min-w-[220px] disabled:bg-slate-50"
                  />
                  {!isDone && (
                    <button
                      type="submit"
                      className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
                    >
                      Check
                    </button>
                  )}
                </form>
              )}

              {isDone && (
                <div
                  className={`mt-3 p-3.5 rounded-lg border text-sm ${
                    isCorrect
                      ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                      : 'bg-rose-50/70 border-rose-200 text-rose-950'
                  }`}
                >
                  <div className="flex items-center gap-2 font-semibold">
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                        <span>Correct</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-rose-700 shrink-0" />
                        <span>Not quite — Correct answer: {q.answer}</span>
                      </>
                    )}
                  </div>
                  <p className="mt-1 text-slate-700">{q.explanation}</p>
                  <p className="mt-1 text-xs text-slate-500">Translation: {q.translation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={safePage === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded-lg cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Previous
          </button>

          <div className="flex items-center gap-2 text-xs text-slate-600 tabular-nums">
            <span>Batch {safePage + 1} of {totalPages}</span>
            {totalPages > 2 && (
              <select
                value={safePage}
                onChange={(e) => setPage(Number(e.target.value))}
                className="px-2 py-1 text-xs border border-slate-200 rounded-md bg-slate-50 text-slate-700"
                aria-label="Jump to batch"
              >
                {Array.from({ length: totalPages }, (_, i) => {
                  const start = i * pageSize + 1;
                  const end = Math.min(filteredQuestions.length, (i + 1) * pageSize);
                  return (
                    <option key={i} value={i}>
                      Q{start}–{end}
                    </option>
                  );
                })}
              </select>
            )}
          </div>

          <button
            type="button"
            disabled={safePage + 1 >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 rounded-lg cursor-pointer"
          >
            Next Batch
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {totalAnswered === questions.length && (
        <div className="mt-4 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm font-semibold text-slate-900 tabular-nums">
            All {questions.length} Complete: {totalCorrect}/{questions.length} ({Math.round((totalCorrect / questions.length) * 100)}%)
          </div>
          <span className="text-xs text-slate-600">
            {totalCorrect === questions.length
              ? 'Mastered! Perfect score across all variations.'
              : 'Review missed variations in My Mistakes or click Shuffle to drill again.'}
          </span>
        </div>
      )}
    </section>
  );
};
