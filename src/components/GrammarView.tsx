import React, { useState } from 'react';
import { CheckCircle2, ChevronLeft } from 'lucide-react';
import { GRAMMAR_TOPICS } from '../data/grammarData';
import { Level, PracticeQuestion } from '../types/academy';
import { AudioButton } from './AudioButton';
import { PracticeRunner } from './PracticeRunner';

interface GrammarViewProps {
  completedGrammar: string[];
  speechRate: number;
  onCompleteGrammar: (id: string) => void;
  onAnswer: (q: PracticeQuestion, answer: string, isCorrect: boolean) => void;
}

export const GrammarView: React.FC<GrammarViewProps> = ({
  completedGrammar,
  speechRate,
  onCompleteGrammar,
  onAnswer,
}) => {
  const [levelFilter, setLevelFilter] = useState<'All' | Level>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = GRAMMAR_TOPICS.find((g) => g.id === selectedId);

  if (selected) {
    const done = completedGrammar.includes(selected.id);
    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={() => setSelectedId(null)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Grammar Academy
        </button>

        <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-200">
            <div>
              <div className="text-xs text-blue-700 font-medium">{selected.level} · Topic {selected.number} · {selected.germanTerm}</div>
              <h1 className="text-2xl font-semibold text-slate-900 mt-1">{selected.title}</h1>
              <p className="mt-1.5 text-sm text-slate-600 max-w-3xl">{selected.summary}</p>
            </div>
            {done && (
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                <CheckCircle2 className="w-4 h-4" /> Mastered
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">When to Use It</h2>
              <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">{selected.whenToUse}</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900">Formation Rules</h2>
              <ul className="mt-1.5 space-y-1.5 text-sm text-slate-700 list-disc pl-5">
                {selected.formationRules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </div>

          {selected.tables.map((t) => (
            <div key={t.title} className="border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-900">
                {t.title}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="border-b border-slate-200 text-xs text-slate-500">
                    <tr>
                      {t.headers.map((h) => (
                        <th key={h} className="px-4 py-2.5 font-semibold whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {t.rows.map((row, idx) => (
                      <tr key={idx}>
                        {row.map((cell, ci) => (
                          <td key={ci} className={`px-4 py-2.5 whitespace-nowrap ${ci === 0 ? 'font-medium text-slate-900' : 'font-mono text-xs md:text-sm text-slate-700'}`}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          <div>
            <h2 className="text-sm font-semibold text-slate-900 mb-3">Annotated Examples</h2>
            <div className="space-y-2.5">
              {selected.examples.map((ex) => (
                <div key={ex.de} className="flex items-start justify-between gap-3 p-3.5 bg-slate-50 rounded-lg border border-slate-200">
                  <div>
                    <div className="text-xs text-slate-500 capitalize">{ex.type} sentence</div>
                    <div className="text-sm font-semibold text-slate-900 mt-0.5">{ex.de}</div>
                    <div className="text-xs text-slate-600">{ex.en}</div>
                    <div className="text-xs font-mono text-blue-700 mt-1">{ex.breakdown}</div>
                  </div>
                  <AudioButton text={ex.de} rate={speechRate} />
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-rose-50/60 border border-rose-200 rounded-lg">
              <h3 className="text-xs font-semibold text-rose-800 mb-2">Common Mistakes to Avoid</h3>
              <div className="space-y-2 text-xs">
                {selected.commonMistakes.map((m) => (
                  <div key={m.wrong}>
                    <div className="text-rose-700 line-through">{m.wrong}</div>
                    <div className="text-emerald-800 font-semibold">{m.right}</div>
                    <div className="text-slate-600">{m.why}</div>
                  </div>
                ))}
              </div>
            </div>
            {selected.exceptions && selected.exceptions.length > 0 && (
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                <h3 className="text-xs font-semibold text-slate-800 mb-2">Key Exceptions</h3>
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700">
                  {selected.exceptions.map((ex) => (
                    <li key={ex}>{ex}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <PracticeRunner
          title={`Practice After This Concept: ${selected.germanTerm}`}
          questions={selected.practice}
          speechRate={speechRate}
          onAnswer={onAnswer}
          onAllCorrect={(pct) => {
            if (pct >= 60) {
              onCompleteGrammar(selected.id);
            }
          }}
        />
      </div>
    );
  }

  const filtered = GRAMMAR_TOPICS.filter((g) => levelFilter === 'All' || g.level === levelFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Grammar Academy</h1>
          <p className="mt-1 text-sm text-slate-600">
            Clear English explanations, full tables, common mistakes, and interactive practice after every rule.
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((g) => {
          const done = completedGrammar.includes(g.id);
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => setSelectedId(g.id)}
              className="bg-white border border-slate-200 hover:border-blue-500 rounded-xl p-5 text-left transition-colors cursor-pointer flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{g.level} · {g.germanTerm}</span>
                  {done && (
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Mastered
                    </span>
                  )}
                </div>
                <h2 className="mt-1.5 text-base font-semibold text-slate-900">{g.title}</h2>
                <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">{g.summary}</p>
              </div>
              <div className="text-xs font-medium text-blue-700">
                Open rules + {g.practice.length} exercises →
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
