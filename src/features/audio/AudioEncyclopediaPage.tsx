import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  Headphones,
  ListPlus,
  Moon,
  Pause,
  Play,
  Volume2,
} from 'lucide-react';
import { EditorialNavHeader } from '@/components/EditorialNavHeader';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { ANCIENT_CAPITALS } from '@/data/ancient-capitals';
import { CAMBODIA_OVERVIEW } from '@/data/country';
import { CULTURAL_ARTICLES } from '@/data/culture-and-unesco';
import { HISTORICAL_FIGURES } from '@/data/historical-figures';
import { HISTORICAL_PERIODS } from '@/data/historical-periods';
import { LANDMARKS } from '@/data/landmarks';
import { DIGITAL_LIBRARY_CATALOG } from '@/data/library/catalog';
import { getLandmarkPhotos, getProvincePhotos } from '@/data/media';
import { PHYSICAL_FEATURES } from '@/data/physical-geography';
import { PROVINCES } from '@/data/provinces';
import { STORY_MAPS } from '@/data/stories';
import { AUDIO_OFFLINE_CACHE, cacheAudioForOffline } from '@/services/audioCache';
import { resolveAudioUrl } from '@/services/mediaResolver';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { useAudioGuideStore, type AudioTrackInput } from '@/stores/useAudioGuideStore';
import { cn } from '@/utils/cn';
import { formatAudioDuration, tText } from '@/utils/format';

type AudioBrowseTab =
  | 'audiobooks'
  | 'all'
  | 'provinces'
  | 'temples'
  | 'geography'
  | 'history'
  | 'stories'
  | 'pronunciation'
  | 'saved';

interface AudioCatalogItem extends AudioTrackInput {
  browseCategory: Exclude<AudioBrowseTab, 'audiobooks' | 'all' | 'pronunciation' | 'saved'>;
}

function getBookCover(
  coverPhotoEntity?: { scope: 'provinces' | 'landmarks'; entityId: string },
): string | null {
  if (!coverPhotoEntity) return null;
  const list =
    coverPhotoEntity.scope === 'landmarks'
      ? getLandmarkPhotos(coverPhotoEntity.entityId)
      : getProvincePhotos(coverPhotoEntity.entityId);
  return list[0] ? list[0].src : null;
}

