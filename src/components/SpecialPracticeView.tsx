import React, { useEffect, useMemo, useState } from 'react';
import { RefreshCcw, Shuffle, Timer, Zap } from 'lucide-react';
import { CHEAT_SHEET_QUIZZES_50 } from '../data/cheatSheetQuizzes';
import { CURRICULUM_LESSONS } from '../data/curriculumData';
import { GRAMMAR_TOPICS } from '../data/grammarData';
import { Level, PracticeQuestion } from '../types/academy';
import { AudioButton } from './AudioButton';
import { PracticeRunner } from './PracticeRunner';

type PoolKey =
  | 'all'
  | 'gender'
  | 'articles'
  | 'cases'
  | 'pronouns'
  | 'verbs'
  | 'prepositions'
  | 'adjectives'
  | 'wordorder'
  | 'telc'
  | 'grammar'
  | 'curriculum';

const GAUNTLETS: { id: PoolKey; title: string; subtitle: string; countLabel: string }[] = [
  { id: 'gender', title: 'der / die / das Blitz', subtitle: 'Noun endings, categories & compound rules', countLabel: '100 Qs' },
  { id: 'articles', title: 'Articles Full Table', subtitle: 'Definite, indefinite, negative & possessive', countLabel: '100 Qs' },
  { id: 'cases', title: 'Case Selection Drill', subtitle: 'Nominativ, Akkusativ, Dativ & Genitiv', countLabel: '100 Qs' },
  { id: 'pronouns', title: 'Personal & Reflexive Pronouns', subtitle: 'ich/mich/mir, Sie/Ihnen, reflexive Order', countLabel: '100 Qs' },
  { id: 'verbs', title: 'Dativ & Akkusativ Verbs', subtitle: 'Pure Dativ, Akkusativ & two-object verbs', countLabel: '100 Qs' },
  { id: 'prepositions', title: 'Prepositions & Cases', subtitle: 'Akk, Dat, Two-Way (Wo/Wohin) & Genitiv', countLabel: '100 Qs' },
  { id: 'adjectives', title: 'Adjective Endings Lab', subtitle: 'Weak, mixed & strong declensions', countLabel: '100 Qs' },
  { id: 'wordorder', title: 'Word Order & TELC Connectors', subtitle: 'V2, TeKaMoLo, weil/obwohl/damit', countLabel: '100 Qs' },
];

