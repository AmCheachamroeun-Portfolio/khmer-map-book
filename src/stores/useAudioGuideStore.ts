import { create } from 'zustand';
import { resolveAudioUrl } from '@/services/mediaResolver';

export interface AudioTrackSection {
  id?: string;
  title?: string;
  text: string;
}

export interface AudioChapterTiming {
  id: string;
  title: string;
  startSec: number;
  endSec: number;
  durationSec: number;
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
  category?: string;
}

export interface PrerecordedAudioAsset {
  articleId: string;
  category?: string;
  lang: 'en' | 'km';
  voiceId: string;
  src: string;
  localPath?: string;
  remoteUrl?: string | null;
  durationSec?: number;
  format: string;
  bitrateKbps?: number;
  fileSizeBytes?: number;
  contentChecksum: string;
  contentVersion?: string;
  generatedAt: string;
  provider: string;
  pronunciationReviewed: boolean;
  pronunciationReviewStatus?: string;
  translationReviewStatus?: string;
  distributionRightsStatus?: string;
  chapters?: AudioChapterTiming[];
}

export interface RecentListeningEntry {
  articleId: string;
  titleEn: string;
  titleKm: string;
  lang: 'en' | 'km';
  listenedAt: string;
  routePath?: string;
  durationSec?: number;
  progressSec?: number;
}

interface AudioGuideState {
  supported: boolean;
  manifestLoaded: boolean;
  prerecordedAssets: PrerecordedAudioAsset[];
  voices: SpeechSynthesisVoice[];
  hasKhmerVoice: boolean;

  currentTrack: AudioTrackInput | null;
  activePrerecordedAsset: PrerecordedAudioAsset | null;
  queue: AudioTrackInput[];
  audioLang: 'en' | 'km';
  preferredVoices: { km: string; en: string };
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
  resumePositions: Record<string, number>;
  savedAudioIds: string[];
  activePronunciationId: string | null;
  sleepTimerMinutes: number | null;
  sleepTimerEndsAt: number | null;

  // Actions
  setSleepTimer: (minutes: number | null) => void;
  init: () => void;
  playTrack: (
    track: AudioTrackInput,
    lang?: 'en' | 'km',
    startSection?: number,
    overrideVoiceId?: string,
  ) => void;
  playPronunciation: (pronArticleId: string, fallbackKmText?: string) => void;
  enqueueTrack: (track: AudioTrackInput) => void;
  removeFromQueue: (articleId: string) => void;
  clearQueue: () => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  nextSection: () => void;
  prevSection: () => void;
  jumpToChapter: (chapterIndex: number) => void;
  seekTo: (seconds: number) => void;
  skipBy: (deltaSeconds: number) => void;
  setAudioLang: (lang: 'en' | 'km') => void;
  setPreferredVoice: (lang: 'en' | 'km', voiceId: string) => void;
  setRate: (rate: number) => void;
  setVolume: (volume: number) => void;
  setSelectedVoiceURI: (uri: string) => void;
  setExpanded: (expanded: boolean) => void;
  setAutoScroll: (enabled: boolean) => void;
  toggleSavedAudio: (articleId: string) => void;
  hasPrerecordedFor: (
    articleId: string,
    lang: 'en' | 'km',
    voiceId?: string,
  ) => PrerecordedAudioAsset | undefined;
  getPrerecordedVoicesFor: (articleId: string, lang: 'en' | 'km') => PrerecordedAudioAsset[];
}

const RECENT_AUDIO_KEY = 'khmer-map-book:recent-audio:v1';
const RESUME_AUDIO_KEY = 'khmer-map-book:audio-resume:v1';
const SAVED_AUDIO_KEY = 'khmer-map-book:saved-audio:v1';
const VOICE_PREFS_KEY = 'khmer-map-book:audio-voices:v1';

function loadJsonSafe<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveJsonSafe(key: string, value: unknown) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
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
let activePronEl: HTMLAudioElement | null = null;
let sleepTimerHandle: ReturnType<typeof setTimeout> | null = null;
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
  if (activePronEl) {
    try {
      activePronEl.pause();
      activePronEl.src = '';
    } catch {
      // Ignore
    }
    activePronEl = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }
}

