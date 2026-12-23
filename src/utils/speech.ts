// 2-tier Native German Audio Engine:
// 1) Primary: Studio Native German TTS via backend /api/tts (Gemini 3.8 Flash Lite TTS) with client Blob cache
// 2) Smart Fallback: Highest-quality installed neural/natural de-DE browser voice (for offline / GitHub Pages)

export type AudioEngineMode = 'studio' | 'browser';

export interface StudioVoiceOption {
  id: 'Kore' | 'Zephyr' | 'Puck' | 'Charon' | 'Fenrir';
  label: string;
  gender: 'Female' | 'Male';
  description: string;
}

export const STUDIO_VOICES: StudioVoiceOption[] = [
  { id: 'Kore', label: 'Kore — Clara (Standard)', gender: 'Female', description: 'Warm, crystal-clear native Hochdeutsch teacher voice' },
  { id: 'Zephyr', label: 'Zephyr — Hanna', gender: 'Female', description: 'Bright, friendly everyday German conversation' },
  { id: 'Puck', label: 'Puck — Lukas', gender: 'Male', description: 'Natural, approachable young German speaker' },
  { id: 'Charon', label: 'Charon — Dr. Weber', gender: 'Male', description: 'Calm, authoritative certified TELC examiner voice' },
  { id: 'Fenrir', label: 'Fenrir — Stefan', gender: 'Male', description: 'Crisp, articulate news & announcement style' },
];

export interface AudioPreferences {
  engine: AudioEngineMode;
  studioVoice: string;
  browserVoiceName: string;
}

let audioPrefs: AudioPreferences = {
  engine: 'studio',
  studioVoice: 'Kore',
  browserVoiceName: '',
};

let studioTtsAvailable: boolean | null = null;
let availabilityCheckPromise: Promise<boolean> | null = null;

// Active playback trackers
let activeAudioEl: HTMLAudioElement | null = null;
let activeAbort: AbortController | null = null;
let activeOnEnd: (() => void) | null = null;

// Client-side Blob URL cache (max 100 entries)
const BLOB_CACHE_MAX = 100;
const blobUrlCache = new Map<string, string>();

export function setAudioPreferences(prefs: Partial<AudioPreferences>): void {
  audioPrefs = { ...audioPrefs, ...prefs };
}

export function getAudioPreferences(): AudioPreferences {
  return { ...audioPrefs };
}

export function isTtsSupported(): boolean {
  return typeof window !== 'undefined' && (typeof Audio !== 'undefined' || 'speechSynthesis' in window);
}

export function isBrowserSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export async function checkStudioTtsAvailability(force = false): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  if (!force && studioTtsAvailable !== null) return studioTtsAvailable;
  if (!force && availabilityCheckPromise) return availabilityCheckPromise;

  availabilityCheckPromise = (async () => {
    try {
      const resp = await fetch('/api/tts/status', { method: 'GET' });
      const contentType = resp.headers.get('content-type') || '';
      if (!resp.ok || !contentType.includes('application/json')) {
        studioTtsAvailable = false;
        return false;
      }
      const data = await resp.json();
      studioTtsAvailable = Boolean(data?.available);
      return studioTtsAvailable;
    } catch {
      studioTtsAvailable = false;
      return false;
    } finally {
      availabilityCheckPromise = null;
    }
  })();

  return availabilityCheckPromise;
}

export interface RankedVoice {
  voice: SpeechSynthesisVoice;
  score: number;
  qualityLabel: string;
}

