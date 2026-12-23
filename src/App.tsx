import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Award,
  BarChart3,
  BookMarked,
  BookOpen,
  Calendar,
  FileText,
  GraduationCap,
  Headphones,
  LayoutDashboard,
  Layers,
  Menu,
  MessageCircle,
  MessageSquare,
  Mic,
  PenTool,
  Puzzle,
  Settings,
  Sparkles,
  X,
} from 'lucide-react';
import {
  MockExamAttempt,
  NavSection,
  PracticeQuestion,
  UserProgressState,
} from './types/academy';
import {
  appendExamHistory,
  createInitialState,
  loadProgress,
  recordActivity,
  recordExerciseResult,
  reviewFlashcard,
  saveProgress,
  SrsRating,
} from './utils/storage';
import { setAudioPreferences } from './utils/speech';
import { STUDY_PLAN_112 } from './data/plannerData';
import { DashboardView } from './components/DashboardView';
import { CheatSheetsView } from './components/CheatSheetsView';
import { CurriculumView } from './components/CurriculumView';
import { GrammarView } from './components/GrammarView';
import { VocabularyView } from './components/VocabularyView';
import { SentenceBuilderView } from './components/SentenceBuilderView';
import {
  DialoguesView,
  ListeningView,
  ReadingView,
  SpeakingView,
  WritingView,
} from './components/SkillsViews';
import { FlashcardsView } from './components/FlashcardsView';
import { SpecialPracticeView } from './components/SpecialPracticeView';
import { TelcExamView } from './components/TelcExamView';
import {
  AnalyticsView,
  MistakesView,
  PlannerView,
} from './components/MistakesPlannerAnalytics';
import { SettingsView, TutorView } from './components/TutorAndSettings';

interface NavGroup {
  label: string;
  items: { id: NavSection; label: string; icon: React.ComponentType<{ className?: string }> }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Academy',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'cheatsheets', label: 'Cheat Sheets', icon: FileText },
      { id: 'curriculum', label: 'Learning Path', icon: GraduationCap },
      { id: 'grammar', label: 'Grammar Academy', icon: BookOpen },
      { id: 'vocabulary', label: 'Vocabulary', icon: BookMarked },
      { id: 'sentences', label: 'Sentence Builder', icon: Puzzle },
    ],
  },
  {
    label: 'Four Skills & Practice',
    items: [
      { id: 'reading', label: 'Reading', icon: BookOpen },
      { id: 'listening', label: 'Listening', icon: Headphones },
      { id: 'writing', label: 'Writing', icon: PenTool },
      { id: 'speaking', label: 'Speaking', icon: Mic },
      { id: 'dialogues', label: 'Dialogues', icon: MessageCircle },
      { id: 'flashcards', label: 'Flashcards', icon: Layers },
      { id: 'special', label: 'Special Practice', icon: Sparkles },
    ],
  },
  {
    label: 'Exams & Progress',
    items: [
      { id: 'telc', label: 'TELC Exam Centre', icon: Award },
      { id: 'mistakes', label: 'My Mistakes', icon: AlertCircle },
      { id: 'planner', label: '112-Day Planner', icon: Calendar },
      { id: 'analytics', label: 'Analytics', icon: BarChart3 },
      { id: 'tutor', label: 'AI German Tutor', icon: MessageSquare },
      { id: 'settings', label: 'Settings & Backup', icon: Settings },
    ],
  },
];

