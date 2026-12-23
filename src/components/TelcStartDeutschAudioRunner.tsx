import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Headphones,
  Pause,
  Play,
  Square,
  XCircle,
} from 'lucide-react';
import {
  AudioChapterQuestion,
  START_DEUTSCH_1_AUDIO_TEST_1,
} from '../data/telcOfficialExams';
import { MockExamAttempt } from '../types/academy';

interface TelcStartDeutschAudioRunnerProps {
  onExit: () => void;
  onFinishExam: (attempt: MockExamAttempt) => void;
}

function fmt(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const TelcStartDeutschAudioRunner: React.FC<TelcStartDeutschAudioRunnerProps> = ({
  onExit,
  onFinishExam,
}) => {
  const exam = START_DEUTSCH_1_AUDIO_TEST_1;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const clipEndRef = useRef<number | null>(null);

  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [playCounts, setPlayCounts] = useState<Record<number, number>>({});
  const [freeReplay, setFreeReplay] = useState(false);
  const [activeClipKey, setActiveClipKey] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [audioError, setAudioError] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showHints, setShowHints] = useState(false);

  const allScored = exam.parts.flatMap((p) => p.items.filter((i) => !i.isExample));
  const correctCount = allScored.filter((i) => answers[i.num] === i.correct).length;
  const answeredCount = allScored.filter((i) => Boolean(answers[i.num])).length;
  const scaledPoints = Number(((correctCount / allScored.length) * 25).toFixed(1));

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    const onTime = () => {
      setCurrentTime(el.currentTime);
      if (clipEndRef.current !== null && el.currentTime >= clipEndRef.current) {
        el.pause();
        clipEndRef.current = null;
        setActiveClipKey(null);
      }
    };
    const onPause = () => {
      if (clipEndRef.current === null) setActiveClipKey(null);
    };
    el.addEventListener('timeupdate', onTime);
    el.addEventListener('pause', onPause);
    return () => {
      el.removeEventListener('timeupdate', onTime);
      el.removeEventListener('pause', onPause);
    };
  }, []);

  const playSegment = (partNum: number, item: AudioChapterQuestion) => {
    const el = audioRef.current;
    if (!el) return;
    const key = `${partNum}-${item.num}`;

    if (activeClipKey === key) {
      el.pause();
      clipEndRef.current = null;
      setActiveClipKey(null);
      return;
    }

    const used = playCounts[item.num] || 0;
    if (!item.isExample && !freeReplay && !submitted && used >= item.maxPlays) return;

    if (!item.isExample) {
      setPlayCounts((p) => ({ ...p, [item.num]: used + 1 }));
    }
    clipEndRef.current = item.endSec;
    setActiveClipKey(key);
    el.currentTime = item.startSec;
    el.play().catch(() => setAudioError(true));
  };

  const stopAudio = () => {
    const el = audioRef.current;
    if (!el) return;
    el.pause();
    clipEndRef.current = null;
    setActiveClipKey(null);
  };

  const handleSubmit = () => {
    if (submitted) return;
    stopAudio();
    setSubmitted(true);
    setShowHints(true);
    const pct = Math.round((correctCount / allScored.length) * 100);
    onFinishExam({
      id: `${exam.id}-${Date.now()}`,
      level: 'A1',
      title: exam.title,
      source: 'local',
      date: new Date().toISOString(),
      readingScore: 0,
      readingTotal: 0,
      listeningScore: correctCount,
      listeningTotal: allScored.length,
      grammarScore: 0,
      grammarTotal: 0,
      overallPercent: pct,
      passed: pct >= 60,
      usedSeedKeys: [exam.id],
    });
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur border border-slate-200 rounded-xl p-4 space-y-3 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-blue-700 inline-flex items-center gap-1.5">
              <Headphones className="w-3.5 h-3.5" /> Official Studio Recording · Start Deutsch 1
            </div>
            <h1 className="text-base font-semibold text-slate-900">{exam.title}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <label className="inline-flex items-center gap-1.5 text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={freeReplay}
                onChange={(e) => setFreeReplay(e.target.checked)}
                className="rounded border-slate-300"
              />
              Free replay mode
            </label>
            <span className="font-mono text-slate-600 tabular-nums">{answeredCount}/{allScored.length} answered</span>
            <button
              type="button"
              onClick={() => {
                stopAudio();
                onExit();
              }}
              className="px-3 py-1.5 font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              Exit
            </button>
          </div>
        </div>

        {/* Real HTML5 Audio Master Player */}
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span>Full Exam Audio Track ({fmt(currentTime)} / {fmt(exam.totalDurationSec)}) — use item buttons below to jump straight to any question</span>
            {activeClipKey && (
              <button
                type="button"
                onClick={stopAudio}
                className="inline-flex items-center gap-1 text-blue-700 font-semibold cursor-pointer"
              >
                <Square className="w-3 h-3 fill-current" /> Stop Clip
              </button>
            )}
          </div>
          <audio
            ref={audioRef}
            controls
            preload="metadata"
            src={exam.audioUrl}
            onError={() => setAudioError(true)}
            className="w-full h-9"
          />
          {audioError && (
            <div className="text-xs text-rose-700">
              Could not load the MP3 audio file ({exam.audioUrl}). Ensure the attached audio file is deployed with the site.
            </div>
          )}
        </div>
      </div>

      {/* Results Banner */}
      {submitted && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className={`inline-flex items-center gap-1.5 text-xs font-semibold ${scaledPoints >= 15 ? 'text-emerald-700' : 'text-rose-700'}`}>
              {scaledPoints >= 15 ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
              {scaledPoints >= 15 ? 'Pass Level Achieved (≥ 60%)' : 'Review Recommended (< 60%)'}
            </div>
            <h2 className="text-2xl font-bold text-slate-900 tabular-nums mt-1">
              {correctCount} / {allScored.length} correct · {scaledPoints} / 25 TELC Hören Points
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setShowHints((h) => !h)}
            className="px-4 py-2 text-xs font-medium text-blue-700 bg-blue-50 rounded-lg cursor-pointer"
          >
            {showHints ? 'Hide Transcript Notes' : 'Show Transcript Notes'}
          </button>
        </div>
      )}

      {/* Parts 1, 2, 3 */}
      {exam.parts.map((part) => (
        <section key={part.partNumber} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-base font-semibold text-slate-900">{part.title}</h2>
              <p className="text-xs text-slate-600 mt-0.5">{part.instructions}</p>
            </div>
            <span className="text-xs font-mono text-blue-700">{part.maxPlaysLabel}</span>
          </div>

          <div className="divide-y divide-slate-100">
            {part.items.map((item) => {
              const key = `${part.partNumber}-${item.num}`;
              const used = playCounts[item.num] || 0;
              const remaining = Math.max(0, item.maxPlays - used);
              const isPlaying = activeClipKey === key;
              const picked = answers[item.num];

              return (
                <div key={key} className={`py-4 first:pt-1 space-y-3 ${item.isExample ? 'bg-slate-50/70 -mx-3 px-3 rounded-lg' : ''}`}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-mono text-slate-500">
                        {item.isExample ? 'Beispiel (unscored)' : `Aufgabe ${item.num}`} · {fmt(item.startSec)}–{fmt(item.endSec)}
                      </div>
                      <p className="text-sm font-semibold text-slate-900 mt-0.5">{item.prompt}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => playSegment(part.partNumber, item)}
                      disabled={!item.isExample && !freeReplay && !submitted && remaining === 0 && !isPlaying}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                        isPlaying
                          ? 'bg-blue-700 text-white border-blue-700'
                          : 'bg-blue-50 text-blue-800 border-blue-200 hover:border-blue-500'
                      }`}
                    >
                      {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      {isPlaying
                        ? 'Pause Clip'
                        : item.isExample || freeReplay || submitted
                          ? 'Play Segment'
                          : `Play (${remaining}/${item.maxPlays} left)`}
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {item.options.map((opt) => {
                      const isPicked = picked === opt.key;
                      const isRight = item.correct === opt.key;
                      const showResult = submitted || item.isExample;
                      let cls = 'px-4 py-2 text-xs font-medium rounded-lg border cursor-pointer ';
                      if (!showResult) {
                        cls += isPicked ? 'bg-blue-700 text-white border-blue-700' : 'bg-white text-slate-800 border-slate-200 hover:border-blue-400';
                      } else if (isRight) {
                        cls += 'bg-emerald-50 text-emerald-800 border-emerald-600 font-semibold';
                      } else if (isPicked && !isRight) {
                        cls += 'bg-rose-50 text-rose-800 border-rose-600';
                      } else {
                        cls += 'bg-slate-50 text-slate-400 border-slate-200';
                      }
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          disabled={submitted || item.isExample}
                          onClick={() => setAnswers((p) => ({ ...p, [item.num]: opt.key }))}
                          className={cls}
                        >
                          <strong className="mr-1.5">{opt.key}</strong> {opt.text}
                        </button>
                      );
                    })}
                  </div>

                  {(showHints || submitted || item.isExample) && (
                    <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-600">
                      <em>Key info:</em> {item.transcriptHint} — <strong>{item.explanation}</strong>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ))}

      {!submitted && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleSubmit}
            className="px-6 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-xl cursor-pointer"
          >
            Submit & Score Hören ({answeredCount}/{allScored.length})
          </button>
        </div>
      )}
    </div>
  );
};
