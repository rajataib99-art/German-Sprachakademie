import React, { useState } from 'react';
import { CheckCircle2, ChevronLeft } from 'lucide-react';
import { CURRICULUM_LESSONS } from '../data/curriculumData';
import { VOCABULARY_DB } from '../data/vocabularyData';
import { Level, PracticeQuestion } from '../types/academy';
import { AudioButton } from './AudioButton';
import { PracticeRunner } from './PracticeRunner';

interface CurriculumViewProps {
  completedLessons: string[];
  speechRate: number;
  onCompleteLesson: (lessonId: string) => void;
  onAnswer: (q: PracticeQuestion, answer: string, isCorrect: boolean) => void;
}

export const CurriculumView: React.FC<CurriculumViewProps> = ({
  completedLessons,
  speechRate,
  onCompleteLesson,
  onAnswer,
}) => {
  const [levelFilter, setLevelFilter] = useState<'All' | Level>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = CURRICULUM_LESSONS.find((l) => l.id === selectedId);

  if (selected) {
    const lessonVocab = VOCABULARY_DB.filter((v) => selected.vocabIds.includes(v.id));
    const isCompleted = completedLessons.includes(selected.id);

    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={() => setSelectedId(null)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Learning Path
        </button>

        <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-200">
            <div>
              <div className="text-xs text-blue-700 font-medium">
                {selected.level} · Module {selected.moduleNumber} · ~{selected.durationMin} min
              </div>
              <h1 className="text-2xl font-semibold text-slate-900 mt-1">{selected.title}</h1>
              <div className="text-sm text-slate-500 font-serif italic mt-0.5">{selected.germanTitle}</div>
            </div>
            {isCompleted && (
              <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                <CheckCircle2 className="w-4 h-4" />
                Completed
              </div>
            )}
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-900">1. Learning Objectives</h2>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-700 list-disc pl-5">
              {selected.objectives.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-900">2. Introduction</h2>
            <p className="mt-1.5 text-sm text-slate-700 leading-relaxed max-w-3xl">{selected.introduction}</p>
          </div>

          {selected.teachingPoints.map((tp) => (
            <div key={tp.heading} className="space-y-3 pt-4 border-t border-slate-100">
              <h2 className="text-base font-semibold text-slate-900">3. {tp.heading}</h2>
              <p className="text-sm text-slate-700">{tp.explanation}</p>
              {tp.table && (
                <div className="border border-slate-200 rounded-lg overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-xs text-slate-600">
                      <tr>
                        {tp.table.headers.map((h) => (
                          <th key={h} className="px-4 py-2.5 font-semibold">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {tp.table.rows.map((row, idx) => (
                        <tr key={idx}>
                          {row.map((cell, ci) => (
                            <td key={ci} className="px-4 py-2.5 text-slate-800">{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              <div className="space-y-2">
                {tp.examples.map((ex) => (
                  <div key={ex.de} className="flex items-start justify-between gap-3 p-3 bg-slate-50 rounded-lg">
                    <div>
                      <div className="text-sm font-medium text-slate-900">{ex.de}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{ex.en}</div>
                    </div>
                    <AudioButton text={ex.de} rate={speechRate} />
                  </div>
                ))}
              </div>
            </div>
          ))}

          {lessonVocab.length > 0 && (
            <div className="pt-4 border-t border-slate-100">
              <h2 className="text-sm font-semibold text-slate-900 mb-3">4. Key Lesson Vocabulary</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {lessonVocab.map((v) => (
                  <div key={v.id} className="flex items-center justify-between gap-2 p-3 border border-slate-200 rounded-lg">
                    <div>
                      <div className="text-sm font-medium text-slate-900">
                        {v.article ? <span className={v.article.startsWith('der') ? 'text-blue-700' : v.article === 'das' ? 'text-emerald-700' : 'text-rose-700'}>{v.article} </span> : null}
                        {v.german}
                      </div>
                      <div className="text-xs text-slate-500">{v.english}</div>
                    </div>
                    <AudioButton text={`${v.article ? v.article + ' ' : ''}${v.german}`} rate={speechRate} />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-slate-100 space-y-2">
            <h2 className="text-sm font-semibold text-slate-900">5. Sentence Construction Pattern</h2>
            <div className="font-mono text-xs bg-slate-50 p-3 rounded-lg text-slate-700 border border-slate-200">
              {selected.sentencePattern.pattern}
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {selected.sentencePattern.parts.map((p, i) => (
                <span key={i} className="px-3 py-1.5 text-sm font-medium bg-blue-50 text-blue-900 rounded-md">
                  {p}
                </span>
              ))}
            </div>
            <div className="text-xs text-slate-500">{selected.sentencePattern.exampleEn}</div>
          </div>

          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 text-sm text-slate-700">
            <span className="font-semibold text-slate-900">Real-life tip: </span>
            {selected.realLifeTip}
          </div>
        </div>

        <PracticeRunner
          title="Knowledge Check — Pass to Mark Lesson Complete"
          questions={selected.practice}
          speechRate={speechRate}
          onAnswer={onAnswer}
          onAllCorrect={(pct) => {
            if (pct >= 60) {
              onCompleteLesson(selected.id);
            }
          }}
        />
      </div>
    );
  }

  const filtered = CURRICULUM_LESSONS.filter((l) => levelFilter === 'All' || l.level === levelFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Learning Path (A1 → B1)</h1>
          <p className="mt-1 text-sm text-slate-600">
            Structured lessons complete only once you pass the concept knowledge check (60%+).
          </p>
        </div>
        <div className="flex gap-1 p-1 bg-slate-200/70 rounded-lg">
          {(['All', 'A1', 'A2', 'B1'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                levelFilter === lvl ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((lesson) => {
          const done = completedLessons.includes(lesson.id);
          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => setSelectedId(lesson.id)}
              className="bg-white border border-slate-200 hover:border-blue-500 rounded-xl p-5 text-left transition-colors cursor-pointer flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{lesson.level} · Module {lesson.moduleNumber} · {lesson.durationMin} min</span>
                  {done && (
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Done
                    </span>
                  )}
                </div>
                <h2 className="mt-1.5 text-base font-semibold text-slate-900">{lesson.title}</h2>
                <p className="text-xs font-serif italic text-slate-500">{lesson.germanTitle}</p>
                <p className="mt-2 text-sm text-slate-600 line-clamp-2">{lesson.introduction}</p>
              </div>
              <div className="text-xs font-medium text-blue-700">
                Open lesson & {lesson.practice.length} practice questions →
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
