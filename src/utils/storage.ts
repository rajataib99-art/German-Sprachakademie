import {
  FlashcardProgress,
  Level,
  MistakeRecord,
  MockExamAttempt,
  UserProgressState,
} from '../types/academy';

const STORAGE_KEY = 'sprachakademie_progress_v1';

export function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function createInitialState(): UserProgressState {
  return {
    currentLevel: 'A1',
    dailyTargetMinutes: 45,
    speechRate: 0.95,
    audioEngine: 'studio',
    studioVoice: 'Kore',
    browserVoiceName: '',
    completedLessons: [],
    completedGrammar: [],
    learnedVocabIds: [],
    completedReadings: [],
    completedListenings: [],
    completedWritings: [],
    completedSpeakings: [],
    completedDialogues: [],
    completedPlannerDays: [],
    checkedPlannerTasks: {},
    exerciseStats: {},
    flashcards: {},
    mistakes: [],
    examHistory: [],
    seenExamIds: [],
    dailyActivity: {},
    savedWritings: {},
  };
}

export function loadProgress(): UserProgressState {
  const base = createInitialState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return base;
    return {
      ...base,
      ...parsed,
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : base.completedLessons,
      completedGrammar: Array.isArray(parsed.completedGrammar) ? parsed.completedGrammar : base.completedGrammar,
      learnedVocabIds: Array.isArray(parsed.learnedVocabIds) ? parsed.learnedVocabIds : base.learnedVocabIds,
      completedReadings: Array.isArray(parsed.completedReadings) ? parsed.completedReadings : base.completedReadings,
      completedListenings: Array.isArray(parsed.completedListenings) ? parsed.completedListenings : base.completedListenings,
      completedWritings: Array.isArray(parsed.completedWritings) ? parsed.completedWritings : base.completedWritings,
      completedSpeakings: Array.isArray(parsed.completedSpeakings) ? parsed.completedSpeakings : base.completedSpeakings,
      completedDialogues: Array.isArray(parsed.completedDialogues) ? parsed.completedDialogues : base.completedDialogues,
      completedPlannerDays: Array.isArray(parsed.completedPlannerDays) ? parsed.completedPlannerDays : base.completedPlannerDays,
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : base.mistakes,
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : base.examHistory,
      seenExamIds: Array.isArray(parsed.seenExamIds) ? parsed.seenExamIds : base.seenExamIds,
      checkedPlannerTasks: parsed.checkedPlannerTasks && typeof parsed.checkedPlannerTasks === 'object' ? parsed.checkedPlannerTasks : base.checkedPlannerTasks,
      exerciseStats: parsed.exerciseStats && typeof parsed.exerciseStats === 'object' ? parsed.exerciseStats : base.exerciseStats,
      flashcards: parsed.flashcards && typeof parsed.flashcards === 'object' ? parsed.flashcards : base.flashcards,
      dailyActivity: parsed.dailyActivity && typeof parsed.dailyActivity === 'object' ? parsed.dailyActivity : base.dailyActivity,
      savedWritings: parsed.savedWritings && typeof parsed.savedWritings === 'object' ? parsed.savedWritings : base.savedWritings,
    };
  } catch {
    return base;
  }
}

