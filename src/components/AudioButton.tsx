import React, { useState } from 'react';
import { Square, Volume2 } from 'lucide-react';
import { isTtsSupported, speakGerman, stopSpeaking } from '../utils/speech';

interface AudioButtonProps {
  text: string;
  rate?: number;
  label?: string;
}

export const AudioButton: React.FC<AudioButtonProps> = ({ text, rate = 0.95, label }) => {
  const [playing, setPlaying] = useState(false);

  if (!isTtsSupported()) return null;

  const toggle = () => {
    if (playing) {
      stopSpeaking();
      setPlaying(false);
    } else {
      setPlaying(true);
      speakGerman(text, rate, () => setPlaying(false));
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      title={playing ? 'Stop German audio' : 'Play German pronunciation (synthetic speech)'}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
        playing
          ? 'bg-blue-50 border-blue-600 text-blue-800'
          : 'bg-white border-slate-200 text-slate-600 hover:border-blue-400 hover:text-blue-700'
      }`}
    >
      {playing ? <Square className="w-3 h-3 fill-current" /> : <Volume2 className="w-3.5 h-3.5" />}
      {label ? <span>{playing ? 'Stop' : label}</span> : null}
    </button>
  );
};
