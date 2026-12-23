import React, { useMemo, useState } from 'react';
import { ChevronRight, Image as ImageIcon, RotateCw, Search, Shuffle } from 'lucide-react';
import { ALL_FLASHCARDS, FLASHCARD_DECKS } from '../data/skillsData';
import { FlashcardProgress, Level } from '../types/academy';
import { shuffleArray } from '../utils/random';
import { SrsRating } from '../utils/storage';
import { AudioButton } from './AudioButton';
import { FlashcardVisualBanner } from './FlashcardVisualBanner';

interface FlashcardsViewProps {
  cardProgress: Record<string, FlashcardProgress>;
  speechRate: number;
  onRate: (cardId: string, rating: SrsRating) => void;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  cardProgress,
  speechRate,
  onRate,
}) => {
  const [deck, setDeck] = useState<string>('All Due');
  const [levelFilter, setLevelFilter] = useState<'All' | Level>('All');
  const [search, setSearch] = useState('');
  const [shuffleSeed, setShuffleSeed] = useState(() => Math.random());
  const [skipOffset, setSkipOffset] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [showVisuals, setShowVisuals] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const [reviewedInSession, setReviewedInSession] = useState(0);

  const now = Date.now();

  const deckCounts = useMemo(() => {
    const counts: Record<string, number> = { 'All Due': ALL_FLASHCARDS.length };
    for (const c of ALL_FLASHCARDS) {
      counts[c.deck] = (counts[c.deck] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredBase = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_FLASHCARDS.filter((c) => {
      if (deck !== 'All Due' && c.deck !== deck) return false;
      if (levelFilter !== 'All' && c.level !== levelFilter) return false;
      if (q && !c.front.toLowerCase().includes(q) && !c.back.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [deck, levelFilter, search]);

  const queue = useMemo(() => {
    const due = filteredBase.filter((c) => !cardProgress[c.id] || cardProgress[c.id].nextReview <= now);
    const list = due.length > 0 ? due : filteredBase;
    // Always randomize flashcard order on every session/filter/shuffle
    void shuffleSeed;
    return shuffleArray(list);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filteredBase, cardProgress, shuffleSeed]);

  const safeIdx = queue.length > 0 ? skipOffset % queue.length : 0;
  const card = queue[safeIdx];
  const dueTotal = ALL_FLASHCARDS.filter((c) => !cardProgress[c.id] || cardProgress[c.id].nextReview <= now).length;
  const filteredDue = filteredBase.filter((c) => !cardProgress[c.id] || cardProgress[c.id].nextReview <= now).length;

  const handleRate = (rating: SrsRating) => {
    if (!card) return;
    onRate(card.id, rating);
    setFlipped(false);
    setReviewedInSession((n) => n + 1);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Flashcards & Spaced Repetition</h1>
          <p className="mt-1 text-sm text-slate-600 tabular-nums">
            {dueTotal} cards due across {ALL_FLASHCARDS.length} total cards · {filteredDue} due in current filter · {reviewedInSession} reviewed this session
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowVisuals((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border cursor-pointer ${
              showVisuals
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            {showVisuals ? 'Visuals: ON' : 'Visuals: OFF'}
          </button>
          <button
            type="button"
            onClick={() => {
              setShuffleSeed(Math.random());
              setSkipOffset(0);
              setFlipped(false);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Reshuffle Queue
          </button>
          <button
            type="button"
            onClick={() => {
              setReverse((r) => !r);
              setFlipped(false);
            }}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" />
            {reverse ? 'Mode: Back → Front' : 'Mode: Front → Back'}
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setSkipOffset(0);
                setFlipped(false);
              }}
              placeholder="Search German or English across 2,000 flashcards..."
              className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-200 rounded-lg bg-slate-50 focus:bg-white"
            />
          </div>
          {(['All', 'A1', 'A2', 'B1'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setLevelFilter(lvl);
                setSkipOffset(0);
                setFlipped(false);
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

        <div className="flex flex-wrap gap-1.5">
          {['All Due', ...FLASHCARD_DECKS].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => {
                setDeck(d);
                setSkipOffset(0);
                setFlipped(false);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer tabular-nums ${
                deck === d
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-400'
              }`}
            >
              {d} ({deckCounts[d] || 0})
            </button>
          ))}
        </div>
      </div>

      {card ? (
        <div className="max-w-2xl mx-auto space-y-4">
          <div
            role="button"
            tabIndex={0}
            onClick={() => setFlipped((f) => !f)}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                setFlipped((f) => !f);
              }
            }}
            className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 min-h-[320px] flex flex-col items-center justify-center text-center cursor-pointer hover:border-blue-400 transition-colors select-none shadow-sm"
          >
            {showVisuals && (
              <FlashcardVisualBanner
                card={card}
                flipped={flipped}
                hideGenderCue={card.deck === 'der / die / das Gender Drill'}
              />
            )}
            <div className="text-xs text-slate-500 mb-2 tabular-nums">
              {card.deck} · {card.level} · Card {safeIdx + 1} of {queue.length} · {flipped ? 'Answer' : 'Click card to reveal'}
            </div>
            <div className="text-2xl md:text-3xl font-semibold text-slate-900">
              {flipped ? (reverse ? card.front : card.back) : (reverse ? card.back : card.front)}
            </div>
            {!flipped && card.hint && (
              <div className="mt-3 text-xs text-blue-700">Hint: {card.hint}</div>
            )}
            {flipped && card.example && (
              <div className="mt-4 text-sm text-slate-600 max-w-lg">{card.example}</div>
            )}
            <div className="mt-5" onClick={(e) => e.stopPropagation()}>
              <AudioButton text={card.front.replace('___ ', '')} rate={speechRate} label="Pronounce" />
            </div>
          </div>

          {flipped ? (
            <div className="grid grid-cols-4 gap-2.5">
              <button
                type="button"
                onClick={() => handleRate('again')}
                className="py-3 px-2 text-xs font-semibold rounded-xl border border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-100 cursor-pointer"
              >
                Again
                <div className="font-normal text-rose-600 mt-0.5">10 min</div>
              </button>
              <button
                type="button"
                onClick={() => handleRate('difficult')}
                className="py-3 px-2 text-xs font-semibold rounded-xl border border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100 cursor-pointer"
              >
                Difficult
                <div className="font-normal text-amber-700 mt-0.5">1 day</div>
              </button>
              <button
                type="button"
                onClick={() => handleRate('good')}
                className="py-3 px-2 text-xs font-semibold rounded-xl border border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100 cursor-pointer"
              >
                Good
                <div className="font-normal text-blue-700 mt-0.5">3+ days</div>
              </button>
              <button
                type="button"
                onClick={() => handleRate('easy')}
                className="py-3 px-2 text-xs font-semibold rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 cursor-pointer"
              >
                Easy
                <div className="font-normal text-emerald-700 mt-0.5">4+ days</div>
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setFlipped(true)}
                className="flex-1 py-3 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-xl cursor-pointer"
              >
                Show Answer
              </button>
              <button
                type="button"
                onClick={() => {
                  setSkipOffset((o) => o + 1);
                  setFlipped(false);
                }}
                className="inline-flex items-center gap-1 px-4 py-3 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl cursor-pointer"
              >
                Skip <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-600">
          No flashcards match your current filter. Try clearing your search or switching level.
        </div>
      )}
    </div>
  );
};