export function saveProgress(state: UserProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function recordActivity(
  state: UserProgressState,
  delta: { exercises?: number; correct?: number; minutes?: number }
): UserProgressState {
  const key = todayKey();
  const prev = state.dailyActivity[key] || { date: key, exercises: 0, correct: 0, minutes: 0 };
  return {
    ...state,
    dailyActivity: {
      ...state.dailyActivity,
      [key]: {
        date: key,
        exercises: prev.exercises + (delta.exercises || 0),
        correct: prev.correct + (delta.correct || 0),
        minutes: prev.minutes + (delta.minutes || 0),
      },
    },
  };
}

export function recordExerciseResult(
  state: UserProgressState,
  params: {
    id: string;
    question: string;
    userAnswer: string;
    correctAnswer: string;
    explanation: string;
    level: Level;
    topic: string;
    category: string;
    isCorrect: boolean;
  }
): UserProgressState {
  const prevStat = state.exerciseStats[params.id] || { attempts: 0, correct: 0, lastSeen: 0 };
  const nextStats = {
    ...state.exerciseStats,
    [params.id]: {
      attempts: prevStat.attempts + 1,
      correct: prevStat.correct + (params.isCorrect ? 1 : 0),
      lastSeen: Date.now(),
    },
  };

  let nextMistakes: MistakeRecord[] = [...state.mistakes];
  if (!params.isCorrect) {
    const idx = nextMistakes.findIndex((m) => m.id === params.id);
    if (idx >= 0) {
      nextMistakes[idx] = {
        ...nextMistakes[idx],
        userAnswer: params.userAnswer,
        date: new Date().toISOString(),
        attempts: nextMistakes[idx].attempts + 1,
        resolved: false,
      };
    } else {
      nextMistakes.unshift({
        id: params.id,
        question: params.question,
        userAnswer: params.userAnswer,
        correctAnswer: params.correctAnswer,
        explanation: params.explanation,
        level: params.level,
        topic: params.topic,
        category: params.category,
        date: new Date().toISOString(),
        attempts: 1,
        resolved: false,
      });
    }
  } else {
    const idx = nextMistakes.findIndex((m) => m.id === params.id);
    if (idx >= 0) {
      nextMistakes[idx] = { ...nextMistakes[idx], resolved: true };
    }
  }

  return recordActivity(
    {
      ...state,
      exerciseStats: nextStats,
      mistakes: nextMistakes.slice(0, 300),
    },
    { exercises: 1, correct: params.isCorrect ? 1 : 0, minutes: 1 }
  );
}

export type SrsRating = 'again' | 'difficult' | 'good' | 'easy';

export function reviewFlashcard(
  prev: FlashcardProgress | undefined,
  cardId: string,
  rating: SrsRating
): FlashcardProgress {
  const now = Date.now();
  const DAY = 86_400_000;
  let interval = prev?.interval ?? 0;
  let ease = prev?.ease ?? 2.5;
  let reps = prev?.reps ?? 0;
  let lapses = prev?.lapses ?? 0;

  if (rating === 'again') {
    interval = 0;
    reps = 0;
    lapses += 1;
    ease = Math.max(1.3, ease - 0.2);
    return { cardId, interval, ease, reps, lapses, lastReviewed: now, nextReview: now + 10 * 60_000 };
  }

  if (rating === 'difficult') {
    interval = interval === 0 ? 1 : Math.max(1, Math.round(interval * 1.2));
    ease = Math.max(1.3, ease - 0.12);
    reps += 1;
  } else if (rating === 'good') {
    interval = reps === 0 ? 1 : reps === 1 ? 3 : Math.round(interval * ease);
    reps += 1;
  } else {
    interval = reps === 0 ? 4 : Math.round(Math.max(4, interval * ease * 1.3));
    ease = Math.min(3.2, ease + 0.15);
    reps += 1;
  }

  return {
    cardId,
    interval,
    ease,
    reps,
    lapses,
    lastReviewed: now,
    nextReview: now + interval * DAY,
  };
}

export function calculateStreak(dailyActivity: Record<string, { exercises: number; minutes: number }>): number {
  let streak = 0;
  const cursor = new Date();
  for (let i = 0; i < 365; i++) {
    const key = cursor.toISOString().slice(0, 10);
    const day = dailyActivity[key];
    if (day && (day.exercises > 0 || day.minutes > 0)) {
      streak += 1;
    } else if (i > 0) {
      break;
    }
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function exportProgressJson(state: UserProgressState): void {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `sprachakademie-backup-${todayKey()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function appendExamHistory(state: UserProgressState, attempt: MockExamAttempt): UserProgressState {
  const seen = Array.from(new Set([...state.seenExamIds, ...(attempt.usedSeedKeys || [])]));
  return recordActivity(
    {
      ...state,
      examHistory: [attempt, ...state.examHistory].slice(0, 50),
      seenExamIds: seen.slice(-500),
    },
    { minutes: 20 }
  );
}
