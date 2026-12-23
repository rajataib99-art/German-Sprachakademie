import React, { useEffect, useMemo, useState } from 'react';
import {
  Apple,
  Armchair,
  CakeSlice,
  CheckCircle2,
  Clock,
  ExternalLink,
  Flag,
  Flower2,
  GlassWater,
  Laptop,
  Loader2,
  Milk,
  Newspaper,
  Pause,
  Pencil,
  Play,
  RefreshCcw,
  RotateCw,
  Smartphone,
  Sparkles,
  Stamp,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  ExactA1Exam,
  SpeakingActionCard,
} from '../data/telcOfficialExams';
import { MockExamAttempt, PracticeQuestion } from '../types/academy';
import { speakGerman, stopSpeaking } from '../utils/speech';

type ExactSectionId =
  | 'sprachbausteine'
  | 'hoeren'
  | 'hoerenAntworten'
  | 'lesen'
  | 'schreiben'
  | 'sprechen'
  | 'antwortbogen'
  | 'results';

interface TelcExactA1RunnerProps {
  exam: ExactA1Exam;
  speechRate: number;
  timedMode: boolean;
  onExit: () => void;
  onNewVariant: () => void;
  onFinishExam: (attempt: MockExamAttempt) => void;
  onRecordMistake: (q: PracticeQuestion, userAnswer: string, isCorrect: boolean) => void;
}

const CARD_ICONS: Record<SpeakingActionCard['iconName'], React.ComponentType<{ className?: string }>> = {
  cake: CakeSlice,
  flower: Flower2,
  laptop: Laptop,
  banana: Apple,
  glass: GlassWater,
  apple: Apple,
  chair: Armchair,
  pencil: Pencil,
  stamp: Stamp,
  milk: Milk,
  newspaper: Newspaper,
  smartphone: Smartphone,
};

function normalizeGermanInput(val: string): string {
  return val
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/\.$/, '');
}

function isFormFieldCorrect(input: string, accepted: string[] = []): boolean {
  const norm = normalizeGermanInput(input);
  if (!norm) return false;
  return accepted.some((ans) => normalizeGermanInput(ans) === norm);
}

