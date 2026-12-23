import React, { useState } from 'react';
import { Loader2, Square, Volume2 } from 'lucide-react';
import { isTtsSupported, speakGerman, stopSpeaking } from '../utils/speech';

interface AudioButtonProps {
  text: string;
  rate?: number;
  label?: string;
  style?: string;
  voice?: string;
  className?: string;
}

export const AudioButton: React.FC<AudioButtonProps> = ({
  text,
  rate = 0.95,
  label,
  style,
  voice,
  className = '',
}) => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'playing'>('idle');

  if (!isTtsSupported()) return null;

  const toggle = () => {
    if (status === 'loading' || status === 'playing') {
      stopSpeaking();
      setStatus('idle');
    } else {
      setStatus('loading');
      speakGerman(text, {
        rate,
        style,
        voice,
        onLoading: () => setStatus('loading'),
        onStart: () => setStatus('playing'),
        onEnd: () => setStatus('idle'),
      });
    }
  };

  const isActive = status === 'playing' || status === 'loading';

  return (
    <button
      type="button"
      onClick={toggle}
      title={isActive ? 'Stop German audio' : 'Play native German pronunciation'}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
        isActive
          ? 'bg-blue-50 border-blue-600 text-blue-800'
          : 'bg-white border-slate-200 text-slate-600 hover:border-blue-400 hover:text-blue-700'
      } ${className}`}
    >
      {status === 'loading' ? (
        <Loader2 className="w-3.5 h-3.5 animate-spin" />
      ) : status === 'playing' ? (
        <Square className="w-3 h-3 fill-current" />
      ) : (
        <Volume2 className="w-3.5 h-3.5" />
      )}
      {label ? (
        <span>{status === 'loading' ? 'Loading...' : status === 'playing' ? 'Stop' : label}</span>
      ) : null}
    </button>
  );
};