const THINK_IN_GERMAN: { level: Level; tag: string; situation: string; sample: string }[] = [
  { level: 'A1', tag: 'Bakery', situation: 'You are in a bakery and want two bread rolls and a coffee.', sample: 'Guten Tag! Ich hätte gern zwei Brötchen und einen Kaffee, bitte.' },
  { level: 'A1', tag: 'Clarification', situation: 'Someone speaks too fast. Politely ask them to repeat slowly.', sample: 'Entschuldigung, könnten Sie das bitte noch einmal langsam wiederholen?' },
  { level: 'A1', tag: 'Directions', situation: 'You are lost and need to ask where the main train station is.', sample: 'Entschuldigung, wo ist bitte der Hauptbahnhof? Ist es weit von hier?' },
  { level: 'A1', tag: 'Supermarket', situation: 'Ask a supermarket employee where you can find rice and olive oil.', sample: 'Entschuldigung, wo finde ich hier Reis und Olivenöl?' },
  { level: 'A1', tag: 'Payment', situation: 'At a café, ask if you can pay by card and request the bill.', sample: 'Die Rechnung, bitte. Kann ich mit Karte bezahlen?' },
  { level: 'A1', tag: 'Introduction', situation: 'Introduce yourself to a new neighbor with your name, origin, and job.', sample: 'Hallo, ich heiße Alex. Ich wohne jetzt nebenan. Ich komme aus Indien und arbeite als Ingenieur.' },
  { level: 'A1', tag: 'Time', situation: 'Ask a passerby what time it is and when the next bus leaves.', sample: 'Entschuldigung, wie spät ist es? Wann fährt der nächste Bus ab?' },
  { level: 'A1', tag: 'Pharmacy', situation: 'Tell a pharmacist you have a headache and ask for tablets.', sample: 'Guten Tag, ich habe Kopfschmerzen. Haben Sie Tabletten dagegen?' },
  { level: 'A1', tag: 'Restaurant', situation: 'Ask for a table for two near the window.', sample: 'Guten Abend, haben Sie noch einen Tisch für zwei Personen am Fenster frei?' },
  { level: 'A1', tag: 'Phone', situation: 'Politely ask someone to spell their last name on the phone.', sample: 'Könnten Sie Ihren Nachnamen bitte buchstabieren?' },
  { level: 'A2', tag: 'Cancel Meeting', situation: 'You have a fever and must cancel your meeting with your colleague.', sample: 'Es tut mir leid, aber ich kann heute nicht kommen, weil ich Fieber habe.' },
  { level: 'A2', tag: 'Invitation', situation: 'A friend invites you to the cinema on Friday, and you happily accept.', sample: 'Danke für die Einladung! Am Freitag habe ich Zeit und komme sehr gern mit.' },
  { level: 'A2', tag: 'Doctor', situation: 'Reschedule your dentist appointment to next Thursday afternoon.', sample: 'Ich muss meinen Termin leider verschieben. Passt es Ihnen nächsten Donnerstag am Nachmittag?' },
  { level: 'A2', tag: 'Shopping', situation: 'Return a jacket because it is too small and ask for a larger size.', sample: 'Ich habe diese Jacke gestern gekauft, aber sie ist mir zu klein. Haben Sie sie in Größe L?' },
  { level: 'A2', tag: 'Weekend', situation: 'Tell a coworker what you did last weekend using Perfekt.', sample: 'Am Samstag bin ich mit Freunden gewandert und am Sonntag habe ich für meine Familie gekocht.' },
  { level: 'A2', tag: 'Apartment', situation: 'Call your landlord because the heating in the bedroom is not working.', sample: 'Guten Tag, in meinem Schlafzimmer funktioniert die Heizung nicht. Könnten Sie bitte jemanden schicken?' },
  { level: 'A2', tag: 'Train', situation: 'Ask the conductor whether you have to transfer in Frankfurt.', sample: 'Entschuldigung, muss ich in Frankfurt umsteigen, oder fährt dieser Zug direkt nach Köln?' },
  { level: 'A2', tag: 'Hotel', situation: 'Check in at a hotel and ask what time breakfast is served.', sample: 'Guten Tag, ich habe ein Zimmer auf den Namen Kumar reserviert. Wann gibt es Frühstück?' },
  { level: 'A2', tag: 'Borrowing', situation: 'Ask your neighbor politely if you can borrow a ladder or screwdriver.', sample: 'Entschuldigung, dürfte ich mir kurz einen Schraubenzieher ausleihen?' },
  { level: 'A2', tag: 'Advice', situation: 'Give a friend advice about learning German every day.', sample: 'An deiner Stelle würde ich jeden Tag zwanzig Minuten laut lesen und Vokabeln mit Artikeln lernen.' },
  { level: 'B1', tag: 'Workplace', situation: 'In a meeting, politely disagree and propose an alternative deadline.', sample: 'Ich verstehe deinen Punkt, aber ehrlich gesagt wäre mir nächste Woche lieber, damit wir alles sorgfältig prüfen können.' },
  { level: 'B1', tag: 'Pros & Cons', situation: 'Give a balanced pros/cons statement about living in a big city.', sample: 'Einerseits gibt es in der Großstadt viele Arbeitsplätze, andererseits sind die Mieten sehr hoch.' },
  { level: 'B1', tag: 'Complaint', situation: 'Explain to customer service that your online order arrived damaged.', sample: 'Zu meiner Enttäuschung musste ich feststellen, dass das Gerät defekt ankam. Ich bitte um einen kostenlosen Umtausch.' },
  { level: 'B1', tag: 'Homeoffice', situation: 'Share your opinion about hybrid work models (2–3 days office).', sample: 'Meiner Meinung nach sind hybride Modelle ideal, weil man Pendelzeit spart, aber trotzdem den Kontakt im Team behält.' },
  { level: 'B1', tag: 'Environment', situation: 'Suggest three practical ways to save energy at home.', sample: 'Um Strom zu sparen, schalte ich Geräte ganz aus, lüfte kurz statt dauerhaft und benutze LED-Lampen.' },
  { level: 'B1', tag: 'Interview', situation: 'Explain in a job interview why you want to change positions.', sample: 'Ich möchte mich beruflich weiterentwickeln und neue Verantwortung in einem internationalen Team übernehmen.' },
  { level: 'B1', tag: 'Negotiation', situation: 'Propose splitting tasks fairly with a partner for a presentation.', sample: 'Ich schlage vor, dass ich die Recherche und die Einleitung übernehme, während du die Grafiken vorbereitest.' },
  { level: 'B1', tag: 'Social Media', situation: 'Warn calmly about the downsides of spending too much time online.', sample: 'Obwohl soziale Netzwerke praktisch sind, führen sie häufig dazu, dass man sich ständig mit anderen vergleicht.' },
  { level: 'B1', tag: 'Travel Story', situation: 'Describe an unexpected problem during a trip and how you solved it.', sample: 'Als unser Zug ausfiel, mussten wir schnell ein Mietauto nehmen, damit wir unser Hotel noch rechtzeitig erreichten.' },
  { level: 'B1', tag: 'TELC Teil 2', situation: 'Conclude a short presentation and invite questions from the examiner.', sample: 'Zusammenfassend lässt sich sagen, dass beide Seiten wichtig sind. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?' },
];