export const TelcExactA1Runner: React.FC<TelcExactA1RunnerProps> = ({
  exam,
  speechRate,
  timedMode,
  onExit,
  onNewVariant,
  onFinishExam,
  onRecordMistake,
}) => {
  const [section, setSection] = useState<ExactSectionId>('sprachbausteine');
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [playCounts, setPlayCounts] = useState<Record<number, number>>({});
  const [playingNum, setPlayingNum] = useState<number | null>(null);
  const [freeReplay, setFreeReplay] = useState(false);

  const [writingText, setWritingText] = useState('');
  const [writingSelfScore, setWritingSelfScore] = useState<{ p1: number; p2: number; p3: number; kg: number }>({
    p1: 2, p2: 2, p3: 2, kg: 1.5,
  });
  const [showModelEmail, setShowModelEmail] = useState(false);
  const [aiGrading, setAiGrading] = useState(false);
  const [aiGrade, setAiGrade] = useState<{
    scoreOutOf100?: number;
    summary?: string;
    improvedVersion?: string;
    nextTip?: string;
  } | null>(null);
  const [aiGradeError, setAiGradeError] = useState<string | null>(null);

  const [flippedB, setFlippedB] = useState<Record<string, boolean>>({});
  const [flippedC, setFlippedC] = useState<Record<string, boolean>>({});
  const [speakingSelfScore, setSpeakingSelfScore] = useState<{ a: number; b: number; c: number }>({
    a: 5, b: 6, c: 6,
  });

  const [showTranscripts, setShowTranscripts] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [timerPaused, setTimerPaused] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(70 * 60); // 10+15+30+15 written exam block

  useEffect(() => {
    if (!timedMode || submitted || timerPaused || secondsLeft <= 0) return;
    const t = window.setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(t);
  }, [timedMode, submitted, timerPaused, secondsLeft]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const setAns = (num: number, val: string) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [num]: val }));
  };

  const toggleFlag = (num: number) => {
    setFlagged((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const playClip = (num: number, text: string, maxPlays: number) => {
    if (playingNum === num) {
      stopSpeaking();
      setPlayingNum(null);
      return;
    }
    const used = playCounts[num] || 0;
    if (!freeReplay && !submitted && used >= maxPlays) return;
    setPlayCounts((p) => ({ ...p, [num]: used + 1 }));
    setPlayingNum(num);
    speakGerman(text, {
      rate: speechRate,
      style: 'Clear, natural native Standard German (Hochdeutsch) TELC listening exam voice. Moderate pace, authentic intonation.',
      onEnd: () => setPlayingNum(null),
    });
  };

  const toggleAudioSimple = (text: string) => {
    stopSpeaking();
    speakGerman(text, { rate: speechRate });
  };

  // Scoring breakdown (official 100-pt weighting!)
  const score = useMemo(() => {
    let sbCorrect = 0;
    exam.sprachbausteine.emails.forEach((em) =>
      em.items.forEach((it) => {
        if (answers[it.num] === it.correct) sbCorrect += 1;
      })
    );
    const sbPts = sbCorrect * exam.sprachbausteine.pointsPerItem;

    let hACorrect = 0;
    exam.hoeren.teilA.items.forEach((it) => {
      if (answers[it.num] === it.correct) hACorrect += 1;
    });
    const hAPts = hACorrect * exam.hoeren.teilA.pointsPerItem;

    let hBCorrect = 0;
    exam.hoeren.teilB.items.forEach((it) => {
      if (answers[it.num] === it.correct) hBCorrect += 1;
    });
    const hBPts = hBCorrect * exam.hoeren.teilB.pointsPerItem;

    let haACorrect = 0;
    exam.hoerenAntworten.teilA.items.forEach((it) => {
      if (answers[it.num] === it.correct) haACorrect += 1;
    });
    const haAPts = haACorrect * exam.hoerenAntworten.teilA.pointsPerItem;

    let haBCorrect = 0;
    exam.hoerenAntworten.teilB.items.forEach((it) => {
      if (answers[it.num] === it.correct) haBCorrect += 1;
    });
    const haBPts = haBCorrect * exam.hoerenAntworten.teilB.pointsPerItem;

    let lACorrect = 0;
    exam.lesen.teilA.items.forEach((it) => {
      if (answers[it.num] === it.correct) lACorrect += 1;
    });
    const lAPts = lACorrect * exam.lesen.teilA.pointsPerItem;

    let lBCorrect = 0;
    exam.lesen.teilB.items.forEach((it) => {
      if (answers[it.num] === it.correct) lBCorrect += 1;
    });
    const lBPts = lBCorrect * exam.lesen.teilB.pointsPerItem;

    let lCCorrect = 0;
    exam.lesen.teilC.items.forEach((it) => {
      if (answers[it.num] === it.correct) lCCorrect += 1;
    });
    const lCPts = lCCorrect * exam.lesen.teilC.pointsPerItem;

    let formCorrect = 0;
    exam.schreiben.teilA.fields.forEach((f) => {
      if (f.num > 0 && isFormFieldCorrect(answers[f.num] || '', f.acceptedAnswers)) {
        formCorrect += 1;
      }
    });
    const sAPts = formCorrect * exam.schreiben.teilA.pointsPerItem;
    const sBPts = writingText.trim().length >= 10
      ? writingSelfScore.p1 + writingSelfScore.p2 + writingSelfScore.p3 + writingSelfScore.kg
      : 0;

    const spPts = speakingSelfScore.a + speakingSelfScore.b + speakingSelfScore.c;

    const autoEarned = sbPts + hAPts + hBPts + haAPts + haBPts + lAPts + lBPts + lCPts + sAPts;
    const totalEarned = autoEarned + sBPts + spPts;

    return {
      sbCorrect, sbPts,
      hACorrect, hAPts,
      hBCorrect, hBPts,
      haACorrect, haAPts,
      haBCorrect, haBPts,
      lACorrect, lAPts,
      lBCorrect, lBPts,
      lCCorrect, lCPts,
      formCorrect, sAPts,
      sBPts, spPts,
      autoEarned,
      totalEarned,
      passed: totalEarned >= exam.passPoints,
    };
  }, [answers, exam, speakingSelfScore, writingSelfScore, writingText]);

  const answeredCount = useMemo(() => {
    let count = 0;
    for (let i = 1; i <= 40; i++) {
      if ((answers[i] || '').trim().length > 0) count += 1;
    }
    return count;
  }, [answers]);

  const handleSubmit = () => {
    if (submitted) return;
    stopSpeaking();
    setSubmitted(true);
    setShowTranscripts(true);
    setShowModelEmail(true);
    setSection('results');

    // Record objective mistakes into My Mistakes
    exam.sprachbausteine.emails.forEach((em) => {
      em.items.forEach((it) => {
        const pick = answers[it.num];
        if (pick) {
          onRecordMistake(
            {
              id: `${exam.id}-sb-${it.num}`,
              level: 'A1',
              topic: 'TELC A1 Sprachbausteine',
              category: 'grammar',
              type: 'multiple_choice',
              question: `Aufgabe ${it.num}: ${it.options.map((o) => `${o.key}) ${o.text}`).join(' / ')}`,
              options: it.options.map((o) => o.text),
              answer: it.options.find((o) => o.key === it.correct)?.text || '',
              translation: exam.title,
              explanation: it.explanation,
              difficulty: 'easy',
            },
            it.options.find((o) => o.key === pick)?.text || pick,
            pick === it.correct
          );
        }
      });
    });

    const readingRight = score.lACorrect + score.lBCorrect + score.lCCorrect;
    const listeningRight = score.hACorrect + score.hBCorrect + score.haACorrect + score.haBCorrect;

    onFinishExam({
      id: `${exam.id}-${Date.now()}`,
      level: 'A1',
      title: exam.title,
      source: 'local',
      date: new Date().toISOString(),
      readingScore: readingRight,
      readingTotal: 9,
      listeningScore: listeningRight,
      listeningTotal: 16,
      grammarScore: score.sbCorrect,
      grammarTotal: 10,
      overallPercent: Math.round(score.totalEarned),
      passed: score.passed,
      usedSeedKeys: [exam.id],
    });
  };

  const evaluateEmailWithAi = async () => {
    if (writingText.trim().length < 5) {
      setAiGradeError('Please write your German email first before requesting grading.');
      return;
    }
    setAiGrading(true);
    setAiGradeError(null);
    try {
      const resp = await fetch('/api/check-writing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: writingText,
          prompt: exam.schreiben.teilB.situation,
          level: 'A1',
          contentPoints: exam.schreiben.teilB.contentPoints,
          mode: 'writing',
        }),
      });
      const ct = resp.headers.get('content-type') || '';
      if (!ct.includes('application/json')) {
        throw new Error('AI writing evaluation requires the backend server (not available on static GitHub Pages).');
      }
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Could not evaluate email.');
      setAiGrade(data);
    } catch (err) {
      setAiGradeError(err instanceof Error ? err.message : 'Unable to grade right now.');
    } finally {
      setAiGrading(false);
    }
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const jumpToQuestion = (num: number) => {
    if (num <= 10) setSection('sprachbausteine');
    else if (num <= 19) setSection('hoeren');
    else if (num <= 26) setSection('hoerenAntworten');
    else if (num <= 35) setSection('lesen');
    else setSection('schreiben');
  };

  const getItemCorrectness = (num: number): boolean | null => {
    if (!submitted) return null;
    const ans = answers[num] || '';
    if (!ans) return false;
    for (const em of exam.sprachbausteine.emails) {
      const f = em.items.find((x) => x.num === num);
      if (f) return ans === f.correct;
    }
    const ha = exam.hoeren.teilA.items.find((x) => x.num === num);
    if (ha) return ans === ha.correct;
    const hb = exam.hoeren.teilB.items.find((x) => x.num === num);
    if (hb) return ans === hb.correct;
    const hoa = exam.hoerenAntworten.teilA.items.find((x) => x.num === num);
    if (hoa) return ans === hoa.correct;
    const hob = exam.hoerenAntworten.teilB.items.find((x) => x.num === num);
    if (hob) return ans === hob.correct;
    const la = exam.lesen.teilA.items.find((x) => x.num === num);
    if (la) return ans === la.correct;
    const lb = exam.lesen.teilB.items.find((x) => x.num === num);
    if (lb) return ans === lb.correct;
    const lc = exam.lesen.teilC.items.find((x) => x.num === num);
    if (lc) return ans === lc.correct;
    const ff = exam.schreiben.teilA.fields.find((x) => x.num === num);
    if (ff) return isFormFieldCorrect(ans, ff.acceptedAnswers);
    return null;
  };

  const tabs: { id: ExactSectionId; label: string; sub: string }[] = [
    { id: 'sprachbausteine', label: '1 Sprachbausteine', sub: '1–10 · 15 pts' },
    { id: 'hoeren', label: '2 Hören', sub: '11–19 · 17 pts' },
    { id: 'hoerenAntworten', label: '3 Hören & antw.', sub: '20–26 · 14 pts' },
    { id: 'lesen', label: '4 Lesen', sub: '27–35 · 24 pts' },
    { id: 'schreiben', label: '5 Schreiben', sub: '36–40 + B · 10 pts' },
    { id: 'sprechen', label: '6 Sprechen', sub: 'A–C · 20 pts' },
    { id: 'antwortbogen', label: 'Antwortbogen S30', sub: `${answeredCount}/40` },
    ...(submitted ? [{ id: 'results' as ExactSectionId, label: 'Score Sheet', sub: `${score.totalEarned.toFixed(1)}/100` }] : []),
  ];

  // Render email body with inline numbered blanks
  const renderEmailBody = (template: string, items: typeof exam.sprachbausteine.emails[0]['items']) => {
    const parts = template.split(/(\{\{\d+\}\})/g);
    return parts.map((part, idx) => {
      const m = part.match(/^\{\{(\d+)\}\}$/);
      if (!m) return <React.Fragment key={idx}>{part}</React.Fragment>;
      const num = Number(m[1]);
      const item = items.find((i) => i.num === num);
      const picked = answers[num];
      const label = picked && item ? item.options.find((o) => o.key === picked)?.text : '';
      const ok = getItemCorrectness(num);
      return (
        <span
          key={idx}
          className={`inline-flex items-center gap-1 mx-1 px-2 py-0.5 rounded border font-sans text-xs font-semibold align-baseline ${
            ok === true
              ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
              : ok === false
                ? 'bg-rose-50 border-rose-500 text-rose-800'
                : picked
                  ? 'bg-blue-50 border-blue-500 text-blue-800'
                  : 'bg-white border-dashed border-slate-400 text-slate-500'
          }`}
        >
          <span className="font-mono text-[10px] opacity-75">{num}</span>
          <span>{label || '___'}</span>
        </span>
      );
    });
  };

  const wordCount = writingText.trim() ? writingText.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-5">
      {/* Sticky Official Exam Header */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur border border-slate-200 rounded-xl p-4 space-y-3 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-blue-700">{exam.badge} · 100-Point Official Format</div>
            <h1 className="text-base font-semibold text-slate-900">{exam.title}</h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {timedMode && !submitted && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 rounded-lg text-sm font-mono font-semibold text-slate-900 tabular-nums">
                <Clock className="w-4 h-4 text-blue-700" />
                <span>{formatTimer(secondsLeft)}</span>
                <button
                  type="button"
                  onClick={() => setTimerPaused((p) => !p)}
                  title={timerPaused ? 'Resume timer' : 'Pause timer'}
                  className="ml-1 text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  {timerPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                </button>
              </div>
            )}

            {exam.pdfUrl && (
              <a
                href={exam.pdfUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-blue-400 rounded-lg"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                PDF Booklet
              </a>
            )}

            <button
              type="button"
              onClick={onExit}
              className="px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              Exit
            </button>
          </div>
        </div>

        {/* Section Stepper */}
        <div className="flex overflow-x-auto gap-1.5 pb-0.5">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSection(t.id)}
              className={`shrink-0 text-left px-3 py-1.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                section === t.id
                  ? 'bg-blue-700 border-blue-700 text-white'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-blue-400'
              }`}
            >
              <div className="font-semibold">{t.label}</div>
              <div className={`text-[10px] tabular-nums ${section === t.id ? 'text-blue-100' : 'text-slate-500'}`}>{t.sub}</div>
            </button>
          ))}
        </div>
      </div>

      {/* SECTION 1: SPRACHBAUSTEINE */}
      {section === 'sprachbausteine' && (
        <div className="space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <h2 className="text-lg font-semibold text-slate-900">1 · Sprachbausteine (10 Min · 15 Punkte)</h2>
            <p className="text-xs text-slate-600 mt-1">
              Lesen Sie die beiden Texte und wählen Sie das richtige Wort (a oder b) für jede Lücke 1–10. (Je 1,5 Punkte)
            </p>
          </div>
          {exam.sprachbausteine.emails.map((email, ei) => (
            <div key={ei} className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="text-xs font-semibold text-blue-700">{email.header}</div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 font-serif text-sm leading-8 text-slate-900 space-y-3">
                <p>{email.greeting}</p>
                <p>{renderEmailBody(email.bodyTemplate, email.items)}</p>
                <p className="whitespace-pre-line">{renderEmailBody(email.closingTemplate, email.items)}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {email.items.map((it) => {
                  const picked = answers[it.num];
                  const ok = getItemCorrectness(it.num);
                  return (
                    <div key={it.num} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-slate-800">Nr. {it.num}</span>
                        <button
                          type="button"
                          onClick={() => toggleFlag(it.num)}
                          className={`p-1 rounded cursor-pointer ${flagged[it.num] ? 'text-amber-600' : 'text-slate-300 hover:text-slate-500'}`}
                          title="Flag for review"
                        >
                          <Flag className="w-3 h-3 fill-current" />
                        </button>
                      </div>
                      <div className="space-y-1.5">
                        {it.options.map((opt) => {
                          const isPicked = picked === opt.key;
                          const isRight = opt.key === it.correct;
                          let cls = 'w-full text-left px-2.5 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ';
                          if (!submitted) {
                            cls += isPicked ? 'bg-blue-700 text-white border-blue-700' : 'bg-white text-slate-800 border-slate-200 hover:border-blue-400';
                          } else if (isRight) {
                            cls += 'bg-emerald-50 text-emerald-800 border-emerald-600';
                          } else if (isPicked && !isRight) {
                            cls += 'bg-rose-50 text-rose-800 border-rose-600';
                          } else {
                            cls += 'bg-white text-slate-400 border-slate-200';
                          }
                          return (
                            <button
                              key={opt.key}
                              type="button"
                              disabled={submitted}
                              onClick={() => setAns(it.num, opt.key)}
                              className={cls}
                            >
                              <strong className="mr-1.5">{opt.key}</strong> {opt.text}
                            </button>
                          );
                        })}
                      </div>
                      {submitted && (
                        <div className={`text-[11px] leading-snug ${ok ? 'text-emerald-700' : 'text-rose-700'}`}>
                          {it.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
          <div className="flex justify-end">
            <button type="button" onClick={() => setSection('hoeren')} className="px-5 py-2.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer">
              Next: 2 · Hören →
            </button>
          </div>
        </div>
      )}

      {/* SECTION 2: HÖREN */}
      {section === 'hoeren' && (
        <div className="space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">2 · Hören (ca. 15 Min · 17 Punkte)</h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Native studio German voice playback. Official exam rule: you hear each text twice (2×).
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <label className="inline-flex items-center gap-1.5 text-slate-700 cursor-pointer">
                <input type="checkbox" checked={freeReplay} onChange={(e) => setFreeReplay(e.target.checked)} className="rounded border-slate-300" />
                Unlimited practice replays
              </label>
              <button type="button" onClick={() => setShowTranscripts((s) => !s)} className="font-medium text-blue-700 cursor-pointer">
                {showTranscripts ? 'Hide Transcripts' : 'Show Transcripts'}
              </button>
            </div>
          </div>

          {/* Teil A */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div>
              <h3 className="font-semibold text-slate-900">Hören, Teil A — Richtig (+) oder Falsch (−) (Aufgaben 11–14 · je 3 Punkte)</h3>
              <p className="text-xs text-slate-500">Lesen Sie die Aufgabe. Hören Sie dann den Text zweimal.</p>
            </div>
            <div className="divide-y divide-slate-100">
              {exam.hoeren.teilA.items.map((it) => {
                const used = playCounts[it.num] || 0;
                const remaining = Math.max(0, exam.hoeren.teilA.maxPlays - used);
                const picked = answers[it.num];
                return (
                  <div key={it.num} className="py-4 first:pt-1 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="text-xs text-slate-500">Nr. {it.num} · Situation: {it.situation}</div>
                        <p className="text-sm font-semibold text-slate-900 mt-0.5">{it.statement}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => playClip(it.num, it.transcript, exam.hoeren.teilA.maxPlays)}
                          disabled={!freeReplay && !submitted && remaining === 0 && playingNum !== it.num}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                            playingNum === it.num
                              ? 'bg-blue-700 text-white border-blue-700'
                              : 'bg-blue-50 text-blue-800 border-blue-200 hover:border-blue-500'
                          }`}
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          {playingNum === it.num ? 'Stop' : freeReplay || submitted ? 'Play' : `Play (${remaining} left)`}
                        </button>
                        <button type="button" onClick={() => toggleFlag(it.num)} className={`p-1.5 rounded cursor-pointer ${flagged[it.num] ? 'text-amber-600' : 'text-slate-300'}`}>
                          <Flag className="w-3.5 h-3.5 fill-current" />
                        </button>
                      </div>
                    </div>

                    <div className="flex gap-2.5">
                      {([{ k: '+', lbl: 'RICHTIG (+)' }, { k: '-', lbl: 'FALSCH (−)' }] as const).map((opt) => {
                        const isPicked = picked === opt.k;
                        const isRight = it.correct === opt.k;
                        let cls = 'px-4 py-2 text-xs font-semibold rounded-lg border cursor-pointer ';
                        if (!submitted) {
                          cls += isPicked ? 'bg-blue-700 text-white border-blue-700' : 'bg-white text-slate-800 border-slate-200 hover:border-blue-400';
                        } else if (isRight) {
                          cls += 'bg-emerald-50 text-emerald-800 border-emerald-600';
                        } else if (isPicked && !isRight) {
                          cls += 'bg-rose-50 text-rose-800 border-rose-600';
                        } else {
                          cls += 'bg-slate-50 text-slate-400 border-slate-200';
                        }
                        return (
                          <button key={opt.k} type="button" disabled={submitted} onClick={() => setAns(it.num, opt.k)} className={cls}>
                            {opt.lbl}
                          </button>
                        );
                      })}
                    </div>

                    {(showTranscripts || submitted) && (
                      <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs space-y-1">
                        <div className="text-slate-700"><em>Hörtext:</em> „{it.transcript}“</div>
                        {submitted && <div className="text-slate-600 font-medium">{it.explanation}</div>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Teil B */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div>
              <h3 className="font-semibold text-slate-900">Hören, Teil B — Zahlen & Buchstaben (Aufgaben 15–19 · je 1 Punkt)</h3>
              <p className="text-xs text-slate-500">Markieren Sie die richtige Lösung (a oder b). Sie hören den Text zweimal.</p>
            </div>
            <div className="divide-y divide-slate-100">
              {exam.hoeren.teilB.items.map((it) => {
                const used = playCounts[it.num] || 0;
                const remaining = Math.max(0, exam.hoeren.teilB.maxPlays - used);
                const picked = answers[it.num];
                return (
                  <div key={it.num} className="py-4 first:pt-1 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="text-xs font-mono text-slate-500">Nr. {it.num}</div>
                        <p className="text-sm font-semibold text-slate-900">{it.prompt}</p>
                        {it.sentenceTemplate && <p className="text-xs text-slate-600">{it.sentenceTemplate}</p>}
                      </div>
                      <button
                        type="button"
                        onClick={() => playClip(it.num, it.transcript, exam.hoeren.teilB.maxPlays)}
                        disabled={!freeReplay && !submitted && remaining === 0 && playingNum !== it.num}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                          playingNum === it.num ? 'bg-blue-700 text-white border-blue-700' : 'bg-blue-50 text-blue-800 border-blue-200 hover:border-blue-500'
                        }`}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        {playingNum === it.num ? 'Stop' : freeReplay || submitted ? 'Play' : `Play (${remaining} left)`}
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {it.options.map((opt) => {
                        const isPicked = picked === opt.key;
                        const isRight = it.correct === opt.key;
                        let cls = 'px-4 py-2 text-xs font-medium rounded-lg border cursor-pointer ';
                        if (!submitted) {
                          cls += isPicked ? 'bg-blue-700 text-white border-blue-700' : 'bg-white text-slate-800 border-slate-200 hover:border-blue-400';
                        } else if (isRight) {
                          cls += 'bg-emerald-50 text-emerald-800 border-emerald-600';
                        } else if (isPicked && !isRight) {
                          cls += 'bg-rose-50 text-rose-800 border-rose-600';
                        } else {
                          cls += 'bg-slate-50 text-slate-400 border-slate-200';
                        }
                        return (
                          <button key={opt.key} type="button" disabled={submitted} onClick={() => setAns(it.num, opt.key)} className={cls}>
                            <strong className="mr-1.5">{opt.key}</strong> {opt.text}
                          </button>
                        );
                      })}
                    </div>
                    {(showTranscripts || submitted) && (
                      <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs">
                        <em>Hörtext:</em> „{it.transcript}“ {submitted ? `— ${it.explanation}` : ''}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-between">
            <button type="button" onClick={() => setSection('sprachbausteine')} className="px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg cursor-pointer">← Back</button>
            <button type="button" onClick={() => setSection('hoerenAntworten')} className="px-5 py-2.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer">Next: 3 · Hören & antworten →</button>
          </div>
        </div>
      )}

      {/* SECTION 3: HÖREN UND ANTWORTEN */}
      {section === 'hoerenAntworten' && (
        <div className="space-y-5">
          {[exam.hoerenAntworten.teilA, exam.hoerenAntworten.teilB].map((block) => (
            <div key={block.partLabel} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div>
                <h2 className="text-base font-semibold text-slate-900">{block.partLabel} (je {block.pointsPerItem} Punkte)</h2>
                <p className="text-xs text-slate-600 mt-0.5">{block.instructions}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  {block.items.map((it) => {
                    const used = playCounts[it.num] || 0;
                    const remaining = Math.max(0, block.maxPlays - used);
                    const picked = answers[it.num] || '';
                    const ok = getItemCorrectness(it.num);
                    return (
                      <div key={it.num} className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-mono font-bold text-slate-800">Nr. {it.num}</span>
                          <button
                            type="button"
                            onClick={() => playClip(it.num, it.audioText, block.maxPlays)}
                            disabled={!freeReplay && !submitted && remaining === 0 && playingNum !== it.num}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer disabled:opacity-45 ${
                              playingNum === it.num ? 'bg-blue-700 text-white border-blue-700' : 'bg-white text-blue-800 border-blue-200 hover:border-blue-500'
                            }`}
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            {playingNum === it.num ? 'Stop' : freeReplay || submitted ? 'Play' : `Play (${remaining} left)`}
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {block.options.map((opt) => {
                            const isPicked = picked === opt.key;
                            const isRight = it.correct === opt.key;
                            let cls = 'px-3 py-1.5 text-xs font-bold rounded-lg border cursor-pointer ';
                            if (!submitted) {
                              cls += isPicked ? 'bg-blue-700 text-white border-blue-700' : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400';
                            } else if (isRight) {
                              cls += 'bg-emerald-50 text-emerald-800 border-emerald-600';
                            } else if (isPicked && !isRight) {
                              cls += 'bg-rose-50 text-rose-800 border-rose-600';
                            } else {
                              cls += 'bg-white text-slate-400 border-slate-200';
                            }
                            return (
                              <button key={opt.key} type="button" disabled={submitted} onClick={() => setAns(it.num, opt.key)} className={cls}>
                                {opt.key}
                              </button>
                            );
                          })}
                        </div>
                        {(showTranscripts || submitted) && (
                          <div className={`text-[11px] ${ok === false ? 'text-rose-700' : 'text-slate-600'}`}>
                            <em>Audio:</em> „{it.audioText}“ {submitted ? `→ ${it.correct} (${it.explanation})` : ''}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2 h-fit">
                  <div className="text-xs font-semibold text-slate-500">Antwortmöglichkeiten</div>
                  {block.options.map((o) => (
                    <div key={o.key} className="flex gap-2.5 text-sm text-slate-800 py-1 border-b last:border-b-0 border-slate-200/70">
                      <span className="font-mono font-bold text-blue-700 w-5">{o.key}</span>
                      <span>{o.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <div className="flex justify-between">
            <button type="button" onClick={() => setSection('hoeren')} className="px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg cursor-pointer">← Back</button>
            <button type="button" onClick={() => setSection('lesen')} className="px-5 py-2.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer">Next: 4 · Lesen →</button>
          </div>
        </div>
      )}

      {/* SECTION 4: LESEN */}
      {section === 'lesen' && (
        <div className="space-y-5">
          {/* Lesen Teil A */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-semibold text-slate-900">4 · Lesen, Teil A — Überschriften zuordnen (Aufgaben 27–29 · je 3 Punkte)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm">
              {exam.lesen.teilA.headlines.map((h) => (
                <div key={h.key} className="flex gap-2 text-slate-900">
                  <span className="font-mono font-bold text-blue-700">{h.key}</span>
                  <span className="font-medium">{h.text}</span>
                </div>
              ))}
            </div>
            <div className="space-y-4">
              {exam.lesen.teilA.items.map((it) => {
                const picked = answers[it.num];
                return (
                  <div key={it.num} className="p-4 border border-slate-200 rounded-xl space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-slate-700">Text {it.num}</span>
                      <div className="flex gap-1.5">
                        {exam.lesen.teilA.headlines.map((h) => {
                          const isPicked = picked === h.key;
                          const isRight = it.correct === h.key;
                          let cls = 'px-3 py-1 text-xs font-bold rounded-lg border cursor-pointer ';
                          if (!submitted) {
                            cls += isPicked ? 'bg-blue-700 text-white border-blue-700' : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400';
                          } else if (isRight) {
                            cls += 'bg-emerald-50 text-emerald-800 border-emerald-600';
                          } else if (isPicked && !isRight) {
                            cls += 'bg-rose-50 text-rose-800 border-rose-600';
                          } else {
                            cls += 'bg-slate-50 text-slate-400 border-slate-200';
                          }
                          return (
                            <button key={h.key} type="button" disabled={submitted} onClick={() => setAns(it.num, h.key)} className={cls}>
                              {h.key}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <p className="font-serif text-sm leading-7 text-slate-900">{it.text}</p>
                    {submitted && <div className="text-xs text-slate-600">{it.explanation}</div>}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Lesen Teil B */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-semibold text-slate-900">Lesen, Teil B — Richtig (+) oder Falsch (−) (Aufgaben 30–32 · je 3 Punkte)</h2>
            <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl font-serif text-sm leading-7 text-slate-900 whitespace-pre-line">
              {exam.lesen.teilB.letterText}
            </div>
            <div className="divide-y divide-slate-100">
              {exam.lesen.teilB.items.map((it) => {
                const picked = answers[it.num];
                return (
                  <div key={it.num} className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-sm text-slate-900">
                      <span className="font-mono text-xs text-slate-500 mr-2">{it.num}</span>
                      {it.statement}
                      {submitted && <div className="text-xs text-slate-500 mt-1">{it.explanation}</div>}
                    </div>
                    <div className="flex gap-2 shrink-0">
                      {([{ k: '+', lbl: 'RICHTIG (+)' }, { k: '-', lbl: 'FALSCH (−)' }] as const).map((o) => {
                        const isPicked = picked === o.k;
                        const isRight = it.correct === o.k;
                        let cls = 'px-3.5 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer ';
                        if (!submitted) {
                          cls += isPicked ? 'bg-blue-700 text-white border-blue-700' : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400';
                        } else if (isRight) {
                          cls += 'bg-emerald-50 text-emerald-800 border-emerald-600';
                        } else if (isPicked && !isRight) {
                          cls += 'bg-rose-50 text-rose-800 border-rose-600';
                        } else {
                          cls += 'bg-slate-50 text-slate-400 border-slate-200';
                        }
                        return (
                          <button key={o.k} type="button" disabled={submitted} onClick={() => setAns(it.num, o.k)} className={cls}>
                            {o.lbl}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Lesen Teil C */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Lesen, Teil C — Anzeigen & Internetadressen (Aufgaben 33–35 · je 2 Punkte)</h2>
              <p className="text-xs text-slate-600 mt-0.5">{exam.lesen.teilC.intro}</p>
            </div>
            <div className="space-y-5">
              {exam.lesen.teilC.items.map((it) => {
                const picked = answers[it.num];
                return (
                  <div key={it.num} className="space-y-3 pt-4 first:pt-0 border-t first:border-t-0 border-slate-100">
                    <div>
                      <span className="text-xs font-mono font-bold text-slate-500 mr-2">Nr. {it.num}</span>
                      <span className="text-sm font-semibold text-slate-900">{it.situation}</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {it.ads.map((ad) => {
                        const isPicked = picked === ad.key;
                        const isRight = it.correct === ad.key;
                        let cls = 'text-left p-4 rounded-xl border transition-colors cursor-pointer ';
                        if (!submitted) {
                          cls += isPicked ? 'bg-blue-50 border-blue-600 ring-1 ring-blue-600' : 'bg-slate-50 border-slate-200 hover:border-blue-400';
                        } else if (isRight) {
                          cls += 'bg-emerald-50 border-emerald-600';
                        } else if (isPicked && !isRight) {
                          cls += 'bg-rose-50 border-rose-600';
                        } else {
                          cls += 'bg-slate-50 border-slate-200 opacity-65';
                        }
                        return (
                          <button key={ad.key} type="button" disabled={submitted} onClick={() => setAns(it.num, ad.key)} className={cls}>
                            <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                              <span className="font-bold text-blue-700">{ad.key} · {ad.url}</span>
                              {isPicked && !submitted && <span className="text-blue-700 font-semibold">Selected</span>}
                            </div>
                            <div className="text-sm font-semibold text-slate-900">{ad.title}</div>
                            <div className="text-xs text-slate-600 mt-1 leading-relaxed">{ad.body}</div>
                          </button>
                        );
                      })}
                    </div>
                    {submitted && <div className="text-xs text-slate-600">{it.explanation}</div>}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-between">
            <button type="button" onClick={() => setSection('hoerenAntworten')} className="px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg cursor-pointer">← Back</button>
            <button type="button" onClick={() => setSection('schreiben')} className="px-5 py-2.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer">Next: 5 · Schreiben →</button>
          </div>
        </div>
      )}

      {/* SECTION 5: SCHREIBEN */}
      {section === 'schreiben' && (
        <div className="space-y-5">
          {/* Teil A Form Fill */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-semibold text-slate-900">5 · Schreiben, Teil A — Formular ausfüllen (36–40 · 2,5 Punkte)</h2>
            <p className="text-sm leading-relaxed text-slate-800 bg-slate-50 border border-slate-200 rounded-xl p-4">
              {exam.schreiben.teilA.introParagraph}
            </p>
            <div className="border-2 border-slate-300 rounded-xl overflow-hidden max-w-2xl">
              <div className="bg-slate-100 px-5 py-3 border-b border-slate-300 font-semibold text-slate-900 text-center">
                {exam.schreiben.teilA.formTitle}
              </div>
              <div className="divide-y divide-slate-200 bg-white">
                {exam.schreiben.teilA.fields.map((f, idx) => {
                  const ok = f.num > 0 ? getItemCorrectness(f.num) : null;
                  return (
                    <div key={idx} className="px-5 py-2.5 grid grid-cols-[150px_1fr_36px] items-center gap-3 text-sm">
                      <span className="text-slate-700 font-medium">{f.label}:</span>
                      {f.prefilled ? (
                        <div className="font-semibold text-slate-900 px-3 py-1.5 bg-slate-50 rounded border border-slate-200">{f.prefilled}</div>
                      ) : (
                        <div className="space-y-1">
                          <input
                            type="text"
                            disabled={submitted}
                            value={answers[f.num] || ''}
                            onChange={(e) => setAns(f.num, e.target.value)}
                            placeholder={f.placeholder}
                            className={`w-full px-3 py-1.5 text-sm rounded border bg-white ${
                              ok === true
                                ? 'border-emerald-600 bg-emerald-50'
                                : ok === false
                                  ? 'border-rose-500 bg-rose-50'
                                  : 'border-slate-300 focus:border-blue-600 focus:outline-none'
                            }`}
                          />
                          {submitted && ok === false && (
                            <div className="text-[11px] text-rose-700">Expected: <strong>{f.acceptedAnswers?.[0]}</strong></div>
                          )}
                        </div>
                      )}
                      <span className="font-mono text-xs font-bold text-slate-400 text-right">{f.num > 0 ? f.num : ''}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Teil B Email */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-semibold text-slate-900">Schreiben, Teil B — Kurze Nachricht schreiben (7,5 Punkte)</h2>
            <p className="text-sm text-slate-800">{exam.schreiben.teilB.situation}</p>
            <ul className="list-disc pl-5 text-sm text-slate-900 space-y-1 font-medium">
              {exam.schreiben.teilB.contentPoints.map((cp) => <li key={cp}>{cp}</li>)}
            </ul>
            <div className="flex flex-wrap gap-1.5">
              {exam.schreiben.teilB.exampleStarters.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setWritingText((t) => (t ? `${t} ${st}` : st))}
                  className="text-xs px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded cursor-pointer"
                >
                  + {st}
                </button>
              ))}
            </div>
            <textarea
              rows={7}
              value={writingText}
              onChange={(e) => setWritingText(e.target.value)}
              placeholder="Schreiben Sie Ihre E-Mail hier…"
              className="w-full p-4 text-sm border border-slate-300 rounded-xl bg-white leading-relaxed"
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-500 tabular-nums">
                Words: <strong className={wordCount >= exam.schreiben.teilB.minWords ? 'text-emerald-700' : 'text-slate-700'}>{wordCount}</strong> / ~30 target
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={evaluateEmailWithAi}
                  disabled={aiGrading}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-400 rounded-lg cursor-pointer"
                >
                  {aiGrading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                  {aiGrading ? 'Grading...' : 'Grade with AI Examiner'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowModelEmail((m) => !m)}
                  className="px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 rounded-lg cursor-pointer"
                >
                  {showModelEmail ? 'Hide Model Email' : 'Show Model Email'}
                </button>
              </div>
            </div>

            {aiGradeError && <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900">{aiGradeError}</div>}
            {aiGrade && (
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl space-y-2 text-xs">
                <div className="font-semibold text-blue-900">Examiner Score Estimate: {aiGrade.scoreOutOf100}/100</div>
                <p className="text-slate-800">{aiGrade.summary}</p>
                {aiGrade.improvedVersion && (
                  <div className="p-3 bg-white border border-blue-100 rounded-lg whitespace-pre-line text-slate-900">
                    <strong>Improved version:</strong> {aiGrade.improvedVersion}
                  </div>
                )}
              </div>
            )}

            {showModelEmail && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-sm whitespace-pre-line text-slate-900">
                <div className="text-xs font-semibold text-emerald-800 mb-1">Model Answer (~30 words)</div>
                {exam.schreiben.teilB.modelAnswer}
              </div>
            )}

            {/* Self-scoring rubric matching S30 Page 3 */}
            <div className="pt-4 border-t border-slate-100 space-y-2">
              <div className="text-xs font-semibold text-slate-600">Official Self-Assessment Rubric (Antwortbogen S30 · max 7,5 pts)</div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                {(['p1', 'p2', 'p3'] as const).map((k, idx) => (
                  <label key={k} className="space-y-1">
                    <span className="text-slate-600">Point {idx + 1} (0–2)</span>
                    <select
                      value={writingSelfScore[k]}
                      onChange={(e) => setWritingSelfScore((s) => ({ ...s, [k]: Number(e.target.value) }))}
                      className="w-full px-2 py-1.5 border border-slate-300 rounded bg-white"
                    >
                      <option value={2}>2 — Clear</option>
                      <option value={1}>1 — Partial</option>
                      <option value={0}>0 — Missing</option>
                    </select>
                  </label>
                ))}
                <label className="space-y-1">
                  <span className="text-slate-600">Greeting/Close (KG)</span>
                  <select
                    value={writingSelfScore.kg}
                    onChange={(e) => setWritingSelfScore((s) => ({ ...s, kg: Number(e.target.value) }))}
                    className="w-full px-2 py-1.5 border border-slate-300 rounded bg-white"
                  >
                    <option value={1.5}>1,5 — Appropriate</option>
                    <option value={0.75}>0,75 — Partial</option>
                    <option value={0}>0 — Missing</option>
                  </select>
                </label>
              </div>
            </div>
          </div>

          <div className="flex justify-between">
            <button type="button" onClick={() => setSection('lesen')} className="px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg cursor-pointer">← Back</button>
            <button type="button" onClick={() => setSection('sprechen')} className="px-5 py-2.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer">Next: 6 · Sprechen →</button>
          </div>
        </div>
      )}

      {/* SECTION 6: SPRECHEN (Interactive Flip Cards!) */}
      {section === 'sprechen' && (
        <div className="space-y-5">
          {/* Teil A */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-slate-900">6 · Mündliche Prüfung — Teil A: Sich vorstellen (6 Punkte)</h2>
              <button
                type="button"
                onClick={() => toggleAudioSimple(`${exam.sprechen.teilA.spellingPrompt} ${exam.sprechen.teilA.numberPrompt}`)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 rounded-lg cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Hear Examiner Prompts
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {exam.sprechen.teilA.keywords.map((kw) => (
                <div key={kw} className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-semibold text-slate-900">
                  {kw}
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-600"><em>Beispiel:</em> {exam.sprechen.teilA.exampleIntro}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg"><strong>Buchstabieren:</strong> {exam.sprechen.teilA.spellingPrompt}</div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg"><strong>Zahlen:</strong> {exam.sprechen.teilA.numberPrompt}</div>
            </div>
          </div>

          {/* Teil B Flip Cards */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Teil B: Um Informationen bitten & geben (7 Punkte)</h2>
              <p className="text-xs text-slate-500">Click any face-down card to reveal the prompt word, ask your question aloud, then click again to hear a sample Q&A.</p>
            </div>
            {exam.sprechen.teilB.themes.map((th) => (
              <div key={th.theme} className="space-y-3">
                <div className="text-sm font-semibold text-blue-800">{th.theme}</div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {th.cards.map((c) => {
                    const key = `${th.theme}-${c.word}`;
                    const open = Boolean(flippedB[key]);
                    return (
                      <div
                        key={key}
                        onClick={() => setFlippedB((p) => ({ ...p, [key]: !p[key] }))}
                        className={`p-4 rounded-xl border min-h-[120px] flex flex-col justify-between transition-colors cursor-pointer ${
                          open ? 'bg-blue-50 border-blue-500' : 'bg-slate-50 border-slate-200 hover:border-blue-400'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] text-slate-500">
                          <span>{open ? 'Sample Q&A' : 'Prompt Card'}</span>
                          <RotateCw className="w-3 h-3" />
                        </div>
                        {!open ? (
                          <div className="text-lg font-bold text-slate-900 text-center py-3">{c.word}</div>
                        ) : (
                          <div className="space-y-1.5 text-xs">
                            <div className="font-semibold text-slate-900">F: {c.sampleQuestion}</div>
                            <div className="text-slate-700">A: {c.sampleAnswer}</div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleAudioSimple(`${c.sampleQuestion} ${c.sampleAnswer}`);
                              }}
                              className="inline-flex items-center gap-1 text-blue-700 font-semibold pt-1 cursor-pointer"
                            >
                              <Volume2 className="w-3 h-3" /> Listen
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Teil C Action Cards */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Teil C: Bitten, Vorschläge & Reaktionen (7 Punkte)</h2>
              <p className="text-xs text-slate-500">Click any picture card to inspect a natural request/offer and polite reaction.</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {exam.sprechen.teilC.cards.map((card) => {
                const Icon = CARD_ICONS[card.iconName];
                const open = Boolean(flippedC[card.id]);
                return (
                  <div
                    key={card.id}
                    onClick={() => setFlippedC((p) => ({ ...p, [card.id]: !p[card.id] }))}
                    className={`p-4 rounded-xl border min-h-[135px] flex flex-col justify-between cursor-pointer transition-colors ${
                      open ? 'bg-blue-50 border-blue-500' : 'bg-slate-50 border-slate-200 hover:border-blue-400'
                    }`}
                  >
                    {!open ? (
                      <div className="flex flex-col items-center justify-center gap-2 py-4">
                        <div className="w-11 h-11 rounded-full bg-white border border-slate-200 flex items-center justify-center text-blue-700">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="text-sm font-semibold text-slate-900">{card.label}</div>
                      </div>
                    ) : (
                      <div className="space-y-1.5 text-xs">
                        <div className="font-semibold text-slate-900">{card.sampleRequest}</div>
                        <div className="text-slate-700">→ {card.sampleReaction}</div>
                        <div className="text-[11px] text-slate-500">{card.translation}</div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleAudioSimple(`${card.sampleRequest} ${card.sampleReaction}`);
                          }}
                          className="inline-flex items-center gap-1 text-blue-700 font-semibold cursor-pointer"
                        >
                          <Volume2 className="w-3 h-3" /> Hear Native Audio
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <label className="space-y-1">
                <span className="text-slate-600 font-medium">Self-Score Teil A (0–6)</span>
                <input type="number" min={0} max={6} step={1} value={speakingSelfScore.a} onChange={(e) => setSpeakingSelfScore((s) => ({ ...s, a: Math.min(6, Math.max(0, Number(e.target.value))) }))} className="w-full px-3 py-1.5 border border-slate-300 rounded bg-white" />
              </label>
              <label className="space-y-1">
                <span className="text-slate-600 font-medium">Self-Score Teil B (0–7)</span>
                <input type="number" min={0} max={7} step={0.5} value={speakingSelfScore.b} onChange={(e) => setSpeakingSelfScore((s) => ({ ...s, b: Math.min(7, Math.max(0, Number(e.target.value))) }))} className="w-full px-3 py-1.5 border border-slate-300 rounded bg-white" />
              </label>
              <label className="space-y-1">
                <span className="text-slate-600 font-medium">Self-Score Teil C (0–7)</span>
                <input type="number" min={0} max={7} step={0.5} value={speakingSelfScore.c} onChange={(e) => setSpeakingSelfScore((s) => ({ ...s, c: Math.min(7, Math.max(0, Number(e.target.value))) }))} className="w-full px-3 py-1.5 border border-slate-300 rounded bg-white" />
              </label>
            </div>
          </div>

          <div className="flex justify-between">
            <button type="button" onClick={() => setSection('schreiben')} className="px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg cursor-pointer">← Back</button>
            <button type="button" onClick={() => setSection('antwortbogen')} className="px-5 py-2.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer">Review Antwortbogen S30 →</button>
          </div>
        </div>
      )}

      {/* ANTWORTBOGEN S30 */}
      {section === 'antwortbogen' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Antwortbogen S30 — Answer Sheet Overview</h2>
              <p className="text-xs text-slate-500">Click any item number (1–40) to jump directly to it. {answeredCount}/40 filled.</p>
            </div>
            {!submitted && (
              <button
                type="button"
                onClick={handleSubmit}
                className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-xl cursor-pointer"
              >
                Submit & Calculate 100-Pt Score
              </button>
            )}
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2">
            {Array.from({ length: 40 }, (_, i) => i + 1).map((num) => {
              const val = answers[num];
              const ok = getItemCorrectness(num);
              let cls = 'p-2 rounded-lg border text-center cursor-pointer text-xs tabular-nums ';
              if (ok === true) cls += 'bg-emerald-50 border-emerald-500 text-emerald-900';
              else if (ok === false) cls += 'bg-rose-50 border-rose-500 text-rose-900';
              else if (flagged[num]) cls += 'bg-amber-50 border-amber-500 text-amber-900';
              else if (val) cls += 'bg-blue-50 border-blue-500 text-blue-900';
              else cls += 'bg-slate-50 border-slate-200 text-slate-500 hover:border-blue-400';

              return (
                <button key={num} type="button" onClick={() => jumpToQuestion(num)} className={cls}>
                  <div className="font-mono font-bold">{num}</div>
                  <div className="text-[10px] truncate">{val || '—'}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* RESULTS: OFFICIAL PUNKTE UND GEWICHTUNG */}
      {section === 'results' && submitted && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className={`inline-flex items-center gap-1.5 text-xs font-semibold ${score.passed ? 'text-emerald-700' : 'text-rose-700'}`}>
                {score.passed ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                {score.passed ? 'Bestanden (Pass Threshold ≥ 60 Points Met)' : 'Nicht bestanden — Under 60 Points'}
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
                {score.totalEarned.toFixed(1)} / 100 Punkte
              </h2>
            </div>
            <button
              type="button"
              onClick={onNewVariant}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
            >
              <RefreshCcw className="w-3.5 h-3.5" />
              Try Fresh Exact-Format Variant
            </button>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-xs text-slate-600">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Subtest</th>
                  <th className="px-4 py-2.5 font-semibold">Items</th>
                  <th className="px-4 py-2.5 font-semibold">Max Points</th>
                  <th className="px-4 py-2.5 font-semibold">Your Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                <tr><td className="px-4 py-2">Sprachbausteine</td><td className="px-4 py-2 text-xs text-slate-500">1–10 (je 1,5)</td><td className="px-4 py-2">15</td><td className="px-4 py-2 font-semibold">{score.sbPts.toFixed(1)}</td></tr>
                <tr><td className="px-4 py-2">Hören, Teil A</td><td className="px-4 py-2 text-xs text-slate-500">11–14 (je 3)</td><td className="px-4 py-2">12</td><td className="px-4 py-2 font-semibold">{score.hAPts.toFixed(1)}</td></tr>
                <tr><td className="px-4 py-2">Hören, Teil B</td><td className="px-4 py-2 text-xs text-slate-500">15–19 (je 1)</td><td className="px-4 py-2">5</td><td className="px-4 py-2 font-semibold">{score.hBPts.toFixed(1)}</td></tr>
                <tr><td className="px-4 py-2">Hören und antworten, Teil A</td><td className="px-4 py-2 text-xs text-slate-500">20–22 (je 2)</td><td className="px-4 py-2">6</td><td className="px-4 py-2 font-semibold">{score.haAPts.toFixed(1)}</td></tr>
                <tr><td className="px-4 py-2">Hören und antworten, Teil B</td><td className="px-4 py-2 text-xs text-slate-500">23–26 (je 2)</td><td className="px-4 py-2">8</td><td className="px-4 py-2 font-semibold">{score.haBPts.toFixed(1)}</td></tr>
                <tr><td className="px-4 py-2">Lesen, Teil A</td><td className="px-4 py-2 text-xs text-slate-500">27–29 (je 3)</td><td className="px-4 py-2">9</td><td className="px-4 py-2 font-semibold">{score.lAPts.toFixed(1)}</td></tr>
                <tr><td className="px-4 py-2">Lesen, Teil B</td><td className="px-4 py-2 text-xs text-slate-500">30–32 (je 3)</td><td className="px-4 py-2">9</td><td className="px-4 py-2 font-semibold">{score.lBPts.toFixed(1)}</td></tr>
                <tr><td className="px-4 py-2">Lesen, Teil C</td><td className="px-4 py-2 text-xs text-slate-500">33–35 (je 2)</td><td className="px-4 py-2">6</td><td className="px-4 py-2 font-semibold">{score.lCPts.toFixed(1)}</td></tr>
                <tr><td className="px-4 py-2">Schreiben, Teil A (Form)</td><td className="px-4 py-2 text-xs text-slate-500">36–40 (je 0,5)</td><td className="px-4 py-2">2,5</td><td className="px-4 py-2 font-semibold">{score.sAPts.toFixed(1)}</td></tr>
                <tr><td className="px-4 py-2">Schreiben, Teil B (Self-rubric)</td><td className="px-4 py-2 text-xs text-slate-500">3 pts + KG</td><td className="px-4 py-2">7,5</td><td className="px-4 py-2 font-semibold">{score.sBPts.toFixed(1)}</td></tr>
                <tr><td className="px-4 py-2">Mündliche Prüfung (Self-rubric)</td><td className="px-4 py-2 text-xs text-slate-500">A(6) + B(7) + C(7)</td><td className="px-4 py-2">20</td><td className="px-4 py-2 font-semibold">{score.spPts.toFixed(1)}</td></tr>
                <tr className="bg-slate-50 font-bold">
                  <td className="px-4 py-3" colSpan={2}>Gesamtergebnis (Pass ≥ 60)</td>
                  <td className="px-4 py-3">100</td>
                  <td className={`px-4 py-3 ${score.passed ? 'text-emerald-700' : 'text-rose-700'}`}>{score.totalEarned.toFixed(1)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs text-slate-500">
            Click any section tab above to review your answers alongside transcripts, explanations, and model solutions. Mistakes from objective items have been logged to My Mistakes.
          </p>
        </div>
      )}

      {/* Persistent Submit Button when not submitted */}
      {!submitted && section !== 'antwortbogen' && (
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={handleSubmit}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl cursor-pointer"
          >
            Finish & Score Exam ({answeredCount}/40 answered)
          </button>
        </div>
      )}
    </div>
  );
};
