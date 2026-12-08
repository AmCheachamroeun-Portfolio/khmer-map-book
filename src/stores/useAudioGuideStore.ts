import { create } from 'zustand';

export interface AudioTrackSection {
  id?: string;
  title?: string;
  text: string;
}

export interface AudioTrackInput {
  articleId: string;
  titleEn: string;
  titleKm: string;
  textEn: string;
  textKm: string;
  sectionsEn?: AudioTrackSection[];
  sectionsKm?: AudioTrackSection[];
  routePath?: string;
}

export interface PrerecordedAudioAsset {
  articleId: string;
  lang: 'en' | 'km';
  voiceId: string;
  src: string;
  durationSec?: number;
  contentChecksum: string;
  format: string;
  generatedAt: string;
  provider: string;
  pronunciationReviewed: boolean;
}

export interface RecentListeningEntry {
  articleId: string;
  titleEn: string;
  titleKm: string;
  lang: 'en' | 'km';
  listenedAt: string;
  routePath?: string;
}

interface AudioGuideState {
  supported: boolean;
  manifestLoaded: boolean;
  prerecordedAssets: PrerecordedAudioAsset[];
  voices: SpeechSynthesisVoice[];
  hasKhmerVoice: boolean;

  currentTrack: AudioTrackInput | null;
  queue: AudioTrackInput[];
  audioLang: 'en' | 'km';
  playbackSource: 'none' | 'prerecorded' | 'speech-synthesis';
  status: 'idle' | 'playing' | 'paused' | 'error';
  errorMessage: string | null;

  rate: number;
  volume: number;
  selectedVoiceURI: string;
  activeSectionIndex: number;
  totalSections: number;
  currentTimeSec: number;
  durationSec: number;

  expanded: boolean;
  autoScroll: boolean;
  recentlyListened: RecentListeningEntry[];

  // Actions
  init: () => void;
  playTrack: (track: AudioTrackInput, lang?: 'en' | 'km', startSection?: number) => void;
  enqueueTrack: (track: AudioTrackInput) => void;
  removeFromQueue: (articleId: string) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  nextSection: () => void;
  prevSection: () => void;
  seekTo: (seconds: number) => void;
  setAudioLang: (lang: 'en' | 'km') => void;
  setRate: (rate: number) => void;
  setVolume: (volume: number) => void;
  setSelectedVoiceURI: (uri: string) => void;
  setExpanded: (expanded: boolean) => void;
  setAutoScroll: (enabled: boolean) => void;
  hasPrerecordedFor: (articleId: string, lang: 'en' | 'km') => PrerecordedAudioAsset | undefined;
}

const RECENT_AUDIO_KEY = 'khmer-map-book:recent-audio:v1';

function loadRecentAudio(): RecentListeningEntry[] {
  try {
    const raw = window.localStorage.getItem(RECENT_AUDIO_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 15) : [];
  } catch {
    return [];
  }
}

function saveRecentAudio(items: RecentListeningEntry[]) {
  try {
    window.localStorage.setItem(RECENT_AUDIO_KEY, JSON.stringify(items.slice(0, 15)));
  } catch {
    // Ignore storage failures
  }
}

function splitIntoSections(text: string): AudioTrackSection[] {
  const cleaned = text.trim();
  if (!cleaned) return [];
  const paragraphs = cleaned
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const chunks: AudioTrackSection[] = [];
  for (const para of paragraphs) {
    if (para.length <= 260) {
      chunks.push({ text: para });
      continue;
    }
    // Split long paragraphs by sentence boundaries (Latin .!? or Khmer ។)
    const sentences = para.split(/(?<=[.!?។])\s*/).filter(Boolean);
    let buf = '';
    for (const s of sentences) {
      if ((buf + ' ' + s).trim().length > 260 && buf.trim()) {
        chunks.push({ text: buf.trim() });
        buf = s;
      } else {
        buf = buf ? `${buf} ${s}` : s;
      }
    }
    if (buf.trim()) chunks.push({ text: buf.trim() });
  }
  return chunks.length > 0 ? chunks : [{ text: cleaned }];
}

let activeAudioEl: HTMLAudioElement | null = null;
let sessionCounter = 0;