function updateMediaSession(
  track: AudioTrackInput | null,
  lang: 'en' | 'km',
  state: 'playing' | 'paused' | 'none',
  handlers: {
    play: () => void;
    pause: () => void;
    stop: () => void;
    prev: () => void;
    next: () => void;
    seekBackward: () => void;
    seekForward: () => void;
  },
) {
  if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
  try {
    const ms = navigator.mediaSession;
    ms.playbackState = state;
    if (track && typeof MediaMetadata !== 'undefined') {
      ms.metadata = new MediaMetadata({
        title: lang === 'km' ? track.titleKm : track.titleEn,
        artist: 'Khmer Map Book · សៀវភៅផែនទីខ្មែរ',
        album: lang === 'km' ? 'មគ្គុទ្ទេសក៍សំឡេងភាសាខ្មែរ' : 'Cambodia Bilingual Audio Guide',
        artwork: [
          { src: '/brand/favicon-192.png', sizes: '192x192', type: 'image/png' },
        ],
      });
    }
    ms.setActionHandler('play', handlers.play);
    ms.setActionHandler('pause', handlers.pause);
    ms.setActionHandler('stop', handlers.stop);
    ms.setActionHandler('previoustrack', handlers.prev);
    ms.setActionHandler('nexttrack', handlers.next);
    ms.setActionHandler('seekbackward', handlers.seekBackward);
    ms.setActionHandler('seekforward', handlers.seekForward);
  } catch {
    // Ignore browsers with partial MediaSession support
  }
}

