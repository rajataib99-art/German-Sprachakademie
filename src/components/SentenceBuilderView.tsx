import React, { useMemo, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Lightbulb, RotateCcw, Shuffle, XCircle } from 'lucide-react';
import { SENTENCE_TOPIC_GROUPS } from '../data/sentenceBuilderData';
import { Level, PracticeQuestion } from '../types/academy';
import { shuffleArray } from '../utils/random';
import { AudioButton } from './AudioButton';

interface SentenceBuilderViewProps {
  speechRate: number;
  onAnswer: (q: PracticeQuestion, answer: string, isCorrect: boolean) => void;
}

export const SentenceBuilderView: React.FC<SentenceBuilderViewProps> = ({ speechRate, onAnswer }) => {
  const [level, setLevel] = useState<'All' | Level>('All');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(SENTENCE_TOPIC_GROUPS[0].id);
  const [iterIdx, setIterIdx] = useState<number>(0);
  const [randomMode, setRandomMode] = useState<boolean>(false);
  const [randomIdx, setRandomIdx] = useState<number>(0);
  const [shuffleSeed, setShuffleSeed] = useState<number>(() => Math.random());

  const [picked, setPicked] = useState<number[]>([]);
  const [result, setResult] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [showHint, setShowHint] = useState<boolean>(false);
  const [solvedIds, setSolvedIds] = useState<Record<string, boolean>>({});

  const visibleTopics = useMemo(
    () => {
      void shuffleSeed;
      return SENTENCE_TOPIC_GROUPS
        .filter((t) => level === 'All' || t.level === level)
        .map((t) => ({ ...t, iterations: shuffleArray(t.iterations) }));
    },
    [level, shuffleSeed]
  );

  const activeTopic =
    visibleTopics.find((t) => t.id === selectedTopicId) || visibleTopics[0];

  const randomDeck = useMemo(() => {
    void shuffleSeed;
    const flat = visibleTopics.flatMap((topic) =>
      topic.iterations.map((iter) => ({ topic, iter }))
    );
    return shuffleArray(flat);
  }, [visibleTopics, shuffleSeed]);

  const currentTopic = randomMode ? randomDeck[randomIdx]?.topic || activeTopic : activeTopic;
  const currentIter = randomMode
    ? randomDeck[randomIdx]?.iter || activeTopic.iterations[0]
    : activeTopic.iterations[iterIdx] || activeTopic.iterations[0];

  const tokens = useMemo(() => shuffleArray(currentIter.scrambled), [currentIter]);
  const remainingIndices = tokens.map((_, i) => i).filter((i) => !picked.includes(i));
  const totalIterations = visibleTopics.reduce((s, t) => s + t.iterations.length, 0);
  const totalSolved = Object.keys(solvedIds).length;

  const resetAttempt = () => {
    setPicked([]);
    setResult('idle');
    setShowHint(false);
  };

  const selectTopic = (topicId: string) => {
    setRandomMode(false);
    setSelectedTopicId(topicId);
    setIterIdx(0);
    resetAttempt();
  };

  const nextSentence = () => {
    if (randomMode) {
      setRandomIdx((i) => (i + 1) % Math.max(1, randomDeck.length));
    } else if (iterIdx + 1 < activeTopic.iterations.length) {
      setIterIdx((i) => i + 1);
    } else {
      const nextTopicPos = (visibleTopics.findIndex((t) => t.id === activeTopic.id) + 1) % visibleTopics.length;
      setSelectedTopicId(visibleTopics[nextTopicPos].id);
      setIterIdx(0);
    }
    resetAttempt();
  };

  const prevSentence = () => {
    if (randomMode) {
      setRandomIdx((i) => (i - 1 + randomDeck.length) % Math.max(1, randomDeck.length));
    } else if (iterIdx > 0) {
      setIterIdx((i) => i - 1);
    } else {
      const prevTopicPos = (visibleTopics.findIndex((t) => t.id === activeTopic.id) - 1 + visibleTopics.length) % visibleTopics.length;
      setSelectedTopicId(visibleTopics[prevTopicPos].id);
      setIterIdx(visibleTopics[prevTopicPos].iterations.length - 1);
    }
    resetAttempt();
  };

  const checkSentence = () => {
    const built = picked.map((i) => tokens[i]).join(' ').replace(/\s+,/g, ',');
    const isCorrect = built.trim() === currentIter.target.trim();
    setResult(isCorrect ? 'correct' : 'wrong');
    if (isCorrect) {
      setSolvedIds((prev) => ({ ...prev, [currentIter.id]: true }));
    }
    onAnswer(
      {
        id: currentIter.id,
        level: currentTopic.level,
        topic: currentTopic.shortTitle,
        category: 'word_order',
        type: 'fill_blank',
        question: currentIter.englishPrompt,
        answer: currentIter.target,
        translation: currentIter.englishPrompt,
        explanation: currentTopic.rule,
        difficulty: currentTopic.level === 'A1' ? 'easy' : currentTopic.level === 'A2' ? 'medium' : 'hard',
      },
      built,
      isCorrect
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Sentence Builder (Complete A1–B1)</h1>
          <p className="mt-1 text-sm text-slate-600 tabular-nums">
            {SENTENCE_TOPIC_GROUPS.length} core word-order topics · {SENTENCE_TOPIC_GROUPS.reduce((s, t) => s + t.iterations.length, 0)} unique sentence iterations · {totalSolved} mastered this session
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex gap-1 p-1 bg-slate-200/70 rounded-lg">
            {(['All', 'A1', 'A2', 'B1'] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => {
                  setLevel(l);
                  setIterIdx(0);
                  setRandomIdx(0);
                  resetAttempt();
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                  level === l ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setRandomMode(true);
              setShuffleSeed(Math.random());
              setRandomIdx(0);
              resetAttempt();
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border cursor-pointer ${
              randomMode
                ? 'bg-blue-700 text-white border-blue-700'
                : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400'
            }`}
          >
            <Shuffle className="w-3.5 h-3.5" />
            Random Mixed Sprint ({totalIterations})
          </button>
        </div>
      </div>

      {/* Exhaustive Topic Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
        {visibleTopics.map((topic) => {
          const solvedInTopic = topic.iterations.filter((it) => solvedIds[it.id]).length;
          const isSelected = !randomMode && topic.id === activeTopic.id;
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => selectTopic(topic.id)}
              className={`px-3 py-2.5 text-left rounded-xl border transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-blue-400'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] opacity-80 tabular-nums">
                <span>{topic.level}</span>
                <span>{solvedInTopic}/{topic.iterations.length} done</span>
              </div>
              <div className="text-xs font-semibold truncate mt-0.5">{topic.shortTitle}</div>
            </button>
          );
        })}
      </div>

      {/* Concept Rule Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs text-blue-700 font-medium">
              {currentTopic.level} · {randomMode ? `Mixed Sprint ${randomIdx + 1}/${randomDeck.length}` : `Iteration ${iterIdx + 1} of ${activeTopic.iterations.length}`}
            </div>
            <h2 className="text-lg font-semibold text-slate-900">{currentTopic.topic}</h2>
          </div>
          {!randomMode && (() => {
            const batchSize = 10;
            const totalBatches = Math.ceil(activeTopic.iterations.length / batchSize);
            const currentBatch = Math.floor(iterIdx / batchSize);
            const batchStart = currentBatch * batchSize;
            const batchItems = activeTopic.iterations.slice(batchStart, batchStart + batchSize);
            return (
              <div className="flex flex-col items-end gap-2">
                {totalBatches > 1 && (
                  <div className="flex flex-wrap gap-1">
                    {Array.from({ length: totalBatches }, (_, b) => {
                      const s = b * batchSize + 1;
                      const e = Math.min(activeTopic.iterations.length, (b + 1) * batchSize);
                      return (
                        <button
                          key={b}
                          type="button"
                          onClick={() => {
                            setIterIdx(b * batchSize);
                            resetAttempt();
                          }}
                          className={`px-2 py-1 text-[11px] font-medium rounded-md border cursor-pointer tabular-nums ${
                            b === currentBatch
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-400'
                          }`}
                        >
                          {s}–{e}
                        </button>
                      );
                    })}
                  </div>
                )}
                <div className="flex flex-wrap gap-1 justify-end">
                  {batchItems.map((it, offset) => {
                    const i = batchStart + offset;
                    return (
                      <button
                        key={it.id}
                        type="button"
                        onClick={() => {
                          setIterIdx(i);
                          resetAttempt();
                        }}
                        className={`w-7 h-7 text-xs font-semibold rounded-lg border cursor-pointer tabular-nums ${
                          i === iterIdx
                            ? 'bg-blue-700 text-white border-blue-700'
                            : solvedIds[it.id]
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-400'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-blue-400'
                        }`}
                      >
                        {i + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </div>

        <p className="text-sm text-slate-700">{currentTopic.rule}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
            <div className="text-xs font-semibold text-slate-500">Model Example</div>
            <div className="mt-1 flex items-start justify-between gap-2">
              <div className="text-sm font-semibold text-slate-900">{currentTopic.exampleDe}</div>
              <AudioButton text={currentTopic.exampleDe} rate={speechRate} />
            </div>
            <div className="text-xs text-slate-500">{currentTopic.exampleEn}</div>
          </div>

          <div className="p-3.5 bg-rose-50/60 border border-rose-200 rounded-lg text-xs">
            <div className="font-semibold text-rose-800">Common Error vs. Corrected</div>
            <div className="mt-1 text-rose-700 line-through">{currentTopic.wrongDe}</div>
            <div className="text-emerald-800 font-semibold mt-0.5">{currentTopic.correctedDe}</div>
            <div className="text-slate-600 mt-1">{currentTopic.errorNote}</div>
          </div>
        </div>
      </div>

      {/* Interactive Tile Builder */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-xs text-slate-500">Build this German sentence using the word tiles:</div>
            <h3 className="text-xl font-semibold text-slate-900 mt-0.5">{currentIter.englishPrompt}</h3>
          </div>
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 hover:bg-amber-100 rounded-lg cursor-pointer"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            {showHint ? 'Hide Hint' : 'Show Hint'}
          </button>
        </div>

        {showHint && (
          <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-lg text-xs text-amber-950">
            <strong>Hint:</strong> {currentIter.hint}
          </div>
        )}

        {/* Selected sentence strip */}
        <div className="min-h-[64px] p-3.5 bg-slate-50 border border-dashed border-slate-300 rounded-xl flex flex-wrap gap-2 items-center">
          {picked.length === 0 ? (
            <span className="text-sm text-slate-400">Click word tiles below in order to build your sentence...</span>
          ) : (
            picked.map((tokenIdx, pos) => (
              <button
                key={`${currentIter.id}-p-${tokenIdx}`}
                type="button"
                onClick={() => {
                  setPicked((p) => p.filter((_, i) => i !== pos));
                  setResult('idle');
                }}
                className="px-3.5 py-2 text-sm font-medium bg-blue-700 text-white rounded-lg hover:bg-blue-800 cursor-pointer"
              >
                {tokens[tokenIdx]}
              </button>
            ))
          )}
        </div>

        {/* Remaining token bank */}
        <div className="flex flex-wrap gap-2">
          {remainingIndices.map((tokenIdx) => (
            <button
              key={`${currentIter.id}-r-${tokenIdx}`}
              type="button"
              onClick={() => {
                setPicked((p) => [...p, tokenIdx]);
                setResult('idle');
              }}
              className="px-3.5 py-2 text-sm font-medium bg-white border border-slate-300 text-slate-800 rounded-lg hover:border-blue-600 hover:bg-blue-50 cursor-pointer"
            >
              {tokens[tokenIdx]}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={picked.length !== tokens.length}
              onClick={checkSentence}
              className="px-5 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 rounded-lg cursor-pointer"
            >
              Check Sentence
            </button>
            <button
              type="button"
              onClick={resetAttempt}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSentence}
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>
            <button
              type="button"
              onClick={nextSentence}
              className="inline-flex items-center gap-1 px-4 py-2 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg cursor-pointer"
            >
              Next Sentence
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Result feedback */}
        {result === 'correct' && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl space-y-2 text-sm text-emerald-950">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                Exact match: {currentIter.target}
              </span>
              <AudioButton text={currentIter.target} rate={speechRate} label="Hear Sentence" />
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {currentIter.breakdown.map((b) => (
                <span key={b} className="text-xs font-mono text-emerald-900 bg-white border border-emerald-200 px-2 py-0.5 rounded">
                  {b}
                </span>
              ))}
            </div>
          </div>
        )}

        {result === 'wrong' && (
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-sm text-rose-950 space-y-1.5">
            <div className="inline-flex items-center gap-2 font-semibold">
              <XCircle className="w-4 h-4 text-rose-700" />
              Not quite the right German word order.
            </div>
            <div className="text-xs text-slate-800">
              Correct order: <strong>{currentIter.target}</strong>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {currentIter.breakdown.map((b) => (
                <span key={b} className="text-xs font-mono text-rose-900 bg-white border border-rose-200 px-2 py-0.5 rounded">
                  {b}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
