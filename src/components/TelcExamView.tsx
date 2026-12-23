import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  FileText,
  Headphones,
  RefreshCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { TELC_BLUEPRINTS, generateOfflineDynamicExam } from '../data/telcData';
import {
  ExactA1Exam,
  generateExactA1Variant,
  TELC_A1_ZUWANDERER_TEST_1,
} from '../data/telcOfficialExams';
import {
  GeneratedTelcExam,
  MockExamAttempt,
  PracticeQuestion,
  TelcExamLevel,
} from '../types/academy';
import { randomizeExactA1Exam, randomizeGeneratedExam } from '../utils/random';
import { AudioButton } from './AudioButton';
import { TelcExactA1Runner } from './TelcExactA1Runner';
import { TelcStartDeutschAudioRunner } from './TelcStartDeutschAudioRunner';

interface TelcExamViewProps {
  speechRate: number;
  seenExamIds: string[];
  examHistory: MockExamAttempt[];
  onFinishExam: (attempt: MockExamAttempt) => void;
  onRecordMistake: (q: PracticeQuestion, userAnswer: string, isCorrect: boolean) => void;
}

export const TelcExamView: React.FC<TelcExamViewProps> = ({
  speechRate,
  seenExamIds,
  examHistory,
  onFinishExam,
  onRecordMistake,
}) => {
  const [selectedLevel, setSelectedLevel] = useState<TelcExamLevel>('A1');
  const [timedMode, setTimedMode] = useState(true);
  const [activeExam, setActiveExam] = useState<GeneratedTelcExam | null>(null);
  const [activeExactA1, setActiveExactA1] = useState<ExactA1Exam | null>(null);
  const [activeStudioAudio, setActiveStudioAudio] = useState(false);
  const [loadingAi, setLoadingAi] = useState(false);
  const [loadingSeconds, setLoadingSeconds] = useState(0);
  const [liveAiAvailable, setLiveAiAvailable] = useState<boolean | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [examNotice, setExamNotice] = useState<string | null>(null);

  // Answers state keyed by "r-0-1", "l-0-1", "g-0"
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [writingDraft, setWritingDraft] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [showScripts, setShowScripts] = useState(false);
  const [showWritingModel, setShowWritingModel] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    let active = true;
    fetch('./api/health')
      .then(async (resp) => {
        const ct = resp.headers.get('content-type') || '';
        if (!resp.ok || !ct.includes('application/json')) return false;
        const data = await resp.json();
        return Boolean(data?.ok && data?.aiConfigured);
      })
      .catch(() => false)
      .then((ok) => {
        if (active) setLiveAiAvailable(ok);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!loadingAi) {
      setLoadingSeconds(0);
      return;
    }
    const id = window.setInterval(() => setLoadingSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [loadingAi]);

  const blueprint = TELC_BLUEPRINTS.find((b) => b.level === selectedLevel) || TELC_BLUEPRINTS[0];

  useEffect(() => {
    if (!activeExam || submitted || !timedMode || secondsLeft <= 0) return;
    const t = window.setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(t);
  }, [activeExam, submitted, timedMode, secondsLeft]);

  const startExam = (exam: GeneratedTelcExam, notice: string | null = null) => {
    setActiveExam(randomizeGeneratedExam(exam));
    setAnswers({});
    setWritingDraft('');
    setSubmitted(false);
    setShowScripts(false);
    setShowWritingModel(false);
    setAiError(null);
    setExamNotice(notice);
    setSecondsLeft(35 * 60);
  };

  const launchOffline = (notice: string | null = null) => {
    const exam = generateOfflineDynamicExam(selectedLevel, seenExamIds);
    startExam(exam, notice);
  };

  const launchAiUnique = async () => {
    // On static hosts (such as GitHub Pages), there is no Node backend — launch a brand-new unique exam immediately.
    if (liveAiAvailable === false) {
      launchOffline(
        `Generated a brand-new randomized ${selectedLevel} exam locally from your built-in exam banks (live AI server is not hosted on static sites like GitHub Pages).`
      );
      return;
    }

    setLoadingAi(true);
    setAiError(null);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 45000);

    try {
      const avoidTopics = examHistory.slice(0, 8).map((h) => h.title);
      const resp = await fetch('./api/telc/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ level: selectedLevel, avoidTopics }),
        signal: controller.signal,
      });
      const contentType = resp.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setLiveAiAvailable(false);
        launchOffline(
          `Generated a brand-new randomized ${selectedLevel} exam locally from your built-in exam banks (live AI server is not hosted on static sites like GitHub Pages).`
        );
        return;
      }
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'Could not generate AI exam.');
      }
      if (!data?.reading?.length || !data?.listening?.length || !data?.grammar?.length) {
        throw new Error('The AI exam response was incomplete.');
      }
      setLiveAiAvailable(true);
      startExam(data as GeneratedTelcExam, null);
    } catch (e) {
      const isAbort = e instanceof Error && e.name === 'AbortError';
      const reason = isAbort
        ? 'Live AI generation timed out after 45 seconds.'
        : e instanceof Error
          ? e.message
          : 'Live AI generation was unavailable.';
      // Never leave the learner stuck — immediately launch a fresh randomized exam instead!
      launchOffline(
        `${reason} A brand-new randomized ${selectedLevel} exam has been generated locally so you can start right away.`
      );
    } finally {
      window.clearTimeout(timeoutId);
      setLoadingAi(false);
    }
  };

  const submitExam = () => {
    if (!activeExam || submitted) return;
    setSubmitted(true);
    setShowScripts(true);

    let rCorrect = 0;
    let rTotal = 0;
    activeExam.reading.forEach((part, pi) => {
      part.questions.forEach((q, qi) => {
        rTotal += 1;
        const pick = answers[`r-${pi}-${qi}`];
        const ok = pick === q.correctIndex;
        if (ok) rCorrect += 1;
        if (pick !== undefined) {
          onRecordMistake(
            {
              id: `${activeExam.id}-r-${pi}-${qi}`,
              level: selectedLevel === 'A2-B1' ? 'A2' : selectedLevel,
              topic: `TELC Lesen (${selectedLevel})`,
              category: 'reading',
              type: 'multiple_choice',
              question: q.question,
              options: q.options,
              answer: q.options[q.correctIndex] || '',
              translation: part.partTitle,
              explanation: q.explanation,
              difficulty: 'medium',
            },
            q.options[pick] || 'Unanswered',
            ok
          );
        }
      });
    });

    let lCorrect = 0;
    let lTotal = 0;
    activeExam.listening.forEach((part, pi) => {
      part.questions.forEach((q, qi) => {
        lTotal += 1;
        const pick = answers[`l-${pi}-${qi}`];
        const ok = pick === q.correctIndex;
        if (ok) lCorrect += 1;
        if (pick !== undefined) {
          onRecordMistake(
            {
              id: `${activeExam.id}-l-${pi}-${qi}`,
              level: selectedLevel === 'A2-B1' ? 'A2' : selectedLevel,
              topic: `TELC Hören (${selectedLevel})`,
              category: 'listening',
              type: 'multiple_choice',
              question: q.question,
              options: q.options,
              answer: q.options[q.correctIndex] || '',
              translation: part.title,
              explanation: q.explanation,
              difficulty: 'medium',
            },
            q.options[pick] || 'Unanswered',
            ok
          );
        }
      });
    });

    let gCorrect = 0;
    let gTotal = 0;
    activeExam.grammar.forEach((q, gi) => {
      gTotal += 1;
      const pick = answers[`g-${gi}`];
      const ok = pick === q.correctIndex;
      if (ok) gCorrect += 1;
      if (pick !== undefined) {
        onRecordMistake(
          {
            id: `${activeExam.id}-g-${gi}`,
            level: selectedLevel === 'A2-B1' ? 'A2' : selectedLevel,
            topic: q.topic || `TELC Sprachbausteine (${selectedLevel})`,
            category: 'grammar',
            type: 'multiple_choice',
            question: q.question,
            options: q.options,
            answer: q.options[q.correctIndex] || '',
            translation: activeExam.title,
            explanation: q.explanation,
            difficulty: 'medium',
          },
          q.options[pick] || 'Unanswered',
          ok
        );
      }
    });

    const total = rTotal + lTotal + gTotal;
    const score = rCorrect + lCorrect + gCorrect;
    const overallPercent = total > 0 ? Math.round((score / total) * 100) : 0;

    onFinishExam({
      id: activeExam.id,
      level: activeExam.level,
      title: activeExam.title,
      source: activeExam.source,
      date: new Date().toISOString(),
      readingScore: rCorrect,
      readingTotal: rTotal,
      listeningScore: lCorrect,
      listeningTotal: lTotal,
      grammarScore: gCorrect,
      grammarTotal: gTotal,
      overallPercent,
      passed: overallPercent >= 60,
      usedSeedKeys: activeExam.usedSeedKeys,
    });
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // EXACT-FORMAT TELC A1 FÜR ZUWANDERER / VARIANT RUNNER
  if (activeExactA1) {
    return (
      <TelcExactA1Runner
        key={activeExactA1.id}
        exam={activeExactA1}
        speechRate={speechRate}
        timedMode={timedMode}
        onExit={() => setActiveExactA1(null)}
        onNewVariant={() => setActiveExactA1(randomizeExactA1Exam(generateExactA1Variant()))}
        onFinishExam={onFinishExam}
        onRecordMistake={onRecordMistake}
      />
    );
  }

  // START DEUTSCH 1 OFFICIAL STUDIO AUDIO HÖREN
  if (activeStudioAudio) {
    return (
      <TelcStartDeutschAudioRunner
        onExit={() => setActiveStudioAudio(false)}
        onFinishExam={onFinishExam}
      />
    );
  }

  // ACTIVE EXAM RUNNER
  if (activeExam) {
    const totalQuestions =
      activeExam.reading.reduce((s, r) => s + r.questions.length, 0) +
      activeExam.listening.reduce((s, l) => s + l.questions.length, 0) +
      activeExam.grammar.length;
    const answeredCount = Object.keys(answers).length;

    return (
      <div className="space-y-6">
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur border border-slate-200 rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs text-blue-700 font-medium">
              {activeExam.source === 'ai' ? 'AI-Generated Unique Simulation' : 'Randomized Offline Simulation'} · {activeExam.level}
            </div>
            <h1 className="text-base font-semibold text-slate-900">{activeExam.title}</h1>
          </div>
          <div className="flex items-center gap-3">
            {timedMode && !submitted && (
              <span className="inline-flex items-center gap-1.5 text-sm font-mono font-semibold text-slate-800 tabular-nums">
                <Clock className="w-4 h-4 text-blue-700" />
                {formatTimer(secondsLeft)}
              </span>
            )}
            <span className="text-xs text-slate-500 tabular-nums">{answeredCount}/{totalQuestions} answered</span>
            <button
              type="button"
              onClick={() => {
                setActiveExam(null);
                setExamNotice(null);
              }}
              className="px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              Exit Exam
            </button>
          </div>
        </div>

        {examNotice && (
          <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900">
            {examNotice}
          </div>
        )}

        {/* Score Banner after submission */}
        {submitted && (
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            {(() => {
              const latest = examHistory.find((e) => e.id === activeExam.id);
              const pct = latest?.overallPercent ?? 0;
              return (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-xl font-semibold text-slate-900">
                      Exam Simulation Complete — {pct}% ({latest?.passed ? 'Pass Threshold Met (60%+)' : 'Below 60% — Review Mistakes Below'})
                    </h2>
                    <button
                      type="button"
                      onClick={() => (activeExam.source === 'ai' ? launchAiUnique() : launchOffline())}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
                    >
                      <RefreshCcw className="w-3.5 h-3.5" />
                      Try a Different Exam Set
                    </button>
                  </div>
                  {latest && (
                    <div className="grid grid-cols-3 gap-4 pt-2 text-sm tabular-nums">
                      <div className="p-3 bg-slate-50 rounded-lg">
                        <div className="text-xs text-slate-500">Reading (Lesen)</div>
                        <div className="font-semibold text-slate-900">{latest.readingScore} / {latest.readingTotal}</div>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-lg">
                        <div className="text-xs text-slate-500">Listening (Hören)</div>
                        <div className="font-semibold text-slate-900">{latest.listeningScore} / {latest.listeningTotal}</div>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-lg">
                        <div className="text-xs text-slate-500">Grammar / Sprachbausteine</div>
                        <div className="font-semibold text-slate-900">{latest.grammarScore} / {latest.grammarTotal}</div>
                      </div>
                    </div>
                  )}
                </>
              );
            })()}
          </div>
        )}

        {/* READING SECTION */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">Section 1 · Reading (Leseverstehen)</h2>
          {activeExam.reading.map((part, pi) => (
            <div key={pi} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-semibold text-slate-900">{part.partTitle}</h3>
                <AudioButton text={part.germanText} rate={speechRate} label="Listen" />
              </div>
              <p className="font-serif text-sm leading-7 text-slate-900 whitespace-pre-line bg-slate-50 p-4 rounded-lg border border-slate-200">
                {part.germanText}
              </p>
              {submitted && (
                <p className="text-xs text-slate-500 whitespace-pre-line">Translation: {part.englishTranslation}</p>
              )}
              <div className="space-y-4 pt-2">
                {part.questions.map((q, qi) => {
                  const key = `r-${pi}-${qi}`;
                  const pick = answers[key];
                  return (
                    <div key={qi} className="space-y-2">
                      <p className="text-sm font-medium text-slate-900">{qi + 1}. {q.question}</p>
                      <div className="flex flex-wrap gap-2">
                        {q.options.map((opt, oi) => {
                          const isPicked = pick === oi;
                          const isRight = oi === q.correctIndex;
                          let cls = 'px-3.5 py-2 text-xs font-medium rounded-lg border cursor-pointer ';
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
                            <button
                              key={oi}
                              type="button"
                              disabled={submitted}
                              onClick={() => setAnswers((p) => ({ ...p, [key]: oi }))}
                              className={cls}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {submitted && (
                        <div className="text-xs text-slate-600 flex items-center gap-1.5">
                          {pick === q.correctIndex ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" /> : <XCircle className="w-3.5 h-3.5 text-rose-700" />}
                          {q.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </section>

        {/* LISTENING SECTION */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-slate-900">Section 2 · Listening (Hörverstehen — Native German Audio)</h2>
            <button
              type="button"
              onClick={() => setShowScripts((s) => !s)}
              className="text-xs font-medium text-blue-700 cursor-pointer"
            >
              {showScripts ? 'Hide Transcripts' : 'Reveal Transcripts'}
            </button>
          </div>
          {activeExam.listening.map((part, pi) => (
            <div key={pi} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-slate-900">{part.title}</h3>
                  <p className="text-xs text-slate-500">{part.situation} · {part.speakers}</p>
                </div>
                <AudioButton text={part.scriptGerman} rate={speechRate} label="Play Audio" />
              </div>
              {showScripts && (
                <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-1">
                  <div className="text-slate-800">{part.scriptGerman}</div>
                  {submitted && <div className="text-slate-500 pt-1">{part.scriptEnglish}</div>}
                </div>
              )}
              <div className="space-y-4">
                {part.questions.map((q, qi) => {
                  const key = `l-${pi}-${qi}`;
                  const pick = answers[key];
                  return (
                    <div key={qi} className="space-y-2">
                      <p className="text-sm font-medium text-slate-900">{qi + 1}. {q.question}</p>
                      <div className="flex flex-wrap gap-2">
                        {q.options.map((opt, oi) => {
                          const isPicked = pick === oi;
                          const isRight = oi === q.correctIndex;
                          let cls = 'px-3.5 py-2 text-xs font-medium rounded-lg border cursor-pointer ';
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
                            <button
                              key={oi}
                              type="button"
                              disabled={submitted}
                              onClick={() => setAnswers((p) => ({ ...p, [key]: oi }))}
                              className={cls}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {submitted && <div className="text-xs text-slate-600">{q.explanation}</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </section>

        {/* GRAMMAR / SPRACHBAUSTEINE */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">Section 3 · Grammar & Sprachbausteine</h2>
          <div className="divide-y divide-slate-100">
            {activeExam.grammar.map((q, gi) => {
              const key = `g-${gi}`;
              const pick = answers[key];
              return (
                <div key={gi} className="py-4 first:pt-1 space-y-2">
                  <div className="text-xs text-slate-500">Item {gi + 1} · {q.topic}</div>
                  <p className="text-sm font-medium text-slate-900">{q.question}</p>
                  <div className="flex flex-wrap gap-2">
                    {q.options.map((opt, oi) => {
                      const isPicked = pick === oi;
                      const isRight = oi === q.correctIndex;
                      let cls = 'px-3.5 py-2 text-xs font-medium rounded-lg border cursor-pointer ';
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
                        <button
                          key={oi}
                          type="button"
                          disabled={submitted}
                          onClick={() => setAnswers((p) => ({ ...p, [key]: oi }))}
                          className={cls}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && <div className="text-xs text-slate-600">{q.explanation}</div>}
                </div>
              );
            })}
          </div>
        </section>

        {/* WRITING */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <h2 className="text-lg font-semibold text-slate-900">Section 4 · Writing (Schreiben · {activeExam.writing.register})</h2>
          <p className="text-sm font-medium text-slate-900">{activeExam.writing.germanPrompt}</p>
          <p className="text-xs text-slate-500">{activeExam.writing.englishInstructions}</p>
          <ul className="list-disc pl-5 text-xs text-slate-700 space-y-1">
            {activeExam.writing.contentPoints.map((cp, i) => <li key={i}>{cp}</li>)}
          </ul>
          <textarea
            rows={7}
            value={writingDraft}
            onChange={(e) => setWritingDraft(e.target.value)}
            placeholder="Write your German exam email here..."
            className="w-full p-3.5 text-sm border border-slate-300 rounded-xl bg-white"
          />
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 tabular-nums">
              Words: {writingDraft.trim() ? writingDraft.trim().split(/\s+/).length : 0} / {activeExam.writing.minWords}+ target
            </span>
            <button
              type="button"
              onClick={() => setShowWritingModel((m) => !m)}
              className="text-xs font-medium text-blue-700 cursor-pointer"
            >
              {showWritingModel ? 'Hide Model Answer' : 'Show Model Answer'}
            </button>
          </div>
          {showWritingModel && (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-sm whitespace-pre-line text-slate-900">
              {activeExam.writing.modelAnswer}
            </div>
          )}
        </section>

        {/* SPEAKING */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">Section 5 · Speaking (Sprechen Teil 2 & Teil 3)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeExam.speaking.map((sp, i) => (
              <div key={i} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <div className="text-xs font-semibold text-blue-700">{sp.part}</div>
                <p className="text-sm font-semibold text-slate-900">{sp.germanPrompt}</p>
                <p className="text-xs text-slate-600">{sp.englishInstructions}</p>
                <div className="text-xs text-slate-700">
                  <strong>Useful phrases:</strong> {sp.usefulPhrases.join(' · ')}
                </div>
                <div className="pt-2 border-t border-slate-200 text-xs text-slate-800 flex items-start justify-between gap-2">
                  <span><em>Sample:</em> {sp.sampleAnswer}</span>
                  <AudioButton text={sp.sampleAnswer} rate={speechRate} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {!submitted && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={submitExam}
              className="px-6 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-xl cursor-pointer"
            >
              Submit & Grade Mock Exam
            </button>
          </div>
        )}
      </div>
    );
  }

  // OVERVIEW & DYNAMIC LAUNCHER
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">TELC Examination Centre</h1>
        <p className="mt-1 text-sm text-slate-600">
          Practice with exact-format official-blueprint exams (Antwortbogen S30, real studio Hören MP3, form-fill, flip speaking cards, 100-point scoring) or generate fresh randomized simulations across A1, A2, B1, and A2·B1.
        </p>
      </div>

      {/* Exact-Format Authentic A1 Exam Suite */}
      <div className="space-y-3">
        <div className="text-xs font-semibold text-slate-500">Exact-Format TELC A1 Simulations</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border border-blue-200 rounded-xl p-5 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                <Headphones className="w-4 h-4" /> Real Studio MP3 · 16:53
              </div>
              <h2 className="text-base font-semibold text-slate-900">Start Deutsch 1 — Hören</h2>
              <p className="text-xs text-slate-600">
                Authentic studio-recorded Hören exam with Teil 1 (2×), Teil 2 (1× announcements), Teil 3 (2× voicemails), chapter jump playback & 25-point scoring.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveStudioAudio(true)}
              className="w-full py-2.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
            >
              Launch Studio Audio Hören
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <FileText className="w-4 h-4" /> Official Blueprint · S30 (1–40)
              </div>
              <h2 className="text-base font-semibold text-slate-900">A1 für Zuwanderer — Test 1</h2>
              <p className="text-xs text-slate-600">
                Complete 6-section exact format: Sprachbausteine, Hören A/B, Hören & antworten, Lesen A/B/C, Schreiben form + email, Sprechen flip cards & 100-pt sheet.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveExactA1(randomizeExactA1Exam(TELC_A1_ZUWANDERER_TEST_1))}
              className="w-full py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
            >
              Start Full 100-Pt Mock Exam
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
                <RefreshCcw className="w-4 h-4" /> Fresh Set Every Attempt
              </div>
              <h2 className="text-base font-semibold text-slate-900">Exact-Format A1 Variant</h2>
              <p className="text-xs text-slate-600">
                New randomized original A1 exam keeping the exact same 6-section structure, Antwortbogen S30 layout, timers, form-fill, and 100-point scoring.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveExactA1(randomizeExactA1Exam(generateExactA1Variant()))}
              className="w-full py-2.5 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              Generate Fresh A1 Variant
            </button>
          </div>
        </div>
      </div>

      {/* Exam Pathway Selector (Dynamic Multi-Level Generator) */}
      <div className="space-y-3 pt-2">
        <div className="text-xs font-semibold text-slate-500">Dynamic Multi-Level Practice Generator (A1 · A2 · B1 · A2·B1)</div>
        <div className="flex flex-wrap gap-1.5 p-1.5 bg-slate-200/70 rounded-xl w-fit">
        {TELC_BLUEPRINTS.map((bp) => (
          <button
            key={bp.level}
            type="button"
            onClick={() => setSelectedLevel(bp.level)}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              selectedLevel === bp.level ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {bp.level === 'A2-B1' ? 'telc A2·B1 Dual' : `telc ${bp.level}`}
          </button>
        ))}
        </div>
      </div>

      {/* Blueprint + Launch Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">{blueprint.officialName}</h2>
            <p className="text-sm text-slate-600 mt-0.5">{blueprint.subtitle}</p>
            <p className="text-xs text-slate-500 mt-1">Total official timing: ~{blueprint.durationTotalMin} min · Pass rule: {blueprint.passRule}</p>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={timedMode}
              onChange={(e) => setTimedMode(e.target.checked)}
              className="rounded border-slate-300"
            />
            Enable 35-min simulation timer
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {blueprint.sections.map((sec) => (
            <div key={sec.name} className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <div className="text-sm font-semibold text-slate-900">{sec.name}</div>
              <div className="text-xs text-blue-700 font-mono mt-0.5">{sec.duration} · {sec.points}</div>
              <p className="text-xs text-slate-600 mt-2">{sec.details}</p>
            </div>
          ))}
        </div>

        <div>
          <h3 className="text-xs font-semibold text-slate-500 mb-2">Key Exam Strategies</h3>
          <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
            {blueprint.strategies.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>

        <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={loadingAi}
            onClick={launchAiUnique}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-400 rounded-lg cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            {loadingAi
              ? `Generating Brand-New Exam... (${loadingSeconds}s)`
              : liveAiAvailable === false
                ? `Generate Brand-New ${selectedLevel} Exam`
                : `Generate Brand-New AI ${selectedLevel} Exam`}
          </button>

          <button
            type="button"
            onClick={() => launchOffline()}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
          >
            <RefreshCcw className="w-4 h-4" />
            Instant Unique Offline Mock
          </button>
        </div>

        {liveAiAvailable === false && (
          <p className="text-xs text-slate-500">
            Static hosting detected (e.g., GitHub Pages): clicking Generate Brand-New Exam instantly assembles a unique, never-repeated {selectedLevel} exam from your built-in reading, listening, grammar, writing & speaking banks.
          </p>
        )}

        {aiError && (
          <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900">{aiError}</div>
        )}
      </div>

      {/* Historical Attempts */}
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="text-base font-semibold text-slate-900 mb-3">Your Mock Exam History</h2>
        {examHistory.length === 0 ? (
          <p className="text-sm text-slate-500">No mock exams completed yet. Launch your first unique simulation above!</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-xs text-slate-600">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Date</th>
                  <th className="px-4 py-2.5 font-semibold">Exam</th>
                  <th className="px-4 py-2.5 font-semibold">Lesen</th>
                  <th className="px-4 py-2.5 font-semibold">Hören</th>
                  <th className="px-4 py-2.5 font-semibold">Grammar</th>
                  <th className="px-4 py-2.5 font-semibold">Overall</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {examHistory.map((h) => (
                  <tr key={h.id}>
                    <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{new Date(h.date).toLocaleDateString()}</td>
                    <td className="px-4 py-3 font-medium text-slate-900">{h.title} <span className="text-xs text-slate-400">({h.source})</span></td>
                    <td className="px-4 py-3">{h.readingScore}/{h.readingTotal}</td>
                    <td className="px-4 py-3">{h.listeningScore}/{h.listeningTotal}</td>
                    <td className="px-4 py-3">{h.grammarScore}/{h.grammarTotal}</td>
                    <td className={`px-4 py-3 font-semibold ${h.passed ? 'text-emerald-700' : 'text-rose-700'}`}>
                      {h.overallPercent}% ({h.passed ? 'Pass' : 'Review'})
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