export const useAudioGuideStore = create<AudioGuideState>((set, get) => {
  const bindMediaSession = (track: AudioTrackInput | null, lang: 'en' | 'km', playbackState: 'playing' | 'paused' | 'none') => {
    updateMediaSession(track, lang, playbackState, {
      play: () => get().resume(),
      pause: () => get().pause(),
      stop: () => get().stop(),
      prev: () => get().prevSection(),
      next: () => get().nextSection(),
      seekBackward: () => get().skipBy(-15),
      seekForward: () => get().skipBy(15),
    });
  };

  const speakSectionAt = (
    track: AudioTrackInput,
    lang: 'en' | 'km',
    sectionIdx: number,
    mySession: number,
  ) => {
    const sections =
      lang === 'km'
        ? track.sectionsKm && track.sectionsKm.length > 0
          ? track.sectionsKm
          : splitIntoSections(track.textKm)
        : track.sectionsEn && track.sectionsEn.length > 0
          ? track.sectionsEn
          : splitIntoSections(track.textEn);

    if (sectionIdx < 0 || sectionIdx >= sections.length) {
      const q = get().queue;
      if (q.length > 0) {
        const [nextTrack, ...rest] = q;
        set({ queue: rest });
        get().playTrack(nextTrack, lang, 0);
      } else {
        set({ status: 'idle', activeSectionIndex: 0, playbackSource: 'none' });
        bindMediaSession(null, lang, 'none');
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
      bindMediaSession(track, lang, 'playing');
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
          bindMediaSession(null, lang, 'none');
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
    activePrerecordedAsset: null,
    queue: [],
    audioLang: 'en',
    preferredVoices: loadJsonSafe(VOICE_PREFS_KEY, {
      km: 'km-KH-SreymomNeural',
      en: 'en-US-AriaNeural',
    }),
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
    recentlyListened: loadJsonSafe<RecentListeningEntry[]>(RECENT_AUDIO_KEY, []).slice(0, 20),
    resumePositions: loadJsonSafe<Record<string, number>>(RESUME_AUDIO_KEY, {}),
    savedAudioIds: loadJsonSafe<string[]>(SAVED_AUDIO_KEY, []),
    activePronunciationId: null,
    sleepTimerMinutes: null,
    sleepTimerEndsAt: null,

    setSleepTimer: (minutes) => {
      if (sleepTimerHandle) {
        clearTimeout(sleepTimerHandle);
        sleepTimerHandle = null;
      }
      if (!minutes || minutes <= 0) {
        set({ sleepTimerMinutes: null, sleepTimerEndsAt: null });
        return;
      }
      const endsAt = Date.now() + minutes * 60 * 1000;
      set({ sleepTimerMinutes: minutes, sleepTimerEndsAt: endsAt });
      sleepTimerHandle = setTimeout(() => {
        sleepTimerHandle = null;
        get().pause();
        set({ sleepTimerMinutes: null, sleepTimerEndsAt: null });
      }, minutes * 60 * 1000);
    },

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

    getPrerecordedVoicesFor: (articleId, lang) => {
      return get().prerecordedAssets.filter((a) => a.articleId === articleId && a.lang === lang);
    },

    hasPrerecordedFor: (articleId, lang, voiceId) => {
      const matches = get().prerecordedAssets.filter(
        (a) => a.articleId === articleId && a.lang === lang,
      );
      if (matches.length === 0) return undefined;
      const targetVoice = voiceId ?? get().preferredVoices[lang];
      return matches.find((m) => m.voiceId === targetVoice) ?? matches[0];
    },

    playPronunciation: (pronArticleId, fallbackKmText) => {
      stopActiveEngines();
      const mySession = sessionCounter;
      const asset = get().hasPrerecordedFor(pronArticleId, 'km');
      if (asset) {
        const url = resolveAudioUrl(asset);
        const audio = new Audio(url);
        audio.volume = get().volume;
        activePronEl = audio;
        set({ activePronunciationId: pronArticleId });
        audio.onended = () => {
          if (mySession !== sessionCounter) return;
          set({ activePronunciationId: null });
        };
        audio.onerror = () => {
          if (mySession !== sessionCounter) return;
          set({ activePronunciationId: null });
        };
        void audio.play().catch(() => {
          if (mySession !== sessionCounter) return;
          set({ activePronunciationId: null });
        });
        return;
      }

      // Honest fallback: only speak via Web Speech if an actual Khmer voice exists
      if (
        fallbackKmText &&
        typeof window !== 'undefined' &&
        'speechSynthesis' in window &&
        get().hasKhmerVoice
      ) {
        const utter = new SpeechSynthesisUtterance(fallbackKmText);
        utter.lang = 'km-KH';
        const kmVoice = get().voices.find((v) => v.lang.toLowerCase().startsWith('km'));
        if (kmVoice) utter.voice = kmVoice;
        set({ activePronunciationId: pronArticleId });
        utter.onend = () => set({ activePronunciationId: null });
        utter.onerror = () => set({ activePronunciationId: null });
        window.speechSynthesis.speak(utter);
      }
    },

    playTrack: (track, requestedLang, startSection = 0, overrideVoiceId) => {
      stopActiveEngines();
      const mySession = sessionCounter;
      const lang = requestedLang ?? get().audioLang;
      const resumeKey = `${track.articleId}:${lang}`;

      const prerecorded = get().hasPrerecordedFor(track.articleId, lang, overrideVoiceId);

      // Record listening history
      const entry: RecentListeningEntry = {
        articleId: track.articleId,
        titleEn: track.titleEn,
        titleKm: track.titleKm,
        lang,
        listenedAt: new Date().toISOString(),
        routePath: track.routePath,
        durationSec: prerecorded?.durationSec,
        progressSec: get().resumePositions[resumeKey] ?? 0,
      };
      const nextRecent = [
        entry,
        ...get().recentlyListened.filter((r) => r.articleId !== track.articleId),
      ].slice(0, 20);
      saveJsonSafe(RECENT_AUDIO_KEY, nextRecent);

      // 1. Prefer verified prerecorded static audio asset
      if (prerecorded) {
        const resolvedUrl = resolveAudioUrl(prerecorded);
        const audio = new Audio(resolvedUrl);
        audio.playbackRate = get().rate;
        audio.volume = get().volume;
        activeAudioEl = audio;

        const chapters = prerecorded.chapters ?? [];
        const totalChapters = chapters.length > 0 ? chapters.length : 1;

        let initialTime = 0;
        if (startSection > 0 && chapters[startSection]) {
          initialTime = chapters[startSection].startSec;
        } else if (startSection === 0) {
          const savedPos = get().resumePositions[resumeKey] ?? 0;
          const dur = prerecorded.durationSec ?? 0;
          if (savedPos > 4 && (dur === 0 || savedPos < dur - 5)) {
            initialTime = savedPos;
          }
        }

        set({
          currentTrack: track,
          activePrerecordedAsset: prerecorded,
          activePronunciationId: null,
          audioLang: lang,
          playbackSource: 'prerecorded',
          status: 'playing',
          errorMessage: null,
          activeSectionIndex: startSection,
          totalSections: totalChapters,
          currentTimeSec: initialTime,
          durationSec: prerecorded.durationSec ?? 0,
          recentlyListened: nextRecent,
        });

        let lastSavedAt = 0;
        audio.onloadedmetadata = () => {
          if (mySession !== sessionCounter) return;
          if (initialTime > 0 && Number.isFinite(audio.duration) && initialTime < audio.duration - 2) {
            audio.currentTime = initialTime;
          }
          if (Number.isFinite(audio.duration)) {
            set({ durationSec: audio.duration });
          }
        };

        audio.ontimeupdate = () => {
          if (mySession !== sessionCounter) return;
          const t = audio.currentTime;
          let chIdx = get().activeSectionIndex;
          if (chapters.length > 0) {
            const found = chapters.findIndex((c) => t >= c.startSec && t < c.endSec);
            if (found >= 0) chIdx = found;
          }
          set({
            currentTimeSec: t,
            activeSectionIndex: chIdx,
            durationSec: Number.isFinite(audio.duration) ? audio.duration : get().durationSec,
          });
          // Throttle resume persistence every 3 seconds
          if (Math.abs(t - lastSavedAt) >= 3) {
            lastSavedAt = t;
            const nextPos = { ...get().resumePositions, [resumeKey]: Math.floor(t) };
            set({ resumePositions: nextPos });
            saveJsonSafe(RESUME_AUDIO_KEY, nextPos);
          }
        };

        audio.onended = () => {
          if (mySession !== sessionCounter) return;
          // Clear resume position on completion
          const nextPos = { ...get().resumePositions };
          delete nextPos[resumeKey];
          set({ resumePositions: nextPos });
          saveJsonSafe(RESUME_AUDIO_KEY, nextPos);

          const q = get().queue;
          if (q.length > 0) {
            const [nextTrack, ...rest] = q;
            set({ queue: rest });
            get().playTrack(nextTrack, lang, 0);
          } else {
            set({ status: 'idle', currentTimeSec: 0, activeSectionIndex: 0 });
            bindMediaSession(null, lang, 'none');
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
          bindMediaSession(track, lang, 'none');
        };

        bindMediaSession(track, lang, 'playing');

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

      // 2. Fallback to Browser Web Speech Synthesis (NEVER silently substitute English for Khmer!)
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        set({
          currentTrack: track,
          activePrerecordedAsset: null,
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
          activePrerecordedAsset: null,
          audioLang: lang,
          playbackSource: 'none',
          status: 'error',
          errorMessage:
            'អត្ថបទនេះមិនទាន់មានឯកសារសំឡេងខ្មែរថតទុក និងកម្មវិធីរុករកមិនមានសំឡេងប្រព័ន្ធ (km-KH) ទេ។ សូមប្តូរទៅស្តាប់ជាភាសាអង់គ្លេស។',
          recentlyListened: nextRecent,
        });
        return;
      }

      const sections =
        lang === 'km'
          ? track.sectionsKm && track.sectionsKm.length > 0
            ? track.sectionsKm
            : splitIntoSections(track.textKm)
          : track.sectionsEn && track.sectionsEn.length > 0
            ? track.sectionsEn
            : splitIntoSections(track.textEn);

      set({
        currentTrack: track,
        activePrerecordedAsset: null,
        activePronunciationId: null,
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

    clearQueue: () => set({ queue: [] }),

    pause: () => {
      const { playbackSource, status, currentTrack, audioLang } = get();
      if (status !== 'playing') return;
      if (playbackSource === 'prerecorded' && activeAudioEl) {
        activeAudioEl.pause();
        set({ status: 'paused' });
        bindMediaSession(currentTrack, audioLang, 'paused');
      } else if (playbackSource === 'speech-synthesis' && 'speechSynthesis' in window) {
        window.speechSynthesis.pause();
        set({ status: 'paused' });
        bindMediaSession(currentTrack, audioLang, 'paused');
      }
    },

    resume: () => {
      const { playbackSource, status, currentTrack, audioLang, activeSectionIndex } = get();
      if (status !== 'paused') return;
      if (playbackSource === 'prerecorded' && activeAudioEl) {
        void activeAudioEl.play().catch(() => {});
        set({ status: 'playing' });
        bindMediaSession(currentTrack, audioLang, 'playing');
      } else if (playbackSource === 'speech-synthesis' && 'speechSynthesis' in window) {
        window.speechSynthesis.resume();
        set({ status: 'playing' });
        bindMediaSession(currentTrack, audioLang, 'playing');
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
        activePronunciationId: null,
        errorMessage: null,
      });
      bindMediaSession(null, get().audioLang, 'none');
    },

    jumpToChapter: (chapterIndex) => {
      const { playbackSource, activePrerecordedAsset, currentTrack, audioLang } = get();
      if (!currentTrack) return;
      if (playbackSource === 'prerecorded' && activeAudioEl && activePrerecordedAsset?.chapters?.[chapterIndex]) {
        const ch = activePrerecordedAsset.chapters[chapterIndex];
        activeAudioEl.currentTime = ch.startSec;
        set({ currentTimeSec: ch.startSec, activeSectionIndex: chapterIndex });
        if (get().status === 'paused') get().resume();
      } else {
        get().playTrack(currentTrack, audioLang, chapterIndex);
      }
    },

    nextSection: () => {
      const { currentTrack, audioLang, activeSectionIndex, totalSections, playbackSource, activePrerecordedAsset } = get();
      if (!currentTrack) return;
      if (playbackSource === 'prerecorded' && activePrerecordedAsset?.chapters && activeSectionIndex + 1 < activePrerecordedAsset.chapters.length) {
        get().jumpToChapter(activeSectionIndex + 1);
        return;
      }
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
      const { currentTrack, audioLang, activeSectionIndex, playbackSource, activePrerecordedAsset } = get();
      if (!currentTrack) return;
      if (playbackSource === 'prerecorded' && activePrerecordedAsset?.chapters && activeSectionIndex > 0) {
        get().jumpToChapter(activeSectionIndex - 1);
        return;
      }
      const target = Math.max(0, activeSectionIndex - 1);
      get().playTrack(currentTrack, audioLang, target);
    },

    seekTo: (seconds) => {
      if (activeAudioEl && Number.isFinite(seconds)) {
        const clamped = Math.max(0, Math.min(seconds, Number.isFinite(activeAudioEl.duration) ? activeAudioEl.duration : seconds));
        activeAudioEl.currentTime = clamped;
        set({ currentTimeSec: clamped });
      }
    },

    skipBy: (deltaSeconds) => {
      if (activeAudioEl && Number.isFinite(activeAudioEl.currentTime)) {
        get().seekTo(activeAudioEl.currentTime + deltaSeconds);
      }
    },

    setAudioLang: (lang) => {
      const { currentTrack, status } = get();
      set({ audioLang: lang, errorMessage: null });
      if (currentTrack && (status === 'playing' || status === 'paused' || status === 'error')) {
        get().playTrack(currentTrack, lang, 0);
      }
    },

    setPreferredVoice: (lang, voiceId) => {
      const next = { ...get().preferredVoices, [lang]: voiceId };
      set({ preferredVoices: next });
      saveJsonSafe(VOICE_PREFS_KEY, next);
      const { currentTrack, audioLang, status } = get();
      if (currentTrack && audioLang === lang && (status === 'playing' || status === 'paused')) {
        get().playTrack(currentTrack, lang, 0, voiceId);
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
      if (activePronEl) activePronEl.volume = volume;
    },

    setSelectedVoiceURI: (uri) => set({ selectedVoiceURI: uri }),
    setExpanded: (expanded) => set({ expanded }),
    setAutoScroll: (autoScroll) => set({ autoScroll }),

    toggleSavedAudio: (articleId) => {
      const cur = get().savedAudioIds;
      const next = cur.includes(articleId)
        ? cur.filter((x) => x !== articleId)
        : [articleId, ...cur];
      set({ savedAudioIds: next });
      saveJsonSafe(SAVED_AUDIO_KEY, next);
    },
  };
});