function buildAudioItems(): AudioCatalogItem[] {
  const list: AudioCatalogItem[] = [
    {
      articleId: 'country:cambodia',
      browseCategory: 'provinces',
      titleEn: CAMBODIA_OVERVIEW.name.en,
      titleKm: CAMBODIA_OVERVIEW.name.km,
      textEn: CAMBODIA_OVERVIEW.overview.en,
      textKm: CAMBODIA_OVERVIEW.overview.km,
      routePath: '/',
    },
  ];

  for (const p of PROVINCES) {
    list.push({
      articleId: `province:${p.id}`,
      browseCategory: 'provinces',
      titleEn: p.name.en,
      titleKm: p.name.km,
      textEn: `${p.name.en}. ${p.overview.en} ${p.historyAndCulture.summary.en}`,
      textKm: `${p.name.km}។ ${p.overview.km} ${p.historyAndCulture.summary.km}`,
      routePath: `/province/${p.id}`,
    });
  }

  for (const l of LANDMARKS) {
    list.push({
      articleId: `landmark:${l.id}`,
      browseCategory: 'temples',
      titleEn: l.name.en,
      titleKm: l.name.km,
      textEn: `${l.name.en}. ${l.summary.en} ${l.history.en}`,
      textKm: `${l.name.km}។ ${l.summary.km} ${l.history.km}`,
      routePath: `/landmark/${l.id}`,
    });
  }

  for (const pf of PHYSICAL_FEATURES) {
    list.push({
      articleId: `physical:${pf.id}`,
      browseCategory: 'geography',
      titleEn: pf.name.en,
      titleKm: pf.name.km,
      textEn: `${pf.name.en}. ${pf.summary.en} ${pf.environmentalSignificance.en}`,
      textKm: `${pf.name.km}។ ${pf.summary.km} ${pf.environmentalSignificance.km}`,
      routePath: '/geography',
    });
  }

  for (const hp of HISTORICAL_PERIODS) {
    list.push({
      articleId: `period:${hp.id}`,
      browseCategory: 'history',
      titleEn: hp.name.en,
      titleKm: hp.name.km,
      textEn: `${hp.name.en}. ${hp.summary.en}`,
      textKm: `${hp.name.km}។ ${hp.summary.km}`,
      routePath: '/history',
    });
  }

  for (const fig of HISTORICAL_FIGURES) {
    list.push({
      articleId: `figure:${fig.id}`,
      browseCategory: 'history',
      titleEn: fig.name.en,
      titleKm: fig.name.km,
      textEn: `${fig.name.en}. ${fig.biography.en}`,
      textKm: `${fig.name.km}។ ${fig.biography.km}`,
      routePath: '/history',
    });
  }

  for (const cap of ANCIENT_CAPITALS) {
    list.push({
      articleId: `capital:${cap.id}`,
      browseCategory: 'history',
      titleEn: cap.name.en,
      titleKm: cap.name.km,
      textEn: `${cap.name.en}. ${cap.summary.en}`,
      textKm: `${cap.name.km}។ ${cap.summary.km}`,
      routePath: '/history',
    });
  }

  for (const cul of CULTURAL_ARTICLES) {
    list.push({
      articleId: `culture:${cul.id}`,
      browseCategory: 'history',
      titleEn: cul.title.en,
      titleKm: cul.title.km,
      textEn: `${cul.title.en}. ${cul.summary.en} ${cul.details.en}`,
      textKm: `${cul.title.km}។ ${cul.summary.km} ${cul.details.km}`,
      routePath: '/history',
    });
  }

  for (const st of STORY_MAPS) {
    list.push({
      articleId: `story:${st.id}`,
      browseCategory: 'stories',
      titleEn: st.title.en,
      titleKm: st.title.km,
      textEn: `${st.title.en}. ${st.summary.en}`,
      textKm: `${st.title.km}។ ${st.summary.km}`,
      routePath: `/stories/${st.id}`,
    });
  }

  return list;
}

