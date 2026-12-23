export type Level = 'A1' | 'A2' | 'B1';
export type TelcExamLevel = 'A1' | 'A2' | 'B1' | 'A2-B1';

export type NavSection =
  | 'dashboard'
  | 'cheatsheets'
  | 'curriculum'
  | 'grammar'
  | 'vocabulary'
  | 'sentences'
  | 'reading'
  | 'listening'
  | 'writing'
  | 'speaking'
  | 'dialogues'
  | 'flashcards'
  | 'special'
  | 'telc'
  | 'mistakes'
  | 'planner'
  | 'analytics'
  | 'tutor'
  | 'settings';

export type WordCategory = 'noun' | 'verb' | 'adjective' | 'adverb' | 'preposition' | 'connector' | 'phrase';

export interface VocabItem {
  id: string;
  german: string;
  english: string;
  level: Level;
  topic: string;
  category: WordCategory;
  article?: 'der' | 'die' | 'das' | 'die (Pl.)';
  plural?: string;
  verbForms?: string;
  separable?: 'separable' | 'inseparable' | 'none';
  reflexive?: boolean;
  preposition?: string;
  ipa?: string;
  exampleDe: string;
  exampleEn: string;
  collocations?: string[];
  synonyms?: string[];
}

export interface PracticeQuestion {
  id: string;
  level: Level;
  topic: string;
  category: 'grammar' | 'vocabulary' | 'articles' | 'conjugation' | 'word_order' | 'reading' | 'listening' | 'cases' | 'prepositions' | 'adjectives';
  grammarRef?: string;
  type: 'multiple_choice' | 'fill_blank';
  question: string;
  options?: string[];
  answer: string;
  alternatives?: string[];
  translation: string;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface GrammarTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface GrammarExample {
  type: 'positive' | 'negative' | 'question' | 'wrong_vs_right';
  de: string;
  en: string;
  breakdown: string;
}

export interface GrammarTopic {
  id: string;
  level: Level;
  number: number;
  title: string;
  germanTerm: string;
  summary: string;
  whenToUse: string;
  formationRules: string[];
  tables: GrammarTable[];
  examples: GrammarExample[];
  commonMistakes: { wrong: string; right: string; why: string }[];
  exceptions?: string[];
  practice: PracticeQuestion[];
}

export interface Lesson {
  id: string;
  level: Level;
  moduleNumber: number;
  title: string;
  germanTitle: string;
  durationMin: number;
  objectives: string[];
  introduction: string;
  teachingPoints: { heading: string; explanation: string; table?: GrammarTable; examples: { de: string; en: string }[] }[];
  vocabIds: string[];
  grammarRef?: string;
  sentencePattern: { pattern: string; exampleDe: string; exampleEn: string; parts: string[] };
  realLifeTip: string;
  practice: PracticeQuestion[];
}

export interface SentenceExercise {
  id: string;
  level: Level;
  topic: string;
  rule: string;
  exampleDe: string;
  exampleEn: string;
  breakdown: string[];
  wrongDe: string;
  correctedDe: string;
  errorNote: string;
  scrambled: string[];
  target: string;
  englishPrompt: string;
}

export interface ReadingPassage {
  id: string;
  level: Level;
  title: string;
  format: string;
  germanText: string;
  englishTranslation: string;
  vocabNotes: { word: string; meaning: string }[];
  grammarHighlights: string[];
  questions: {
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
}

export interface ListeningActivity {
  id: string;
  level: Level;
  title: string;
  situation: string;
  speakers: string;
  scriptLines: { speaker: string; de: string; en: string }[];
  vocabNotes: { word: string; meaning: string }[];
  questions: {
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
}

export interface WritingTask {
  id: string;
  level: Level;
  title: string;
  register: 'informell' | 'formell';
  germanPrompt: string;
  englishInstructions: string;
  contentPoints: string[];
  minWords: number;
  structure: string[];
  usefulPhrases: string[];
  sentenceStarters: string[];
  modelAnswer: string;
  modelTranslation: string;
  commonMistakes: string[];
}

export interface SpeakingTask {
  id: string;
  level: Level;
  part: string;
  title: string;
  prompt: string;
  englishGuidance: string;
  usefulPhrases: string[];
  sampleAnswer: string;
  sampleTranslation: string;
  followUpQuestions: { q: string; sampleA: string }[];
  pronunciationTip: string;
}

export interface DialogueItem {
  id: string;
  level: Level;
  title: string;
  situation: string;
  lines: { speaker: 'A' | 'B'; name: string; de: string; en: string; alt?: string }[];
  vocabNotes: { word: string; meaning: string }[];
  grammarNote: string;
  missingWordQuiz: { lineIndex: number; maskedDe: string; answer: string; options: string[]; explanation: string };
}

export interface FlashcardItem {
  id: string;
  deck: string;
  level: Level;
  front: string;
  back: string;
  hint?: string;
  example?: string;
}

export interface FlashcardProgress {
  cardId: string;
  interval: number; // days
  ease: number;
  reps: number;
  lapses: number;
  nextReview: number; // epoch ms
  lastReviewed: number;
}

export interface MistakeRecord {
  id: string;
  question: string;
  userAnswer: string;
  correctAnswer: string;
  explanation: string;
  level: Level;
  topic: string;
  category: string;
  date: string;
  attempts: number;
  resolved?: boolean;
}

export interface MockExamAttempt {
  id: string;
  level: TelcExamLevel;
  title: string;
  source: 'local' | 'ai';
  date: string;
  readingScore: number;
  readingTotal: number;
  listeningScore: number;
  listeningTotal: number;
  grammarScore: number;
  grammarTotal: number;
  overallPercent: number;
  passed: boolean;
  usedSeedKeys?: string[];
}

export interface GeneratedTelcExam {
  id: string;
  level: TelcExamLevel;
  title: string;
  source: 'local' | 'ai';
  createdAt: string;
  usedSeedKeys?: string[];
  reading: {
    partTitle: string;
    germanText: string;
    englishTranslation: string;
    questions: {
      question: string;
      options: string[];
      correctIndex: number;
      explanation: string;
    }[];
  }[];
  listening: {
    title: string;
    situation: string;
    speakers: string;
    scriptGerman: string;
    scriptEnglish: string;
    questions: {
      question: string;
      options: string[];
      correctIndex: number;
      explanation: string;
    }[];
  }[];
  grammar: {
    topic: string;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
  writing: {
    germanPrompt: string;
    englishInstructions: string;
    register: string;
    contentPoints: string[];
    minWords: number;
    modelAnswer: string;
  };
  speaking: {
    part: string;
    germanPrompt: string;
    englishInstructions: string;
    usefulPhrases: string[];
    sampleAnswer: string;
  }[];
}

export interface DailyActivity {
  date: string; // YYYY-MM-DD
  exercises: number;
  correct: number;
  minutes: number;
}

export interface UserProgressState {
  currentLevel: Level;
  dailyTargetMinutes: number;
  speechRate: number;
  audioEngine?: 'studio' | 'browser';
  studioVoice?: string;
  browserVoiceName?: string;
  completedLessons: string[];
  completedGrammar: string[];
  learnedVocabIds: string[];
  completedReadings: string[];
  completedListenings: string[];
  completedWritings: string[];
  completedSpeakings: string[];
  completedDialogues: string[];
  completedPlannerDays: number[];
  checkedPlannerTasks: Record<string, boolean>;
  exerciseStats: Record<string, { attempts: number; correct: number; lastSeen: number }>;
  flashcards: Record<string, FlashcardProgress>;
  mistakes: MistakeRecord[];
  examHistory: MockExamAttempt[];
  seenExamIds: string[];
  dailyActivity: Record<string, DailyActivity>;
  savedWritings: Record<string, string>;
}