export const SpecialPracticeView: React.FC<{
  speechRate: number;
  onAnswer: (q: PracticeQuestion, answer: string, isCorrect: boolean) => void;
}> = ({ speechRate, onAnswer }) => {
  const [poolKey, setPoolKey] = useState<PoolKey>('all');
  const [levelFilter, setLevelFilter] = useState<'All' | Level>('All');
  const [sprintSize, setSprintSize] = useState<number>(25);
  const [seed, setSeed] = useState(0);

  // Timed blitz state
  const [timerMode, setTimerMode] = useState<0 | 60 | 180>(0);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [blitzActive, setBlitzActive] = useState(false);
  const [blitzCorrect, setBlitzCorrect] = useState(0);
  const [blitzAttempted, setBlitzAttempted] = useState(0);

  // Think in German filters
  const [thinkLevel, setThinkLevel] = useState<'All' | Level>('All');
  const [thinkSeed, setThinkSeed] = useState(0);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (!blitzActive || timeLeft <= 0) return;
    const id = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setBlitzActive(false);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [blitzActive, timeLeft]);

  const masterPool = useMemo(() => {
    const pools: Record<PoolKey, PracticeQuestion[]> = {
      all: [
        ...Object.values(CHEAT_SHEET_QUIZZES_50).flat(),
        ...GRAMMAR_TOPICS.flatMap((g) => g.practice),
        ...CURRICULUM_LESSONS.flatMap((l) => l.practice),
      ],
      gender: CHEAT_SHEET_QUIZZES_50.gender,
      articles: CHEAT_SHEET_QUIZZES_50.articles,
      cases: CHEAT_SHEET_QUIZZES_50.cases,
      pronouns: CHEAT_SHEET_QUIZZES_50.pronouns,
      verbs: CHEAT_SHEET_QUIZZES_50.verbs,
      prepositions: CHEAT_SHEET_QUIZZES_50.prepositions,
      adjectives: CHEAT_SHEET_QUIZZES_50.adjectives,
      wordorder: CHEAT_SHEET_QUIZZES_50.wordorder,
      telc: CHEAT_SHEET_QUIZZES_50.telc,
      grammar: GRAMMAR_TOPICS.flatMap((g) => g.practice),
      curriculum: CURRICULUM_LESSONS.flatMap((l) => l.practice),
    };
    return pools[poolKey];
  }, [poolKey]);

  const activeQuestions = useMemo(() => {
    const filtered =
      levelFilter === 'All' ? masterPool : masterPool.filter((q) => q.level === levelFilter);
    const arr = [...filtered];
    for (let i = arr.length - 1; i > 0; i--) {
      const s = Math.sin((i + 1) * (seed + 23.7)) * 10000;
      const j = Math.floor((s - Math.floor(s)) * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.slice(0, Math.min(sprintSize, arr.length));
  }, [masterPool, levelFilter, sprintSize, seed]);

  const visibleThinkPrompts = useMemo(() => {
    const base =
      thinkLevel === 'All'
        ? THINK_IN_GERMAN
        : THINK_IN_GERMAN.filter((p) => p.level === thinkLevel);
    if (thinkSeed === 0) return base;
    const arr = [...base];
    for (let i = arr.length - 1; i > 0; i--) {
      const s = Math.sin((i + 1) * (thinkSeed + 11.9)) * 10000;
      const j = Math.floor((s - Math.floor(s)) * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [thinkLevel, thinkSeed]);

  const totalBankSize =
    Object.values(CHEAT_SHEET_QUIZZES_50).flat().length +
    GRAMMAR_TOPICS.reduce((s, g) => s + g.practice.length, 0) +
    CURRICULUM_LESSONS.reduce((s, l) => s + l.practice.length, 0);

  const launchSprint = (nextPool: PoolKey = poolKey, duration: 0 | 60 | 180 = timerMode) => {
    setPoolKey(nextPool);
    setTimerMode(duration);
    setSeed((s) => s + 1);
    setBlitzCorrect(0);
    setBlitzAttempted(0);
    if (duration > 0) {
      setTimeLeft(duration);
      setBlitzActive(true);
    } else {
      setBlitzActive(false);
      setTimeLeft(0);
    }
  };

  const handleAnswer = (q: PracticeQuestion, ans: string, isCorrect: boolean) => {
    if (blitzActive) {
      setBlitzAttempted((n) => n + 1);
      if (isCorrect) setBlitzCorrect((n) => n + 1);
    }
    onAnswer(q, ans, isCorrect);
  };

  const dailyPrompt = THINK_IN_GERMAN[new Date().getDate() % THINK_IN_GERMAN.length];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Special Practice Studio</h1>
          <p className="mt-1 text-sm text-slate-600 tabular-nums">
            Draw custom sprints, timed blitzes, or focused gauntlets from {totalBankSize.toLocaleString()} curated questions plus {THINK_IN_GERMAN.length} real-world speaking prompts.
          </p>
        </div>
        <button
          type="button"
          onClick={() => launchSprint(poolKey, timerMode)}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
        >
          <RefreshCcw className="w-4 h-4" />
          Generate Fresh Sprint
        </button>
      </div>

      {/* Custom Sprint Builder */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-blue-700" />
            <h2 className="text-base font-semibold text-slate-900">Custom Sprint Builder</h2>
          </div>
          {blitzActive && (
            <div className="flex items-center gap-3 text-sm font-mono font-semibold text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-lg tabular-nums">
              <Timer className="w-4 h-4" />
              <span>{Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}</span>
              <span className="text-slate-600">Score: {blitzCorrect}/{blitzAttempted}</span>
            </div>
          )}
          {!blitzActive && timerMode > 0 && timeLeft === 0 && blitzAttempted > 0 && (
            <div className="text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg tabular-nums">
              Time up! Final Blitz Score: {blitzCorrect} / {blitzAttempted} ({Math.round((blitzCorrect / Math.max(1, blitzAttempted)) * 100)}%)
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Question Pool</label>
            <select
              value={poolKey}
              onChange={(e) => {
                setPoolKey(e.target.value as PoolKey);
                setSeed((s) => s + 1);
              }}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50"
            >
              <option value="all">Everything Mixed ({totalBankSize})</option>
              <option value="gender">der / die / das Gender (100)</option>
              <option value="articles">Articles Full Table (100)</option>
              <option value="cases">Cases Selection (100)</option>
              <option value="pronouns">Personal Pronouns (100)</option>
              <option value="verbs">Dativ & Akkusativ Verbs (100)</option>
              <option value="prepositions">Prepositions (100)</option>
              <option value="adjectives">Adjective Endings (100)</option>
              <option value="wordorder">Word Order (100)</option>
              <option value="telc">TELC Phrases (100)</option>
              <option value="grammar">Grammar Academy All (1,100)</option>
              <option value="curriculum">Learning Path All (700)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">CEFR Level</label>
            <select
              value={levelFilter}
              onChange={(e) => {
                setLevelFilter(e.target.value as 'All' | Level);
                setSeed((s) => s + 1);
              }}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50"
            >
              <option value="All">All Levels (A1–B1)</option>
              <option value="A1">A1 Beginner</option>
              <option value="A2">A2 Elementary</option>
              <option value="B1">B1 Intermediate</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Sprint Size</label>
            <select
              value={sprintSize}
              onChange={(e) => {
                setSprintSize(Number(e.target.value));
                setSeed((s) => s + 1);
              }}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50"
            >
              <option value={10}>10 Questions (Quick)</option>
              <option value={25}>25 Questions (Standard)</option>
              <option value={50}>50 Questions (Deep Drill)</option>
              <option value={100}>100 Questions (Full Marathon)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Timed Blitz Mode</label>
            <div className="flex gap-1.5">
              {([0, 60, 180] as const).map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => launchSprint(poolKey, sec)}
                  className={`flex-1 py-2 text-xs font-medium rounded-lg border cursor-pointer tabular-nums ${
                    timerMode === sec
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {sec === 0 ? 'Untimed' : `${sec}s`}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 8 Quick-Launch Targeted Gauntlets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {GAUNTLETS.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => launchSprint(g.id, 0)}
            className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
              poolKey === g.id
                ? 'bg-blue-700 text-white border-blue-700'
                : 'bg-white text-slate-900 border-slate-200 hover:border-blue-400'
            }`}
          >
            <div className="flex items-center justify-between text-[11px] opacity-80 tabular-nums">
              <span>Targeted Gauntlet</span>
              <span>{g.countLabel}</span>
            </div>
            <div className="text-sm font-semibold mt-1">{g.title}</div>
            <div className="text-xs opacity-80 mt-0.5">{g.subtitle}</div>
          </button>
        ))}
      </div>

      {/* Active Sprint Runner */}
      <PracticeRunner
        key={`${poolKey}-${levelFilter}-${sprintSize}-${seed}`}
        title={`Active Drill: ${poolKey === 'all' ? 'Everything Mixed' : poolKey.toUpperCase()} · ${levelFilter} (${activeQuestions.length} Questions)`}
        questions={activeQuestions}
        speechRate={speechRate}
        defaultPageSize={10}
        onAnswer={handleAnswer}
      />

      {/* Daily Speaking / Think in German Spotlight */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <div className="text-xs text-blue-700 font-medium">Today’s Speaking Challenge · {dailyPrompt.level} · {dailyPrompt.tag}</div>
        <h2 className="text-lg font-semibold text-slate-900">{dailyPrompt.situation}</h2>
        <div className="flex items-center justify-between gap-3 p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
          <span className="text-sm text-slate-900 font-medium">{dailyPrompt.sample}</span>
          <AudioButton text={dailyPrompt.sample} rate={speechRate} label="Listen" />
        </div>
      </div>

      {/* Expanded Think in German Library */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Think in German Scenarios ({visibleThinkPrompts.length})</h2>
            <p className="text-xs text-slate-500">Say the German sentence aloud first, then reveal the model phrasing.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(['All', 'A1', 'A2', 'B1'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  setThinkLevel(lvl);
                  setRevealed({});
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
                  thinkLevel === lvl
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                }`}
              >
                {lvl}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setThinkSeed((s) => s + 1);
                setRevealed({});
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Shuffle
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleThinkPrompts.map((item, idx) => (
            <div key={`${item.level}-${item.tag}-${idx}`} className="p-4 border border-slate-200 rounded-xl space-y-2.5">
              <div className="text-xs text-slate-500">{item.level} · {item.tag}</div>
              <p className="text-sm font-medium text-slate-900">{item.situation}</p>
              {revealed[idx] ? (
                <div className="flex items-start justify-between gap-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-950">
                  <span>{item.sample}</span>
                  <AudioButton text={item.sample} rate={speechRate} />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setRevealed((r) => ({ ...r, [idx]: true }))}
                  className="text-xs font-medium text-blue-700 hover:text-blue-800 cursor-pointer"
                >
                  Say it aloud first, then reveal sample →
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
