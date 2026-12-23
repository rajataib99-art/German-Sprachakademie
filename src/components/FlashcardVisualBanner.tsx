import React from 'react';
import { FlashcardItem } from '../types/academy';
import { getFlashcardVisual } from '../utils/flashcardVisuals';

interface FlashcardVisualBannerProps {
  card: FlashcardItem;
  flipped: boolean;
  /** Hides article gender color cues on the front of Gender Drill cards so answers aren't spoiled */
  hideGenderCue?: boolean;
}

const GENDER_BADGE: Record<'der' | 'die' | 'das', { label: string; cls: string }> = {
  der: { label: 'der (Masc.)', cls: 'bg-blue-700 text-white' },
  die: { label: 'die (Fem.)', cls: 'bg-rose-700 text-white' },
  das: { label: 'das (Neut.)', cls: 'bg-emerald-700 text-white' },
};

export const FlashcardVisualBanner: React.FC<FlashcardVisualBannerProps> = ({
  card,
  flipped,
  hideGenderCue = false,
}) => {
  const visual = getFlashcardVisual(card);
  const showGender = Boolean(visual.articleGender) && (!hideGenderCue || flipped);

  return (
    <div className="relative w-full h-36 sm:h-44 rounded-xl overflow-hidden border border-slate-200/80 mb-5 bg-slate-100">
      <img
        src={visual.imageUrl}
        alt={`${visual.themeLabel} illustration for ${card.front}`}
        className="w-full h-full object-cover object-center"
        loading="eager"
      />
      <div className={`absolute inset-0 bg-gradient-to-t ${visual.frameTint}`} />

      {/* Top metadata badges */}
      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold shadow-sm backdrop-blur-sm ${visual.badgeColor}`}>
          {visual.posLabel} · {visual.themeLabel}
        </span>

        {showGender && visual.articleGender && (
          <span
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold shadow-sm ${GENDER_BADGE[visual.articleGender].cls}`}
          >
            {GENDER_BADGE[visual.articleGender].label}
          </span>
        )}
      </div>

      {/* Central descriptive object/verb/noun emblem */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/92 backdrop-blur-md border border-white shadow-lg flex items-center justify-center text-3xl sm:text-4xl"
          aria-hidden="true"
        >
          {visual.glyph}
        </div>
      </div>

      {/* Subtle bottom caption */}
      <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[11px] text-white font-medium drop-shadow-sm">
        <span className="truncate">{card.deck}</span>
        <span>{card.level}</span>
      </div>
    </div>
  );
};