function scoreGermanVoice(voice: SpeechSynthesisVoice): number {
  const lang = voice.lang.toLowerCase();
  if (!lang.startsWith('de')) return -999;

  let score = 0;
  // Prefer Germany Standard German
  if (lang === 'de-de') score += 40;
  else if (lang === 'de-at') score += 28;
  else if (lang === 'de-ch') score += 24;
  else score += 15;

  const name = voice.name.toLowerCase();

  // Strong boost for Neural / Natural / Online / Enhanced voices
  if (name.includes('natural')) score += 60;
  if (name.includes('neural')) score += 60;
  if (name.includes('online')) score += 45;
  if (name.includes('enhanced') || name.includes('premium') || name.includes('wavenet')) score += 45;
  if (name.includes('google deutsch')) score += 35;

  // Well-regarded natural German voice names across Edge / Chrome / macOS / iOS
  const highQualityNames = [
    'seraphina', 'conrad', 'katja', 'amala', 'killian', 'florian', 'kasper',
    'gisela', 'clara', 'tanja', 'petra', 'anna', 'yannick', 'markus', 'helena',
    'marlene', 'vicki', 'daniel', 'siri',
  ];
  if (highQualityNames.some((n) => name.includes(n))) score += 22;

  // Penalize clearly robotic/legacy synthesizers
  const roboticNames = ['compact', 'espeak', 'festival', 'pico', 'legacy', 'eloquence'];
  if (roboticNames.some((n) => name.includes(n))) score -= 50;

  if (!voice.localService) score += 8; // cloud voices are typically neural
  return score;
}

export function getRankedGermanVoices(): RankedVoice[] {
  if (!isBrowserSpeechSupported()) return [];
  const voices = window.speechSynthesis.getVoices();
  return voices
    .filter((v) => v.lang.toLowerCase().startsWith('de'))
    .map((voice) => {
      const score = scoreGermanVoice(voice);
      const qualityLabel =
        score >= 95 ? 'Neural / Natural' : score >= 65 ? 'Enhanced' : 'Standard';
      return { voice, score, qualityLabel };
    })
    .sort((a, b) => b.score - a.score);
}

function pickBestGermanVoice(preferredName?: string): SpeechSynthesisVoice | null {
  const ranked = getRankedGermanVoices();
  if (ranked.length === 0) return null;
  if (preferredName) {
    const exact = ranked.find((r) => r.voice.name === preferredName);
    if (exact) return exact.voice;
  }
  return ranked[0].voice;
}