function stopActiveEngines() {
  sessionCounter++;
  if (activeAudioEl) {
    try {
      activeAudioEl.pause();
      activeAudioEl.src = '';
    } catch {
      // Ignore
    }
    activeAudioEl = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }
}

export const useAudioGuideStore = create<AudioGuideState>((set, get) => {
  const speakSectionAt = (
    track: AudioTrackInput,
    lang: 'en' | 'km',
    sectionIdx: number,
    mySession: number,
  ) => {
    const sections =
      lang === 'km'
        ? (track.sectionsKm && track.sectionsKm.length > 0
            ? track.sectionsKm
            : splitIntoSections(track.textKm))
        : (track.sectionsEn && track.sectionsEn.length > 0
            ? track.sectionsEn
            : splitIntoSections(track.textEn));

    if (sectionIdx < 0 || sectionIdx >= sections.length) {
      // Advance queue if present
      const q = get().queue;
      if (q.length > 0) {
        const [nextTrack, ...rest] = q;
        set({ queue: rest });
        get().playTrack(nextTrack, lang, 0);
      } else {
        set({ status: 'idle', activeSectionIndex: 0, playbackSource: 'none' });
      }
      return;
    }

    const { voices, selectedVoiceURI, rate, volume } = get();
    const utter = new SpeechSynthesisUtterance(sections[sectionIdx].text);
    utter.lang = lang === 'km' ? 'km-KH' : 'en-US';
    utter.rate = rate;
    utter.volume = volume;

    const preferredVoice =
      voices.find(
        (v) =>
          v.voiceURI === selectedVoiceURI &&
          v.lang.toLowerCase().startsWith(lang === 'km' ? 'km' : 'en'),
      ) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(lang === 'km' ? 'km' : 'en'));

    if (preferredVoice) utter.voice = preferredVoice;

    utter.onstart = () => {
      if (mySession !== sessionCounter) return;
      set({
        status: 'playing',
        playbackSource: 'speech-synthesis',
        activeSectionIndex: sectionIdx,
        totalSections: sections.length,
        errorMessage: null,
      });
    };

    utter.onend = () => {
      if (mySession !== sessionCounter) return;
      if (sectionIdx + 1 < sections.length) {
        speakSectionAt(track, lang, sectionIdx + 1, mySession);
      } else {
        const q = get().queue;
        if (q.length > 0) {
          const [nextTrack, ...rest] = q;
          set({ queue: rest });
          get().playTrack(nextTrack, lang, 0);
        } else {
          set({ status: 'idle', activeSectionIndex: 0, playbackSource: 'none' });
        }
      }
    };

    utter.onerror = (ev) => {
      if (mySession !== sessionCounter) return;
      if (ev.error === 'canceled' || ev.error === 'interrupted') return;
      set({
        status: 'error',
        errorMessage:
          lang === 'km'
            ? 'មិនអាចចាក់សំឡេងអានភាសាខ្មែរបានទេ។ សូមពិនិត្យសំឡេងប្រព័ន្ធ ឬប្តូរទៅភាសាអង់គ្លេស។'
            : `Speech synthesis error (${ev.error || 'unavailable'}).`,
      });
    };

    window.speechSynthesis.speak(utter);
  };

  return {
    supported: typeof window !== 'undefined' && ('speechSynthesis' in window || 'Audio' in window),
    manifestLoaded: false,
    prerecordedAssets: [],
    voices: [],
    hasKhmerVoice: false,

    currentTrack: null,
    queue: [],
    audioLang: 'en',
    playbackSource: 'none',
    status: 'idle',
    errorMessage: null,

    rate: 1.0,
    volume: 1.0,
    selectedVoiceURI: '',
    activeSectionIndex: 0,
    totalSections: 0,
    currentTimeSec: 0,
    durationSec: 0,

    expanded: false,
    autoScroll: true,
    recentlyListened: typeof window !== 'undefined' ? loadRecentAudio() : [],

    init: () => {
      if (typeof window === 'undefined') return;
      if ('speechSynthesis' in window) {
        const refreshVoices = () => {
          const list = window.speechSynthesis.getVoices();
          const hasKm = list.some(
            (v) => v.lang.toLowerCase().startsWith('km') || v.name.toLowerCase().includes('khmer'),
          );
          set({ voices: list, hasKhmerVoice: hasKm });
        };
        refreshVoices();
        window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
      }

      if (!get().manifestLoaded) {
        fetch('/audio/manifest.json')
          .then((r) => (r.ok ? r.json() : null))
          .then((data) => {
            if (data && Array.isArray(data.assets)) {
              set({ prerecordedAssets: data.assets, manifestLoaded: true });
            } else {
              set({ manifestLoaded: true });
            }
          })
          .catch(() => set({ manifestLoaded: true }));
      }
    },

    hasPrerecordedFor: (articleId, lang) => {
      return get().prerecordedAssets.find((a) => a.articleId === articleId && a.lang === lang);
    },

    playTrack: (track, requestedLang, startSection = 0) => {
      stopActiveEngines();
      const mySession = sessionCounter;
      const lang = requestedLang ?? get().audioLang;

      // Record listening history
      const entry: RecentListeningEntry = {
        articleId: track.articleId,
        titleEn: track.titleEn,
        titleKm: track.titleKm,
        lang,
        listenedAt: new Date().toISOString(),
        routePath: track.routePath,
      };
      const nextRecent = [
        entry,
        ...get().recentlyListened.filter((r) => r.articleId !== track.articleId),
      ].slice(0, 15);
      saveRecentAudio(nextRecent);

      // 1. Check verified prerecorded static audio asset first
      const prerecorded = get().hasPrerecordedFor(track.articleId, lang);
      if (prerecorded) {
        const audio = new Audio(prerecorded.src);
        audio.playbackRate = get().rate;
        audio.volume = get().volume;
        activeAudioEl = audio;

        set({
          currentTrack: track,
          audioLang: lang,
          playbackSource: 'prerecorded',
          status: 'playing',
          errorMessage: null,
          activeSectionIndex: 0,
          totalSections: 1,
          currentTimeSec: 0,
          durationSec: prerecorded.durationSec ?? 0,
          recentlyListened: nextRecent,
        });

        audio.ontimeupdate = () => {
          if (mySession !== sessionCounter) return;
          set({
            currentTimeSec: audio.currentTime,
            durationSec: Number.isFinite(audio.duration) ? audio.duration : get().durationSec,
          });
        };
        audio.onended = () => {
          if (mySession !== sessionCounter) return;
          const q = get().queue;
          if (q.length > 0) {
            const [nextTrack, ...rest] = q;
            set({ queue: rest });
            get().playTrack(nextTrack, lang, 0);
          } else {
            set({ status: 'idle', currentTimeSec: 0 });
          }
        };
        audio.onerror = () => {
          if (mySession !== sessionCounter) return;
          set({
            status: 'error',
            errorMessage:
              lang === 'km'
                ? 'មិនអាចផ្ទុកឯកសារសំឡេងបានទេ។'
                : 'Unable to load prerecorded audio file.',
          });
        };

        void audio.play().catch(() => {
          if (mySession !== sessionCounter) return;
          set({
            status: 'error',
            errorMessage:
              lang === 'km'
                ? 'កម្មវិធីរុករកបានទប់ស្កាត់ការចាក់សំឡេង។ សូមចុចម្តងទៀត។'
                : 'Playback was blocked by browser audio policy. Click Play again.',
          });
        });
        return;
      }

      // 2. Fallback to Browser Web Speech Synthesis (honest Khmer availability check — NEVER silently substitute English!)
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        set({
          currentTrack: track,
          audioLang: lang,
          playbackSource: 'none',
          status: 'error',
          errorMessage: 'Web Speech Synthesis is not supported in this browser.',
          recentlyListened: nextRecent,
        });
        return;
      }

      if (lang === 'km' && !get().hasKhmerVoice) {
        set({
          currentTrack: track,
          audioLang: lang,
          playbackSource: 'none',
          status: 'error',
          errorMessage:
            'កម្មវិធីរុករក ឬប្រព័ន្ធប្រតិបត្តិការនេះមិនទាន់មានសំឡេងភាសាខ្មែរ (km-KH) និងមិនទាន់មានឯកសារសំឡេងថតទុកទេ។ សូមប្តូរទៅស្តាប់ជាភាសាអង់គ្លេស ឬដំឡើងសំឡេងខ្មែរក្នុងប្រព័ន្ធ។',
          recentlyListened: nextRecent,
        });
        return;
      }

      const sections =
        lang === 'km'
          ? (track.sectionsKm && track.sectionsKm.length > 0
              ? track.sectionsKm
              : splitIntoSections(track.textKm))
          : (track.sectionsEn && track.sectionsEn.length > 0
              ? track.sectionsEn
              : splitIntoSections(track.textEn));

      set({
        currentTrack: track,
        audioLang: lang,
        playbackSource: 'speech-synthesis',
        status: 'playing',
        errorMessage: null,
        activeSectionIndex: startSection,
        totalSections: sections.length,
        currentTimeSec: 0,
        durationSec: 0,
        recentlyListened: nextRecent,
      });

      speakSectionAt(track, lang, startSection, mySession);
    },

    enqueueTrack: (track) =>
      set((s) => ({
        queue: s.queue.some((q) => q.articleId === track.articleId) ? s.queue : [...s.queue, track],
      })),

    removeFromQueue: (articleId) =>
      set((s) => ({ queue: s.queue.filter((q) => q.articleId !== articleId) })),

    pause: () => {
      const { playbackSource, status } = get();
      if (status !== 'playing') return;
      if (playbackSource === 'prerecorded' && activeAudioEl) {
        activeAudioEl.pause();
        set({ status: 'paused' });
      } else if (playbackSource === 'speech-synthesis' && 'speechSynthesis' in window) {
        window.speechSynthesis.pause();
        set({ status: 'paused' });
      }
    },

    resume: () => {
      const { playbackSource, status, currentTrack, audioLang, activeSectionIndex } = get();
      if (status !== 'paused') return;
      if (playbackSource === 'prerecorded' && activeAudioEl) {
        void activeAudioEl.play().catch(() => {});
        set({ status: 'playing' });
      } else if (playbackSource === 'speech-synthesis' && 'speechSynthesis' in window) {
        window.speechSynthesis.resume();
        set({ status: 'playing' });
      } else if (currentTrack) {
        get().playTrack(currentTrack, audioLang, activeSectionIndex);
      }
    },

    stop: () => {
      stopActiveEngines();
      set({
        status: 'idle',
        playbackSource: 'none',
        activeSectionIndex: 0,
        currentTimeSec: 0,
        errorMessage: null,
      });
    },

    nextSection: () => {
      const { currentTrack, audioLang, activeSectionIndex, totalSections } = get();
      if (!currentTrack) return;
      if (activeSectionIndex + 1 < totalSections) {
        get().playTrack(currentTrack, audioLang, activeSectionIndex + 1);
      } else {
        const q = get().queue;
        if (q.length > 0) {
          const [nextTrack, ...rest] = q;
          set({ queue: rest });
          get().playTrack(nextTrack, audioLang, 0);
        }
      }
    },

    prevSection: () => {
      const { currentTrack, audioLang, activeSectionIndex } = get();
      if (!currentTrack) return;
      const target = Math.max(0, activeSectionIndex - 1);
      get().playTrack(currentTrack, audioLang, target);
    },

    seekTo: (seconds) => {
      if (activeAudioEl && Number.isFinite(seconds)) {
        activeAudioEl.currentTime = Math.max(0, seconds);
        set({ currentTimeSec: activeAudioEl.currentTime });
      }
    },

    setAudioLang: (lang) => {
      const { currentTrack, status } = get();
      set({ audioLang: lang, errorMessage: null });
      if (currentTrack && (status === 'playing' || status === 'paused' || status === 'error')) {
        get().playTrack(currentTrack, lang, 0);
      }
    },

    setRate: (rate) => {
      set({ rate });
      if (activeAudioEl) activeAudioEl.playbackRate = rate;
      const { currentTrack, audioLang, activeSectionIndex, status, playbackSource } = get();
      if (currentTrack && status === 'playing' && playbackSource === 'speech-synthesis') {
        get().playTrack(currentTrack, audioLang, activeSectionIndex);
      }
    },

    setVolume: (volume) => {
      set({ volume });
      if (activeAudioEl) activeAudioEl.volume = volume;
    },

    setSelectedVoiceURI: (uri) => set({ selectedVoiceURI: uri }),
    setExpanded: (expanded) => set({ expanded }),
    setAutoScroll: (autoScroll) => set({ autoScroll }),
  };
});