export function AudioEncyclopediaPage() {
  useDocumentMeta();
  const language = useAtlasStore((s) => s.language);

  const init = useAudioGuideStore((s) => s.init);
  const prerecordedAssets = useAudioGuideStore((s) => s.prerecordedAssets);
  const currentTrack = useAudioGuideStore((s) => s.currentTrack);
  const status = useAudioGuideStore((s) => s.status);
  const audioLang = useAudioGuideStore((s) => s.audioLang);
  const recentlyListened = useAudioGuideStore((s) => s.recentlyListened);
  const resumePositions = useAudioGuideStore((s) => s.resumePositions);
  const savedAudioIds = useAudioGuideStore((s) => s.savedAudioIds);
  const activePronunciationId = useAudioGuideStore((s) => s.activePronunciationId);
  const sleepTimerMinutes = useAudioGuideStore((s) => s.sleepTimerMinutes);

  const playTrack = useAudioGuideStore((s) => s.playTrack);
  const enqueueTrack = useAudioGuideStore((s) => s.enqueueTrack);
  const pause = useAudioGuideStore((s) => s.pause);
  const resume = useAudioGuideStore((s) => s.resume);
  const jumpToChapter = useAudioGuideStore((s) => s.jumpToChapter);
  const toggleSavedAudio = useAudioGuideStore((s) => s.toggleSavedAudio);
  const hasPrerecordedFor = useAudioGuideStore((s) => s.hasPrerecordedFor);
  const playPronunciation = useAudioGuideStore((s) => s.playPronunciation);
  const setSleepTimer = useAudioGuideStore((s) => s.setSleepTimer);

  const [tab, setTab] = useState<AudioBrowseTab>('audiobooks');
  const narrationPreference = useAudioGuideStore((s) => s.narrationPreference);
  const setNarrationPreference = useAudioGuideStore((s) => s.setNarrationPreference);
  const hasKhmerVoice = useAudioGuideStore((s) => s.hasKhmerVoice);
  const listenLang = narrationPreference ?? language;
  const speechAvailable = listenLang === 'en' || hasKhmerVoice;
  const [onlyPrerecorded, setOnlyPrerecorded] = useState(false);
  const [expandedBookId, setExpandedBookId] = useState<string | null>('book-angkor-wat');
  const [cachedUrls, setCachedUrls] = useState<Set<string>>(new Set());

  useEffect(() => {
    init();
    if (typeof caches !== 'undefined') {
      void caches
        .open(AUDIO_OFFLINE_CACHE)
        .then((c) => c.keys())
        .then((keys) => setCachedUrls(new Set(keys.map((k) => k.url))))
        .catch(() => {});
    }
  }, [init]);

  const allItems = useMemo(() => buildAudioItems(), []);
  const itemById = useMemo(() => {
    const map = new Map<string, AudioTrackInput>(allItems.map((i) => [i.articleId, i]));
    for (const b of DIGITAL_LIBRARY_CATALOG) {
      map.set(`book:${b.id}`, {
        articleId: `book:${b.id}`,
        titleEn: b.title.en,
        titleKm: b.title.km,
        textEn: `${b.title.en}. ${b.summary.en}`,
        textKm: `${b.title.km}។ ${b.summary.km}`,
        routePath: `/library/${b.id}`,
        category: 'books',
      });
    }
    return map;
  }, [allItems]);

  const kmNarrationAssets = useMemo(
    () => prerecordedAssets.filter((a) => a.lang === 'km' && a.category !== 'pronunciation'),
    [prerecordedAssets],
  );
  const enNarrationAssets = useMemo(
    () => prerecordedAssets.filter((a) => a.lang === 'en' && a.category !== 'pronunciation'),
    [prerecordedAssets],
  );
  const kmPronCount = useMemo(
    () => prerecordedAssets.filter((a) => a.category === 'pronunciation').length,
    [prerecordedAssets],
  );
  const totalNarrationSec = useMemo(
    () =>
      prerecordedAssets
        .filter((a) => a.category !== 'pronunciation')
        .reduce((sum, a) => sum + (a.durationSec ?? 0), 0),
    [prerecordedAssets],
  );

  const pronunciationItems = useMemo(() => {
    const rows: { id: string; group: string; nameEn: string; nameKm: string }[] = [];
    for (const p of PROVINCES) {
      rows.push({
        id: `pronunciation:province:${p.id}`,
        group: language === 'km' ? 'រាជធានី និងខេត្ត' : 'Provinces & Capital',
        nameEn: p.name.en,
        nameKm: p.name.km,
      });
    }
    for (const pf of PHYSICAL_FEATURES) {
      rows.push({
        id: `pronunciation:physical:${pf.id}`,
        group: language === 'km' ? 'ទន្លេ ភ្នំ និងធម្មជាតិ' : 'Rivers, Mountains & Nature',
        nameEn: pf.name.en,
        nameKm: pf.name.km,
      });
    }
    for (const cap of ANCIENT_CAPITALS) {
      rows.push({
        id: `pronunciation:capital:${cap.id}`,
        group: language === 'km' ? 'រាជធានីបុរាណ' : 'Ancient Capitals',
        nameEn: cap.name.en,
        nameKm: cap.name.km,
      });
    }
    for (const l of LANDMARKS) {
      if (prerecordedAssets.some((a) => a.articleId === `pronunciation:landmark:${l.id}` && a.lang === 'km')) {
        rows.push({
          id: `pronunciation:landmark:${l.id}`,
          group: language === 'km' ? 'ប្រាសាទ និងទីតាំងសំខាន់ៗ' : 'Major Temples & Landmarks',
          nameEn: l.name.en,
          nameKm: l.name.km,
        });
      }
    }
    return rows;
  }, [language, prerecordedAssets]);

  const filteredItems = useMemo(() => {
    let list = allItems;
    if (tab === 'saved') {
      list = list.filter((i) => savedAudioIds.includes(i.articleId));
    } else if (tab !== 'all' && tab !== 'pronunciation' && tab !== 'audiobooks') {
      list = list.filter((i) => i.browseCategory === tab);
    }
    if (onlyPrerecorded) {
      list = list.filter((i) =>
        prerecordedAssets.some((a) => a.articleId === i.articleId && a.lang === listenLang),
      );
    }
    return list;
  }, [allItems, tab, savedAudioIds, onlyPrerecorded, listenLang, prerecordedAssets]);

  const continueListeningItems = useMemo(() => {
    return Object.entries(resumePositions)
      .filter(([, sec]) => sec > 4)
      .map(([key, sec]) => {
        const lastColon = key.lastIndexOf(':');
        const aid = key.slice(0, lastColon);
        const lang = key.slice(lastColon + 1) as 'en' | 'km';
        const item = itemById.get(aid);
        return item ? { item, lang, sec } : null;
      })
      .filter(Boolean) as { item: AudioTrackInput; lang: 'en' | 'km'; sec: number }[];
  }, [resumePositions, itemById]);

  const cacheOffline = async (articleId: string) => {
    const asset = hasPrerecordedFor(articleId, listenLang);
    if (!asset || typeof caches === 'undefined') return;
    const url = resolveAudioUrl(asset);
    try {
      await cacheAudioForOffline(url);
      setCachedUrls((prev) => new Set([...prev, new URL(url, location.href).href]));
    } catch {
      // Ignore cache failure
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] pb-28 text-[var(--text-primary)]">
      <EditorialNavHeader />

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-7 sm:px-6">
        {/* Hero */}
        <section className="space-y-4 border-b border-[var(--border-subtle)] pb-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--accent-bronze)]">
                <Headphones className="h-3.5 w-3.5" />
                {language === 'km' ? 'បណ្ណាល័យសៀវភៅសំឡេងខ្មែរ' : 'Khmer Audiobook Library & Pronunciation Guide'}
              </div>
              <h1 className="font-editorial text-2xl font-semibold tracking-tight sm:text-3xl">
                {language === 'km'
                  ? 'ស្តាប់សៀវភៅប្រវត្តិសាស្ត្រ ប្រាសាទ និងភូមិសាស្ត្រកម្ពុជា'
                  : 'Chapter-Based Cambodian Audiobooks & Neural Narration'}
              </h1>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {language === 'km'
                  ? 'ស្តាប់សៀវភៅប្រវត្តិសាស្ត្រខ្មែរតាមជំពូក (km-KH-SreymomNeural / en-US-AriaNeural) អានអត្ថបទស្របគ្នា កំណត់ម៉ោងបិទស្វ័យប្រវត្តិ ឬទាញយកស្តាប់ក្រៅបណ្ដាញ។'
                  : 'Long-form chaptered Khmer and English audiobooks synced with the Digital Library, plus provincial audio tours and a Khmer place-name pronunciation dictionary.'}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-xs lg:shrink-0">
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2">
                <div className="font-editorial text-lg font-semibold tabular-nums">
                  {kmNarrationAssets.length + enNarrationAssets.length}
                </div>
                <div className="text-[10px] text-[var(--text-muted)]">
                  {language === 'km' ? 'ឯកសារអធិប្បាយ' : 'Neural Tracks'}
                </div>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2">
                <div className="font-editorial text-lg font-semibold tabular-nums">
                  {Math.round(totalNarrationSec / 60)}m
                </div>
                <div className="text-[10px] text-[var(--text-muted)]">
                  {language === 'km' ? 'រយៈពេលសរុប' : 'Verified Audio'}
                </div>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2">
                <div className="font-editorial text-lg font-semibold tabular-nums">
                  {kmPronCount}
                </div>
                <div className="text-[10px] text-[var(--text-muted)]">
                  {language === 'km' ? 'ការបញ្ចេញសំឡេង' : 'Pronunciations'}
                </div>
              </div>
            </div>
          </div>

          {/* Playback Language & Sleep Timer Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-[var(--text-secondary)]">
                {language === 'km' ? 'ភាសាស្តាប់៖' : 'Narration language:'}
              </span>
              <div className="flex overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setNarrationPreference('km')}
                  className={cn(
                    'rounded-md px-2.5 py-1 font-khmer',
                    listenLang === 'km'
                      ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                      : 'text-[var(--text-secondary)]',
                  )}
                >
                  ខ្មែរ
                </button>
                <button
                  type="button"
                  onClick={() => setNarrationPreference('en')}
                  className={cn(
                    'rounded-md px-2.5 py-1',
                    listenLang === 'en'
                      ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                      : 'text-[var(--text-secondary)]',
                  )}
                >
                  English
                </button>
              </div>
            </div>

            {/* Sleep Timer */}
            <div className="flex items-center gap-1.5 text-xs">
              <Moon className="h-3.5 w-3.5 text-[var(--accent-bronze)]" />
              <span className="text-[var(--text-secondary)]">
                {language === 'km' ? 'ម៉ោងបិទ៖' : 'Sleep timer:'}
              </span>
              {([null, 15, 30, 45, 60] as const).map((mins) => (
                <button
                  key={String(mins)}
                  type="button"
                  onClick={() => setSleepTimer(mins)}
                  className={cn(
                    'rounded-md border px-2 py-1 text-[11px] font-medium transition',
                    sleepTimerMinutes === mins
                      ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
                  )}
                >
                  {mins === null ? (language === 'km' ? 'បិទ' : 'Off') : `${mins}m`}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Continue Listening */}
        {continueListeningItems.length > 0 && (
          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              <Clock className="h-3.5 w-3.5" />
              {language === 'km' ? 'បន្តការស្តាប់' : 'Continue Listening'}
            </h2>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {continueListeningItems.slice(0, 3).map(({ item, lang, sec }) => (
                <button
                  key={`${item.articleId}:${lang}`}
                  type="button"
                  onClick={() => playTrack(item, lang, 0)}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-left transition hover:border-[var(--accent-bronze)]"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">
                      {lang === 'km' ? item.titleKm : item.titleEn}
                    </div>
                    <div className="text-xs text-[var(--text-secondary)] tabular-nums">
                      {language === 'km' ? 'បន្តពី' : 'Resume at'} {formatAudioDuration(sec)} · {lang.toUpperCase()}
                    </div>
                  </div>
                  <Play className="h-4 w-4 shrink-0 text-[var(--accent-forest)]" />
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Section Tabs */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['audiobooks', `Audiobooks (${DIGITAL_LIBRARY_CATALOG.length})`, `សៀវភៅសំឡេង (${DIGITAL_LIBRARY_CATALOG.length})`],
                  ['provinces', 'Provinces (25)', 'រាជធានី-ខេត្ត'],
                  ['temples', 'Temples', 'ប្រាសាទ'],
                  ['geography', 'Geography', 'ភូមិសាស្ត្រ'],
                  ['history', 'History', 'ប្រវត្តិសាស្ត្រ'],
                  ['stories', 'Story Maps', 'រឿងរ៉ាវផែនទី'],
                  ['pronunciation', 'Pronunciation', 'ការបញ្ចេញសំឡេង'],
                  ['saved', `Saved (${savedAudioIds.length})`, `បានរក្សាទុក (${savedAudioIds.length})`],
                  ['all', 'All Tracks', 'ទាំងអស់'],
                ] as [AudioBrowseTab, string, string][]
              ).map(([id, enLabel, kmLabel]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={cn(
                    'rounded-lg px-3 py-1.5 text-xs font-medium transition',
                    tab === id
                      ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                      : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
                  )}
                >
                  {language === 'km' ? kmLabel : enLabel}
                </button>
              ))}
            </div>

            {tab !== 'pronunciation' && tab !== 'audiobooks' && (
              <label className="flex cursor-pointer items-center gap-2 text-xs text-[var(--text-secondary)]">
                <input
                  type="checkbox"
                  checked={onlyPrerecorded}
                  onChange={(e) => setOnlyPrerecorded(e.target.checked)}
                  className="accent-[var(--accent-forest)]"
                />
                {language === 'km' ? 'បង្ហាញតែ MP3 ថតទុក' : 'Prerecorded MP3 only'}
              </label>
            )}
          </div>

          {/* AUDIOBOOKS TAB */}
          {tab === 'audiobooks' && (
            <div className="grid gap-4 md:grid-cols-2">
              {DIGITAL_LIBRARY_CATALOG.map((book) => {
                const articleId = `book:${book.id}`;
                const asset = hasPrerecordedFor(articleId, listenLang);
                const coverSrc = getBookCover(book.coverPhotoEntity);
                const isCurrent = currentTrack?.articleId === articleId && audioLang === listenLang;
                const isPlaying = isCurrent && status === 'playing';
                const isSaved = savedAudioIds.includes(articleId);
                const isCached = asset ? cachedUrls.has(new URL(resolveAudioUrl(asset), location.href).href) : false;
                const isExpanded = expandedBookId === book.id;

                const bookTrack: AudioTrackInput = {
                  articleId,
                  titleEn: book.title.en,
                  titleKm: book.title.km,
                  textEn: `${book.title.en}. ${book.summary.en}`,
                  textKm: `${book.title.km}។ ${book.summary.km}`,
                  routePath: `/library/${book.id}`,
                  category: 'books',
                };

                return (
                  <article
                    key={book.id}
                    className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                  >
                    <div className="flex gap-3.5 p-4">
                      {/* Authentic Book Cover Thumbnail */}
                      <div
                        className="relative h-24 w-20 shrink-0 overflow-hidden rounded-lg"
                        style={{ backgroundColor: book.coverAccent }}
                      >
                        {coverSrc && (
                          <ResponsiveImage
                            src={coverSrc}
                            alt={tText(book.title, language)}
                            preset="book-cover"
                            sizes="80px"
                            compactFallback
                            className="h-full w-full object-cover"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent" />
                        <span className="absolute right-1 bottom-1 left-1 truncate text-[9px] font-semibold text-amber-200">
                          {book.bookNumber}
                        </span>
                      </div>

                      {/* Audiobook Metadata & Actions */}
                      <div className="min-w-0 flex-1 space-y-2">
                        <div>
                          <h3 className="font-editorial line-clamp-2 text-base font-semibold leading-snug">
                            {tText(book.title, language)}
                          </h3>
                          <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-[var(--text-muted)]">
                            {asset ? (
                              <span className="rounded bg-emerald-600/10 px-1.5 py-0.5 font-medium text-emerald-700 dark:text-emerald-300 tabular-nums">
                                MP3 · {formatAudioDuration(asset.durationSec)} ·{' '}
                                {asset.chapters?.length ?? book.chapterCount}{' '}
                                {language === 'km' ? 'ជំពូក' : 'ch'}
                              </span>
                            ) : (
                              <span className="rounded bg-[var(--bg-canvas)] px-1.5 py-0.5">
                                {speechAvailable ? (language === 'km' ? 'កម្មវិធីអានសេចក្តីសង្ខេប' : 'Browser narration of summary') : (language === 'km' ? 'សំឡេងមិនទាន់មាន' : 'Narration unavailable')}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              if (isPlaying) pause();
                              else if (isCurrent && status === 'paused') resume();
                              else playTrack(bookTrack, listenLang, 0);
                            }}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-forest)] px-3 py-1.5 text-xs font-medium text-[var(--accent-on-primary)] hover:opacity-90"
                          >
                            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                            <span>{isPlaying ? (language === 'km' ? 'ផ្អាក' : 'Pause') : (language === 'km' ? 'ចាក់ស្តាប់' : 'Listen')}</span>
                          </button>

                          <Link
                            to={`/library/${book.id}`}
                            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                          >
                            <BookOpen className="h-3.5 w-3.5 text-[var(--accent-bronze)]" />
                            <span>{language === 'km' ? 'អានស្របគ្នា' : 'Read'}</span>
                          </Link>

                          <button
                            type="button"
                            onClick={() => toggleSavedAudio(articleId)}
                            aria-label="Save audiobook"
                            className={cn(
                              'flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)]',
                              isSaved ? 'text-[var(--accent-bronze)]' : 'text-[var(--text-secondary)]',
                            )}
                          >
                            <Bookmark className={cn('h-3.5 w-3.5', isSaved && 'fill-current')} />
                          </button>

                          {asset && (
                            <button
                              type="button"
                              onClick={() => void cacheOffline(articleId)}
                              aria-label="Download audiobook offline"
                              title={isCached ? 'Saved offline' : 'Download for offline listening'}
                              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                            >
                              {isCached ? (
                                <Check className="h-3.5 w-3.5 text-emerald-600" />
                              ) : (
                                <Download className="h-3.5 w-3.5" />
                              )}
                            </button>
                          )}

                          {asset?.chapters && asset.chapters.length > 0 && (
                            <button
                              type="button"
                              onClick={() => setExpandedBookId(isExpanded ? null : book.id)}
                              className="ml-auto inline-flex items-center gap-0.5 text-[11px] font-medium text-[var(--accent-forest)] hover:underline"
                            >
                              <span>{language === 'km' ? 'ជំពូក' : 'Chapters'}</span>
                              {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Expandable Real Chapter List */}
                    {isExpanded && asset?.chapters && asset.chapters.length > 0 && (
                      <div className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70">
                        {asset.chapters.map((ch, idx) => (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() => {
                              if (isCurrent) {
                                jumpToChapter(idx);
                              } else {
                                playTrack(bookTrack, listenLang, idx);
                              }
                            }}
                            className="flex w-full items-center justify-between gap-3 px-4 py-2 text-left text-xs hover:bg-[var(--bg-subtle)]"
                          >
                            <span className="truncate font-medium text-[var(--text-primary)]">
                              <span className="mr-2 font-mono text-[10px] text-[var(--text-muted)]">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              {ch.title}
                            </span>
                            <span className="shrink-0 font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                              {formatAudioDuration(ch.durationSec)}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          {/* PRONUNCIATION TAB */}
          {tab === 'pronunciation' && (
            <div className="space-y-4">
              <p className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs text-[var(--text-secondary)]">
                {language === 'km'
                  ? 'ស្តាប់ឈ្មោះទីកន្លែងជាភាសាខ្មែរតាមរយៈសំឡេងថតទុក ឬសំឡេងខ្មែរនៅលើឧបករណ៍របស់អ្នក។'
                  : 'Listen to Khmer place names with available recordings or a Khmer voice on your device.'}
              </p>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {pronunciationItems.map((item) => {
                  const asset = hasPrerecordedFor(item.id, 'km');
                  const playing = activePronunciationId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={!asset && !hasKhmerVoice}
                      onClick={() => playPronunciation(item.id, item.nameKm)}
                      className={cn(
                        'flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-left transition',
                        playing
                          ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)]/10'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-bronze)]',
                        !asset && !hasKhmerVoice && 'opacity-50',
                      )}
                    >
                      <div className="min-w-0">
                        <div className="truncate font-khmer text-sm font-semibold">{item.nameKm}</div>
                        <div className="truncate text-xs text-[var(--text-secondary)]">
                          {item.nameEn} · {item.group}
                        </div>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--bg-canvas)] text-[var(--accent-bronze)]">
                        <Volume2 className="h-4 w-4" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* OTHER TRACK CATEGORIES (Mobile-safe non-squeezed layout) */}
          {tab !== 'audiobooks' && tab !== 'pronunciation' && (
            <div className="divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              {filteredItems.map((item) => {
                const prerecorded = hasPrerecordedFor(item.articleId, listenLang);
                const isCurrent = currentTrack?.articleId === item.articleId && audioLang === listenLang;
                const isPlaying = isCurrent && status === 'playing';
                const isSaved = savedAudioIds.includes(item.articleId);
                const isCached = prerecorded ? cachedUrls.has(new URL(resolveAudioUrl(prerecorded), location.href).href) : false;

                return (
                  <div
                    key={item.articleId}
                    className="flex flex-col gap-2.5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          if (isPlaying) pause();
                          else if (isCurrent && status === 'paused') resume();
                          else playTrack(item, listenLang, 0);
                        }}
                        aria-label={isPlaying ? 'Pause' : `Play ${item.titleEn}`}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-forest)] text-[var(--accent-on-primary)] hover:opacity-90"
                      >
                        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      </button>

                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold leading-snug">
                          {language === 'km' ? item.titleKm : item.titleEn}
                        </div>
                        <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
                          <span>{language === 'km' ? item.titleEn : item.titleKm}</span>
                          {prerecorded ? (
                            <span className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] font-medium tabular-nums">
                              MP3 · {formatAudioDuration(prerecorded.durationSec)}
                              {prerecorded.chapters && prerecorded.chapters.length > 1
                                ? ` · ${prerecorded.chapters.length} ch`
                                : ''}
                            </span>
                          ) : (
                            <span className="text-[10px] text-[var(--text-muted)]">
                              {speechAvailable ? (language === 'km' ? 'សំឡេងកម្មវិធីរុករក' : 'Browser narration') : (language === 'km' ? 'សំឡេងមិនទាន់មាន' : 'Narration unavailable')}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 pl-12 sm:pl-0">
                      <button
                        type="button"
                        onClick={() => enqueueTrack(item)}
                        aria-label="Add to queue"
                        className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
                      >
                        <ListPlus className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSavedAudio(item.articleId)}
                        aria-label="Save narration"
                        className={cn(
                          'flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] hover:bg-[var(--bg-subtle)]',
                          isSaved ? 'text-[var(--accent-bronze)]' : 'text-[var(--text-secondary)]',
                        )}
                      >
                        <Bookmark className="h-3.5 w-3.5" />
                      </button>
                      {prerecorded && (
                        <button
                          type="button"
                          onClick={() => void cacheOffline(item.articleId)}
                          aria-label="Download audio for offline"
                          className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
                        >
                          {isCached ? (
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                          ) : (
                            <Download className="h-3.5 w-3.5" />
                          )}
                        </button>
                      )}
                      {item.routePath && (
                        <Link
                          to={item.routePath}
                          className="rounded-md border border-[var(--border-subtle)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                        >
                          {language === 'km' ? 'អាន' : 'Open'}
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}

              {filteredItems.length === 0 && (
                <div className="px-4 py-10 text-center text-sm text-[var(--text-muted)]">
                  {language === 'km'
                    ? 'មិនមានឯកសារ MP3 ក្នុងក្រុមនេះទេ។ សាកល្បងដោះធីក "បង្ហាញតែ MP3"។'
                    : 'No prerecorded MP3 tracks in this filter. Uncheck “Prerecorded MP3 only” to view all items.'}
                </div>
              )}
            </div>
          )}
        </section>

        {/* Recently Played */}
        {recentlyListened.length > 0 && (
          <section className="space-y-2 border-t border-[var(--border-subtle)] pt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {language === 'km' ? 'ទើបបានស្តាប់ថ្មីៗ' : 'Recently Played'}
            </h2>
            <div className="flex flex-wrap gap-2">
              {recentlyListened.slice(0, 8).map((r) => {
                const match = itemById.get(r.articleId);
                return (
                  <button
                    key={`${r.articleId}-${r.listenedAt}`}
                    type="button"
                    disabled={!match}
                    onClick={() => match && playTrack(match, r.lang, 0)}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs hover:border-[var(--accent-bronze)]"
                  >
                    {language === 'km' ? r.titleKm : r.titleEn} ({r.lang.toUpperCase()})
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
