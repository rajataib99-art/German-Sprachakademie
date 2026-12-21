import React, { useMemo, useState } from 'react';
import { Check, Search } from 'lucide-react';
import { VOCAB_TOPICS, VOCABULARY_DB } from '../data/vocabularyData';
import { Level, PracticeQuestion } from '../types/academy';
import { AudioButton } from './AudioButton';
import { PracticeRunner } from './PracticeRunner';

interface VocabularyViewProps {
  learnedVocabIds: string[];
  speechRate: number;
  onToggleLearned: (id: string) => void;
  onAnswer: (q: PracticeQuestion, answer: string, isCorrect: boolean) => void;
}

export const VocabularyView: React.FC<VocabularyViewProps> = ({
  learnedVocabIds,
  speechRate,
  onToggleLearned,
  onAnswer,
}) => {
  const [level, setLevel] = useState<'All' | Level>('All');
  const [topic, setTopic] = useState('All');
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [showQuiz, setShowQuiz] = useState(false);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(50);
  const [quizSize, setQuizSize] = useState(25);
  const [quizSeed, setQuizSeed] = useState(0);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return VOCABULARY_DB.filter((v) => {
      if (level !== 'All' && v.level !== level) return false;
      if (topic !== 'All' && v.topic !== topic) return false;
      if (category !== 'All' && v.category !== category) return false;
      if (q && !v.german.toLowerCase().includes(q) && !v.english.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [level, topic, category, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages - 1);
  const visibleWords = useMemo(
    () => filtered.slice(safePage * pageSize, (safePage + 1) * pageSize),
    [filtered, safePage, pageSize]
  );

  const quizQuestions: PracticeQuestion[] = useMemo(() => {
    const arr = [...filtered];
    for (let i = arr.length - 1; i > 0; i--) {
      const s = Math.sin((i + 1) * (quizSeed + 17.3)) * 10000;
      const j = Math.floor((s - Math.floor(s)) * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    const pool = arr.slice(0, quizSize);
    return pool.map((item) => {
      const sameCat = VOCABULARY_DB.filter(
        (x) => x.id !== item.id && x.category === item.category && x.english !== item.english
      );
      const distractors: string[] = [];
      for (let k = 0; k < sameCat.length && distractors.length < 3; k++) {
        const idx = (item.id.charCodeAt(item.id.length - 1) * 31 + k * 7 + quizSeed * 13) % sameCat.length;
        const candidate = sameCat[idx].english;
        if (!distractors.includes(candidate)) distractors.push(candidate);
      }
      const options = [item.english, ...distractors].sort();
      return {
        id: `VQ-${quizSeed}-${item.id}`,
        level: item.level,
        topic: item.topic,
        category: 'vocabulary',
        type: 'multiple_choice',
        question: `What does "${item.article ? item.article + ' ' : ''}${item.german}" mean?`,
        options,
        answer: item.english,
        translation: `${item.german} = ${item.english}`,
        explanation: `Example: ${item.exampleDe} (${item.exampleEn})`,
        difficulty: item.level === 'A1' ? 'easy' : item.level === 'A2' ? 'medium' : 'hard',
      };
    });
  }, [filtered, quizSize, quizSeed]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Vocabulary Academy</h1>
          <p className="mt-1 text-sm text-slate-600 tabular-nums">
            Showing {filtered.length} of {VOCABULARY_DB.length} curated words · {learnedVocabIds.length} marked learned
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={quizSize}
            onChange={(e) => setQuizSize(Number(e.target.value))}
            className="px-2.5 py-2 text-xs font-medium border border-slate-200 rounded-lg bg-white text-slate-700"
          >
            <option value={10}>Quiz: 10 words</option>
            <option value={25}>Quiz: 25 words</option>
            <option value={50}>Quiz: 50 words</option>
          </select>
          <button
            type="button"
            onClick={() => {
              if (!showQuiz) setQuizSeed((s) => s + 1);
              setShowQuiz((s) => !s);
            }}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
          >
            {showQuiz ? 'Hide Mini-Quiz' : 'Practice Filtered Words'}
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(0);
            }}
            placeholder="Search German or English..."
            className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white"
          />
        </div>
        <select
          value={level}
          onChange={(e) => {
            setLevel(e.target.value as 'All' | Level);
            setPage(0);
          }}
          className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
        >
          <option value="All">All Levels ({VOCABULARY_DB.length})</option>
          <option value="A1">A1 ({VOCABULARY_DB.filter((v) => v.level === 'A1').length})</option>
          <option value="A2">A2 ({VOCABULARY_DB.filter((v) => v.level === 'A2').length})</option>
          <option value="B1">B1 ({VOCABULARY_DB.filter((v) => v.level === 'B1').length})</option>
        </select>
        <select
          value={topic}
          onChange={(e) => {
            setTopic(e.target.value);
            setPage(0);
          }}
          className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
        >
          <option value="All">All Topics</option>
          {VOCAB_TOPICS.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(0);
          }}
          className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
        >
          <option value="All">All Word Types</option>
          <option value="noun">Nouns</option>
          <option value="verb">Verbs</option>
          <option value="adjective">Adjectives</option>
          <option value="connector">Connectors</option>
          <option value="adverb">Adverbs</option>
        </select>
        <select
          value={pageSize}
          onChange={(e) => {
            setPageSize(Number(e.target.value));
            setPage(0);
          }}
          className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
        >
          <option value={50}>50 / page</option>
          <option value={100}>100 / page</option>
          <option value={200}>200 / page</option>
        </select>
      </div>

      {showQuiz && quizQuestions.length > 0 && (
        <PracticeRunner
          key={quizSeed}
          title={`Quick Practice: ${quizQuestions.length} Random Words from Current Filter`}
          questions={quizQuestions}
          speechRate={speechRate}
          onAnswer={onAnswer}
        />
      )}

      {/* Vocabulary Table / Cards */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">German Word</th>
                <th className="px-4 py-3 font-semibold">English</th>
                <th className="px-4 py-3 font-semibold">Level / Topic</th>
                <th className="px-4 py-3 font-semibold">Forms & Example</th>
                <th className="px-4 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleWords.map((v) => {
                const learned = learnedVocabIds.includes(v.id);
                const artColor =
                  v.article?.startsWith('der')
                    ? 'text-blue-700'
                    : v.article === 'das'
                    ? 'text-emerald-700'
                    : 'text-rose-700';
                return (
                  <tr key={v.id} className={learned ? 'bg-emerald-50/30' : ''}>
                    <td className="px-4 py-3.5 align-top whitespace-nowrap">
                      <div className="font-semibold text-slate-900">
                        {v.article ? <span className={`${artColor} mr-1`}>{v.article}</span> : null}
                        {v.german}
                      </div>
                      <div className="text-xs text-slate-500">{v.category}{v.plural && v.plural !== '—' ? ` · Pl: ${v.plural}` : ''}</div>
                    </td>
                    <td className="px-4 py-3.5 align-top text-slate-800">{v.english}</td>
                    <td className="px-4 py-3.5 align-top whitespace-nowrap text-xs text-slate-500">
                      {v.level} · {v.topic}
                    </td>
                    <td className="px-4 py-3.5 align-top max-w-md">
                      {v.verbForms && <div className="text-xs font-mono text-slate-600 mb-0.5">{v.verbForms}</div>}
                      {v.preposition && <div className="text-xs font-mono text-blue-700 mb-0.5">+ {v.preposition}</div>}
                      <div className="text-xs text-slate-800">{v.exampleDe}</div>
                      <div className="text-xs text-slate-500">{v.exampleEn}</div>
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      <div className="flex items-center justify-end gap-2">
                        <AudioButton text={`${v.article ? v.article + ' ' : ''}${v.german}`} rate={speechRate} />
                        <button
                          type="button"
                          onClick={() => onToggleLearned(v.id)}
                          title={learned ? 'Mark as unlearned' : 'Mark as learned'}
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                            learned
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                              : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                          {learned ? 'Learned' : 'Mark'}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-4 py-3 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3 text-xs">
            <button
              type="button"
              disabled={safePage === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              className="px-3 py-1.5 font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 disabled:opacity-40 rounded-lg cursor-pointer"
            >
              Previous
            </button>
            <div className="flex items-center gap-2 text-slate-600 tabular-nums">
              <span>
                Showing {safePage * pageSize + 1}–{Math.min(filtered.length, (safePage + 1) * pageSize)} of {filtered.length}
              </span>
              <select
                value={safePage}
                onChange={(e) => setPage(Number(e.target.value))}
                className="px-2 py-1 border border-slate-200 rounded-md bg-white text-slate-700"
              >
                {Array.from({ length: totalPages }, (_, i) => (
                  <option key={i} value={i}>
                    Page {i + 1} of {totalPages}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              disabled={safePage + 1 >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              className="px-3 py-1.5 font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 rounded-lg cursor-pointer"
            >
              Next Page
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