export default function App() {
  const [active, setActive] = useState<NavSection>('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [progress, setProgress] = useState<UserProgressState>(() => loadProgress());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    setAudioPreferences({
      engine: progress.audioEngine || 'studio',
      studioVoice: progress.studioVoice || 'Kore',
      browserVoiceName: progress.browserVoiceName || '',
    });
  }, [progress.audioEngine, progress.studioVoice, progress.browserVoiceName]);

  const navigate = (section: NavSection) => {
    setActive(section);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleAnswer = (q: PracticeQuestion, userAnswer: string, isCorrect: boolean) => {
    setProgress((prev) =>
      recordExerciseResult(prev, {
        id: q.id,
        question: q.question,
        userAnswer,
        correctAnswer: q.answer,
        explanation: q.explanation,
        level: q.level,
        topic: q.topic,
        category: q.category,
        isCorrect,
      })
    );
  };

  const handleCompleteLesson = (id: string) => {
    setProgress((prev) =>
      prev.completedLessons.includes(id)
        ? prev
        : recordActivity({ ...prev, completedLessons: [...prev.completedLessons, id] }, { minutes: 10 })
    );
  };

  const handleCompleteGrammar = (id: string) => {
    setProgress((prev) =>
      prev.completedGrammar.includes(id)
        ? prev
        : recordActivity({ ...prev, completedGrammar: [...prev.completedGrammar, id] }, { minutes: 10 })
    );
  };

  const handleToggleVocab = (id: string) => {
    setProgress((prev) => {
      const exists = prev.learnedVocabIds.includes(id);
      return {
        ...prev,
        learnedVocabIds: exists
          ? prev.learnedVocabIds.filter((x) => x !== id)
          : [...prev.learnedVocabIds, id],
      };
    });
  };

  const handleRateCard = (cardId: string, rating: SrsRating) => {
    setProgress((prev) => {
      const updated = reviewFlashcard(prev.flashcards[cardId], cardId, rating);
      return recordActivity(
        { ...prev, flashcards: { ...prev.flashcards, [cardId]: updated } },
        { exercises: 1, correct: rating === 'again' ? 0 : 1, minutes: 0 }
      );
    });
  };

  const handleFinishExam = (attempt: MockExamAttempt) => {
    setProgress((prev) => appendExamHistory(prev, attempt));
  };

  const handleTogglePlannerTask = (taskId: string, day: number) => {
    setProgress((prev) => {
      const nextChecked = { ...prev.checkedPlannerTasks, [taskId]: !prev.checkedPlannerTasks[taskId] };
      const dayObj = STUDY_PLAN_112.find((d) => d.day === day);
      const allDone = dayObj ? dayObj.tasks.every((t) => nextChecked[t.id]) : false;
      const nextDays = allDone
        ? Array.from(new Set([...prev.completedPlannerDays, day]))
        : prev.completedPlannerDays.filter((d) => d !== day);
      return { ...prev, checkedPlannerTasks: nextChecked, completedPlannerDays: nextDays };
    });
  };

  const openMistakesCount = progress.mistakes.filter((m) => !m.resolved).length;

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="px-5 py-5 border-b border-slate-200 flex items-center justify-between">
        <div>
          <div className="text-lg font-bold tracking-tight text-slate-900">Sprachakademie</div>
          <div className="text-xs text-slate-500">German A1 · A2 · B1 · TELC</div>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
          aria-label="Close navigation menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <div className="px-3 mb-1.5 text-xs font-semibold text-slate-400">{group.label}</div>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = active === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(item.id)}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-blue-50 text-blue-800'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-blue-700' : 'text-slate-400'}`} />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.id === 'mistakes' && openMistakesCount > 0 && (
                      <span className="text-xs font-semibold text-rose-700 tabular-nums">{openMistakesCount}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-200 text-xs text-slate-500 flex items-center justify-between">
        <span>Active: <strong className="text-slate-800">{progress.currentLevel}</strong></span>
        <span className="tabular-nums">{progress.completedLessons.length} lessons done</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-slate-900 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white border-r border-slate-200 z-20">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-900/40" onClick={() => setMobileOpen(false)} />
          <aside className="relative w-72 max-w-[85vw] bg-white h-full shadow-xl z-50">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Compact mobile top bar */}
        <header className="lg:hidden sticky top-0 z-20 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900"
          >
            <Menu className="w-5 h-5" />
            Sprachakademie
          </button>
          <span className="text-xs font-medium text-slate-500">{progress.currentLevel}</span>
        </header>

        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-8">
          {active === 'dashboard' && (
            <DashboardView
              progress={progress}
              onNavigate={navigate}
              onLevelChange={(lvl) => setProgress((p) => ({ ...p, currentLevel: lvl }))}
            />
          )}
          {active === 'cheatsheets' && (
            <CheatSheetsView speechRate={progress.speechRate} onAnswer={handleAnswer} />
          )}
          {active === 'curriculum' && (
            <CurriculumView
              completedLessons={progress.completedLessons}
              speechRate={progress.speechRate}
              onCompleteLesson={handleCompleteLesson}
              onAnswer={handleAnswer}
            />
          )}
          {active === 'grammar' && (
            <GrammarView
              completedGrammar={progress.completedGrammar}
              speechRate={progress.speechRate}
              onCompleteGrammar={handleCompleteGrammar}
              onAnswer={handleAnswer}
            />
          )}
          {active === 'vocabulary' && (
            <VocabularyView
              learnedVocabIds={progress.learnedVocabIds}
              speechRate={progress.speechRate}
              onToggleLearned={handleToggleVocab}
              onAnswer={handleAnswer}
            />
          )}
          {active === 'sentences' && (
            <SentenceBuilderView speechRate={progress.speechRate} onAnswer={handleAnswer} />
          )}
          {active === 'reading' && (
            <ReadingView
              speechRate={progress.speechRate}
              onAnswer={handleAnswer}
              completedIds={progress.completedReadings}
              onMarkDone={(id) =>
                setProgress((p) =>
                  p.completedReadings.includes(id)
                    ? p
                    : { ...p, completedReadings: [...p.completedReadings, id] }
                )
              }
            />
          )}
          {active === 'listening' && (
            <ListeningView
              speechRate={progress.speechRate}
              onAnswer={handleAnswer}
              completedIds={progress.completedListenings}
              onMarkDone={(id) =>
                setProgress((p) =>
                  p.completedListenings.includes(id)
                    ? p
                    : { ...p, completedListenings: [...p.completedListenings, id] }
                )
              }
            />
          )}
          {active === 'writing' && (
            <WritingView
              speechRate={progress.speechRate}
              savedWritings={progress.savedWritings}
              onSaveText={(id, text) =>
                setProgress((p) => ({ ...p, savedWritings: { ...p.savedWritings, [id]: text } }))
              }
              onMarkDone={(id) =>
                setProgress((p) =>
                  p.completedWritings.includes(id)
                    ? p
                    : recordActivity({ ...p, completedWritings: [...p.completedWritings, id] }, { minutes: 10 })
                )
              }
            />
          )}
          {active === 'speaking' && (
            <SpeakingView
              speechRate={progress.speechRate}
              onMarkDone={(id) =>
                setProgress((p) =>
                  p.completedSpeakings.includes(id)
                    ? p
                    : recordActivity({ ...p, completedSpeakings: [...p.completedSpeakings, id] }, { minutes: 5 })
                )
              }
            />
          )}
          {active === 'dialogues' && (
            <DialoguesView speechRate={progress.speechRate} onAnswer={handleAnswer} />
          )}
          {active === 'flashcards' && (
            <FlashcardsView
              cardProgress={progress.flashcards}
              speechRate={progress.speechRate}
              onRate={handleRateCard}
            />
          )}
          {active === 'special' && (
            <SpecialPracticeView speechRate={progress.speechRate} onAnswer={handleAnswer} />
          )}
          {active === 'telc' && (
            <TelcExamView
              speechRate={progress.speechRate}
              seenExamIds={progress.seenExamIds}
              examHistory={progress.examHistory}
              onFinishExam={handleFinishExam}
              onRecordMistake={handleAnswer}
            />
          )}
          {active === 'mistakes' && (
            <MistakesView
              mistakes={progress.mistakes}
              onClearResolved={() =>
                setProgress((p) => ({ ...p, mistakes: p.mistakes.filter((m) => !m.resolved) }))
              }
              onRetryAnswer={handleAnswer}
            />
          )}
          {active === 'planner' && (
            <PlannerView
              progress={progress}
              onToggleTask={handleTogglePlannerTask}
              onNavigate={navigate}
              onChangeTarget={(min) => setProgress((p) => ({ ...p, dailyTargetMinutes: min }))}
            />
          )}
          {active === 'analytics' && <AnalyticsView progress={progress} />}
          {active === 'tutor' && <TutorView progress={progress} />}
          {active === 'settings' && (
            <SettingsView
              progress={progress}
              onImport={(data) => setProgress({ ...createInitialState(), ...data })}
              onReset={() => setProgress(createInitialState())}
              onChangeSpeechRate={(rate) => setProgress((p) => ({ ...p, speechRate: rate }))}
              onChangeAudioPrefs={(prefs) => setProgress((p) => ({ ...p, ...prefs }))}
            />
          )}
        </main>
      </div>
    </div>
  );
}