function speakViaBrowserFallback(
  text: string,
  rate: number,
  onStart?: () => void,
  onEnd?: () => void
): void {
  if (!isBrowserSpeechSupported()) {
    onEnd?.();
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'de-DE';
  utterance.rate = Math.max(0.65, Math.min(1.25, rate));
  utterance.pitch = 1.0;

  const bestVoice = pickBestGermanVoice(audioPrefs.browserVoiceName);
  if (bestVoice) {
    utterance.voice = bestVoice;
  }

  activeOnEnd = onEnd || null;
  utterance.onstart = () => onStart?.();
  utterance.onend = () => {
    const cb = activeOnEnd;
    activeOnEnd = null;
    cb?.();
  };
  utterance.onerror = () => {
    const cb = activeOnEnd;
    activeOnEnd = null;
    cb?.();
  };

  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking(): void {
  if (activeAbort) {
    activeAbort.abort();
    activeAbort = null;
  }
  if (activeAudioEl) {
    try {
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
    } catch {
      // ignore
    }
    activeAudioEl = null;
  }
  if (isBrowserSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
  if (activeOnEnd) {
    const cb = activeOnEnd;
    activeOnEnd = null;
    cb();
  }
}

export interface SpeakOptions {
  rate?: number;
  voice?: string;
  style?: string;
  forceEngine?: AudioEngineMode;
  onLoading?: () => void;
  onStart?: () => void;
  onEnd?: () => void;
  onSourceUsed?: (source: 'studio' | 'browser') => void;
}

export function speakGerman(
  text: string,
  rateOrOpts: number | SpeakOptions = 0.95,
  legacyOnEnd?: () => void
): void {
  const opts: SpeakOptions =
    typeof rateOrOpts === 'number'
      ? { rate: rateOrOpts, onEnd: legacyOnEnd }
      : rateOrOpts;

  const cleaned = text.trim();
  if (!cleaned) {
    opts.onEnd?.();
    return;
  }

  stopSpeaking();

  const rate = opts.rate ?? 0.95;
  const engine = opts.forceEngine ?? audioPrefs.engine;
  const voice = opts.voice ?? audioPrefs.studioVoice ?? 'Kore';

  // Use browser voice directly when requested or when we already know backend TTS isn't reachable
  if (engine === 'browser' || studioTtsAvailable === false) {
    opts.onSourceUsed?.('browser');
    speakViaBrowserFallback(cleaned, rate, opts.onStart, opts.onEnd);
    return;
  }

  const cacheKey = `${voice}::${opts.style || ''}::${cleaned.slice(0, 1200)}`;
  const cachedUrl = blobUrlCache.get(cacheKey);
  if (cachedUrl) {
    playAudioUrl(cachedUrl, rate, opts, () => {
      speakViaBrowserFallback(cleaned, rate, opts.onStart, opts.onEnd);
    });
    return;
  }

  const controller = new AbortController();
  activeAbort = controller;
  activeOnEnd = opts.onEnd || null;
  opts.onLoading?.();

  (async () => {
    try {
      const resp = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: cleaned.slice(0, 1200),
          voice,
          style: opts.style,
        }),
        signal: controller.signal,
      });

      const contentType = resp.headers.get('content-type') || '';
      if (!resp.ok || !contentType.startsWith('audio/')) {
        // Static hosting (GitHub Pages) or unconfigured key — remember for this session on 404/503/HTML
        if (resp.status === 404 || resp.status === 503 || contentType.includes('text/html')) {
          studioTtsAvailable = false;
        }
        throw new Error(`TTS HTTP ${resp.status}`);
      }

      const blob = await resp.blob();
      if (controller.signal.aborted) return;

      studioTtsAvailable = true;
      const objectUrl = URL.createObjectURL(blob);
      if (blobUrlCache.size >= BLOB_CACHE_MAX) {
        const oldestKey = blobUrlCache.keys().next().value;
        if (oldestKey) {
          const oldUrl = blobUrlCache.get(oldestKey);
          if (oldUrl) URL.revokeObjectURL(oldUrl);
          blobUrlCache.delete(oldestKey);
        }
      }
      blobUrlCache.set(cacheKey, objectUrl);
      activeAbort = null;

      playAudioUrl(objectUrl, rate, opts, () => {
        speakViaBrowserFallback(cleaned, rate, opts.onStart, opts.onEnd);
      });
    } catch (err) {
      if (controller.signal.aborted) return;
      activeAbort = null;
      opts.onSourceUsed?.('browser');
      speakViaBrowserFallback(cleaned, rate, opts.onStart, opts.onEnd);
    }
  })();
}

function playAudioUrl(
  url: string,
  rate: number,
  opts: SpeakOptions,
  onFailure: () => void
): void {
  const audio = new Audio(url);
  audio.playbackRate = Math.max(0.65, Math.min(1.25, rate));
  // Keep natural native German vocal pitch when learner slows down or speeds up
  if ('preservesPitch' in audio) {
    (audio as HTMLAudioElement & { preservesPitch: boolean }).preservesPitch = true;
  }
  activeAudioEl = audio;
  activeOnEnd = opts.onEnd || null;

  audio.onplay = () => {
    opts.onSourceUsed?.('studio');
    opts.onStart?.();
  };
  audio.onended = () => {
    if (activeAudioEl === audio) activeAudioEl = null;
    const cb = activeOnEnd;
    activeOnEnd = null;
    cb?.();
  };
  audio.onerror = () => {
    if (activeAudioEl === audio) activeAudioEl = null;
    onFailure();
  };

  audio.play().catch(() => {
    if (activeAudioEl === audio) activeAudioEl = null;
    onFailure();
  });
}

// Preload browser voices early so ranking is accurate on first click
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  if (typeof window.speechSynthesis.addEventListener === 'function') {
    window.speechSynthesis.addEventListener('voiceschanged', () => {
      window.speechSynthesis.getVoices();
    });
  }
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
}

export function getSpeechRecognition(): (new () => SpeechRecognitionLike) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as Record<string, unknown>;
  return (w.SpeechRecognition || w.webkitSpeechRecognition || null) as (new () => SpeechRecognitionLike) | null;
}
