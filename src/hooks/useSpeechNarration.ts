import { useCallback, useEffect, useState } from 'react';

export interface SpeechNarrationState {
  supported: boolean;
  speaking: boolean;
  paused: boolean;
  rate: number;
  voices: SpeechSynthesisVoice[];
  selectedVoiceURI: string;
  hasKhmerVoice: boolean;
  setRate: (rate: number) => void;
  setSelectedVoiceURI: (uri: string) => void;
  speak: (text: string, lang: 'en' | 'km') => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
}

export function useSpeechNarration(): SpeechNarrationState {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState('');
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [rate, setRate] = useState(1.0);

  useEffect(() => {
    if (!supported) return;
    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      setVoices(list);
    };
    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
      window.speechSynthesis.cancel();
    };
  }, [supported]);

  const hasKhmerVoice = voices.some(
    (v) => v.lang.toLowerCase().startsWith('km') || v.name.toLowerCase().includes('khmer'),
  );

  const stop = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setSpeaking(false);
    setPaused(false);
  }, [supported]);

  const speak = useCallback(
    (text: string, lang: 'en' | 'km') => {
      if (!supported || !text.trim()) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang === 'km' ? 'km-KH' : 'en-US';
      utter.rate = rate;

      const preferred =
        voices.find((v) => v.voiceURI === selectedVoiceURI) ||
        voices.find((v) => v.lang.toLowerCase().startsWith(lang === 'km' ? 'km' : 'en'));
      if (preferred) utter.voice = preferred;

      utter.onstart = () => {
        setSpeaking(true);
        setPaused(false);
      };
      utter.onend = () => {
        setSpeaking(false);
        setPaused(false);
      };
      utter.onerror = () => {
        setSpeaking(false);
        setPaused(false);
      };
      window.speechSynthesis.speak(utter);
    },
    [supported, rate, voices, selectedVoiceURI],
  );

  const pause = useCallback(() => {
    if (!supported || !speaking) return;
    window.speechSynthesis.pause();
    setPaused(true);
  }, [supported, speaking]);

  const resume = useCallback(() => {
    if (!supported || !paused) return;
    window.speechSynthesis.resume();
    setPaused(false);
  }, [supported, paused]);

  return {
    supported,
    speaking,
    paused,
    rate,
    voices,
    selectedVoiceURI,
    hasKhmerVoice,
    setRate,
    setSelectedVoiceURI,
    speak,
    pause,
    resume,
    stop,
  };
}
