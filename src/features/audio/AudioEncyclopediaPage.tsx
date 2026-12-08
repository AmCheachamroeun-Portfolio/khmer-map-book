import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  Check,
  Clock,
  Download,
  Headphones,
  ListPlus,
  Pause,
  Play,
  Volume2,
} from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { ANCIENT_CAPITALS } from '@/data/ancient-capitals';
import { CAMBODIA_OVERVIEW } from '@/data/country';
import { CULTURAL_ARTICLES } from '@/data/culture-and-unesco';
import { HISTORICAL_FIGURES } from '@/data/historical-figures';
import { HISTORICAL_PERIODS } from '@/data/historical-periods';
import { LANDMARKS } from '@/data/landmarks';
import { PHYSICAL_FEATURES } from '@/data/physical-geography';
import { PROVINCES } from '@/data/provinces';
import { STORY_MAPS } from '@/data/stories';
import { resolveAudioUrl } from '@/services/mediaResolver';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { useAudioGuideStore, type AudioTrackInput } from '@/stores/useAudioGuideStore';
import { cn } from '@/utils/cn';

const AUDIO_OFFLINE_CACHE = 'khmer-map-book-audio-v1';

type AudioBrowseTab =
  | 'all'
  | 'provinces'
  | 'temples'
  | 'geography'
  | 'history'
  | 'stories'
  | 'pronunciation'
  | 'saved';

interface AudioCatalogItem extends AudioTrackInput {
  browseCategory: Exclude<AudioBrowseTab, 'all' | 'pronunciation' | 'saved'>;
}

function formatDuration(sec?: number): string {
  if (!sec || !Number.isFinite(sec)) return '—';
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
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

const CURATED_PLAYLISTS = [
  {
    id: 'royal-angkor',
    titleEn: 'Sacred Temples of Angkor & Beyond',
    titleKm: 'ប្រាសាទបុរាណអង្គរ និងតំបន់បេតិកភណ្ឌ',
    articleIds: [
      'landmark:angkor-wat',
      'landmark:bayon',
      'landmark:ta-prohm',
      'landmark:banteay-srei',
      'landmark:preah-vihear-temple',
      'landmark:koh-ker',
      'landmark:sambor-prei-kuk',
    ],
  },
  {
    id: 'water-geography',
    titleEn: 'Rivers, Lakes & Mountains of Cambodia',
    titleKm: 'ទន្លេ បឹង និងជួរភ្នំនៃកម្ពុជា',
    articleIds: [
      'country:cambodia',
      'physical:phys-mekong-river',
      'physical:phys-tonle-sap-lake',
      'physical:phys-tonle-sap-river',
      'physical:phys-phnom-aural',
      'physical:phys-cardamom-mountains',
    ],
  },
  {
    id: 'khmer-history',
    titleEn: 'Chronicles of the Khmer Empire',
    titleKm: 'ប្រវត្តិសាស្ត្រអាណាចក្រខ្មែរ',
    articleIds: [
      'period:prehistoric-funan',
      'period:chenla',
      'period:early-angkor',
      'period:classical-angkor',
      'period:bayon-late-angkor',
      'period:post-angkor',
      'period:modern-cambodia',
    ],
  },
  {
    id: 'provinces-journey',
    titleEn: 'All 25 Provinces & Capital Audio Tour',
    titleKm: 'ដំណើរសំឡេងទូទាំង ២៥ រាជធានី-ខេត្ត',
    articleIds: PROVINCES.map((p) => `province:${p.id}`),
  },
];

export function AudioEncyclopediaPage() {
  const language = useAtlasStore((s) => s.language);
  const setLanguage = useAtlasStore((s) => s.setLanguage);

  const init = useAudioGuideStore((s) => s.init);
  const prerecordedAssets = useAudioGuideStore((s) => s.prerecordedAssets);
  const currentTrack = useAudioGuideStore((s) => s.currentTrack);
  const status = useAudioGuideStore((s) => s.status);
  const audioLang = useAudioGuideStore((s) => s.audioLang);
  const recentlyListened = useAudioGuideStore((s) => s.recentlyListened);
  const resumePositions = useAudioGuideStore((s) => s.resumePositions);
  const savedAudioIds = useAudioGuideStore((s) => s.savedAudioIds);
  const activePronunciationId = useAudioGuideStore((s) => s.activePronunciationId);

  const playTrack = useAudioGuideStore((s) => s.playTrack);
  const enqueueTrack = useAudioGuideStore((s) => s.enqueueTrack);
  const pause = useAudioGuideStore((s) => s.pause);
  const resume = useAudioGuideStore((s) => s.resume);
  const toggleSavedAudio = useAudioGuideStore((s) => s.toggleSavedAudio);
  const hasPrerecordedFor = useAudioGuideStore((s) => s.hasPrerecordedFor);
  const playPronunciation = useAudioGuideStore((s) => s.playPronunciation);

  const [tab, setTab] = useState<AudioBrowseTab>('all');
  const [listenLang, setListenLang] = useState<'km' | 'en'>('km');
  const [onlyPrerecorded, setOnlyPrerecorded] = useState(false);
  const [cachedUrls, setCachedUrls] = useState<Set<string>>(new Set());

  useEffect(() => {
    init();
    document.title = 'Audio Encyclopedia & Khmer Pronunciation — Khmer Map Book';
    if (typeof caches !== 'undefined') {
      void caches
        .open(AUDIO_OFFLINE_CACHE)
        .then((c) => c.keys())
        .then((keys) => setCachedUrls(new Set(keys.map((k) => new URL(k.url).pathname))))
        .catch(() => {});
    }
  }, [init]);

  const allItems = useMemo(() => buildAudioItems(), []);
  const itemById = useMemo(() => new Map(allItems.map((i) => [i.articleId, i])), [allItems]);

  const kmNarrationCount = useMemo(
    () => prerecordedAssets.filter((a) => a.lang === 'km' && a.category !== 'pronunciation').length,
    [prerecordedAssets],
  );
  const kmPronCount = useMemo(
    () => prerecordedAssets.filter((a) => a.category === 'pronunciation').length,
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
    } else if (tab !== 'all' && tab !== 'pronunciation') {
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
      .filter(Boolean) as { item: AudioCatalogItem; lang: 'en' | 'km'; sec: number }[];
  }, [resumePositions, itemById]);

  const playPlaylist = (articleIds: string[]) => {
    const resolved = articleIds.map((id) => itemById.get(id)).filter(Boolean) as AudioCatalogItem[];
    if (resolved.length === 0) return;
    playTrack(resolved[0], listenLang, 0);
    for (const item of resolved.slice(1)) {
      enqueueTrack(item);
    }
  };

  const cacheOffline = async (articleId: string) => {
    const asset = hasPrerecordedFor(articleId, listenLang);
    if (!asset || typeof caches === 'undefined') return;
    const url = resolveAudioUrl(asset);
    try {
      const cache = await caches.open(AUDIO_OFFLINE_CACHE);
      await cache.add(url);
      setCachedUrls((prev) => new Set([...prev, url]));
    } catch {
      // Ignore cache failure
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] pb-28 text-[var(--text-primary)]">
      {/* Editorial Top Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {language === 'km' ? 'ត្រឡប់ទៅផែនទី' : 'Atlas Map'}
            </Link>
            <BrandLogo compact />
          </div>

          <div className="flex items-center gap-2">
            <div className="flex overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => {
                  setLanguage('en');
                  setListenLang('en');
                }}
                className={cn(
                  'rounded px-2 py-1',
                  language === 'en' ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]' : 'text-[var(--text-secondary)]',
                )}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => {
                  setLanguage('km');
                  setListenLang('km');
                }}
                className={cn(
                  'rounded px-2 py-1 font-khmer',
                  language === 'km' ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]' : 'text-[var(--text-secondary)]',
                )}
              >
                ខ្មែរ
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8">
        {/* Editorial Hero */}
        <section className="border-b border-[var(--border-subtle)] pb-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-bronze)]">
                <Headphones className="h-3.5 w-3.5" />
                {language === 'km' ? 'សព្វវចនាធិប្បាយសំឡេងកម្ពុជា' : 'Cambodia Audio Encyclopedia'}
              </div>
              <h1 className="font-editorial text-2xl font-semibold tracking-tight sm:text-3xl">
                {language === 'km'
                  ? 'ស្តាប់ប្រវត្តិសាស្ត្រ ភូមិសាស្ត្រ និងការបញ្ចេញសំឡេងភាសាខ្មែរ'
                  : 'Listen to Cambodia’s Geography, Temples & History'}
              </h1>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {language === 'km'
                  ? 'ស្តាប់ការអធិប្បាយជាសំឡេងខ្មែរប្រព័ន្ធប្រសាទ (SreymomNeural / PisethNeural) និងភាសាអង់គ្លេស ខណៈពេលរុករកផែនទី ឬរក្សាទុកសម្រាប់ស្តាប់ក្រៅបណ្ដាញ។'
                  : 'Explore narrated provincial guides, ancient temple histories, physical geography, and a Khmer place-name pronunciation guide powered by local neural MP3 narration.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 text-xs">
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5">
                <div className="text-[10px] font-semibold uppercase text-[var(--text-muted)]">
                  {language === 'km' ? 'ឯកសារសំឡេងខ្មែរ' : 'Khmer Neural Tracks'}
                </div>
                <div className="mt-0.5 text-lg font-semibold tabular-nums">{kmNarrationCount}</div>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5">
                <div className="text-[10px] font-semibold uppercase text-[var(--text-muted)]">
                  {language === 'km' ? 'ការបញ្ចេញសំឡេង' : 'Pronunciation Clips'}
                </div>
                <div className="mt-0.5 text-lg font-semibold tabular-nums">{kmPronCount}</div>
              </div>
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
                  className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-left transition hover:border-[var(--accent-bronze)]"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">
                      {lang === 'km' ? item.titleKm : item.titleEn}
                    </div>
                    <div className="text-xs text-[var(--text-secondary)] tabular-nums">
                      {language === 'km' ? 'បន្តពី' : 'Resume at'} {formatDuration(sec)} · {lang.toUpperCase()}
                    </div>
                  </div>
                  <Play className="h-4 w-4 shrink-0 text-[var(--accent-forest)]" />
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Curated Audio Playlists */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {language === 'km' ? 'បញ្ជីចាក់អប់រំ' : 'Curated Audio Playlists'}
            </h2>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-[var(--text-secondary)]">
                {language === 'km' ? 'ភាសាស្តាប់៖' : 'Playback language:'}
              </span>
              <div className="flex overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setListenLang('km')}
                  className={cn(
                    'rounded px-2 py-0.5 font-khmer',
                    listenLang === 'km' ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]' : 'text-[var(--text-secondary)]',
                  )}
                >
                  ខ្មែរ
                </button>
                <button
                  type="button"
                  onClick={() => setListenLang('en')}
                  className={cn(
                    'rounded px-2 py-0.5',
                    listenLang === 'en' ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]' : 'text-[var(--text-secondary)]',
                  )}
                >
                  EN
                </button>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CURATED_PLAYLISTS.map((pl) => (
              <div
                key={pl.id}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
              >
                <div>
                  <div className="text-sm font-semibold leading-snug">
                    {language === 'km' ? pl.titleKm : pl.titleEn}
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-secondary)]">
                    {pl.articleIds.length} {language === 'km' ? 'ភាគ' : 'tracks'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => playPlaylist(pl.articleIds)}
                  className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-forest)] px-3 py-2 text-xs font-medium text-[var(--accent-on-primary)] transition hover:bg-[var(--accent-forest-hover)]"
                >
                  <Play className="h-3.5 w-3.5" />
                  {language === 'km' ? 'ចាក់បញ្ជីនេះ' : 'Play Sequential'}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Category Filter Tabs */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['all', 'All', 'ទាំងអស់'],
                  ['provinces', 'Provinces (25)', 'រាជធានី-ខេត្ត'],
                  ['temples', 'Temples & Landmarks', 'ប្រាសាទ និងទីតាំង'],
                  ['geography', 'Physical Geography', 'ភូមិសាស្ត្រធម្មជាតិ'],
                  ['history', 'History & Culture', 'ប្រវត្តិសាស្ត្រ និងវប្បធម៌'],
                  ['stories', 'Story Maps', 'រឿងរ៉ាវផែនទី'],
                  ['pronunciation', 'Khmer Pronunciation', 'ការបញ្ចេញសំឡេងខ្មែរ'],
                  ['saved', `Saved (${savedAudioIds.length})`, `បានរក្សាទុក (${savedAudioIds.length})`],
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

            {tab !== 'pronunciation' && (
              <label className="flex cursor-pointer items-center gap-2 text-xs text-[var(--text-secondary)]">
                <input
                  type="checkbox"
                  checked={onlyPrerecorded}
                  onChange={(e) => setOnlyPrerecorded(e.target.checked)}
                  className="accent-[var(--accent-forest)]"
                />
                {language === 'km' ? 'បង្ហាញតែឯកសារ MP3 ថតទុក' : 'Prerecorded MP3 only'}
              </label>
            )}
          </div>

          {tab === 'pronunciation' ? (
            <div className="space-y-4">
              <p className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs text-[var(--text-secondary)]">
                {language === 'km'
                  ? 'សំឡេងបញ្ចេញឈ្មោះភូមិសាស្ត្រខ្មែរទាំងនេះផលិតដោយសំឡេងប្រព័ន្ធប្រសាទ (km-KH-SreymomNeural) និងរង់ចាំការត្រួតពិនិត្យបន្ថែមពីអ្នកជំនាញភាសាខ្មែរ។'
                  : 'Khmer geographic and historical pronunciations are generated with neural speech (km-KH-SreymomNeural) and marked pending native Khmer phonological review.'}
              </p>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {pronunciationItems.map((item) => {
                  const asset = hasPrerecordedFor(item.id, 'km');
                  const playing = activePronunciationId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={!asset}
                      onClick={() => playPronunciation(item.id, item.nameKm)}
                      className={cn(
                        'flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-left transition',
                        playing
                          ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)]/10'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-bronze)]',
                        !asset && 'opacity-50',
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
          ) : (
            <div className="divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              {filteredItems.map((item) => {
                const prerecorded = hasPrerecordedFor(item.articleId, listenLang);
                const isCurrent = currentTrack?.articleId === item.articleId && audioLang === listenLang;
                const isPlaying = isCurrent && status === 'playing';
                const isSaved = savedAudioIds.includes(item.articleId);
                const isCached = prerecorded ? cachedUrls.has(resolveAudioUrl(prerecorded)) : false;

                return (
                  <div
                    key={item.articleId}
                    className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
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
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-forest)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-forest-hover)]"
                      >
                        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      </button>

                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-semibold">
                          {language === 'km' ? item.titleKm : item.titleEn}
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
                          <span className="truncate">
                            {language === 'km' ? item.titleEn : item.titleKm}
                          </span>
                          {prerecorded ? (
                            <span className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] font-medium tabular-nums">
                              MP3 · {formatDuration(prerecorded.durationSec)}
                              {prerecorded.chapters && prerecorded.chapters.length > 1
                                ? ` · ${prerecorded.chapters.length} ch`
                                : ''}
                            </span>
                          ) : (
                            <span className="text-[10px] text-[var(--text-muted)]">
                              {listenLang === 'en' ? 'Browser TTS' : 'Not yet generated'}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => enqueueTrack(item)}
                        title="Add to queue"
                        aria-label="Add to queue"
                        className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
                      >
                        <ListPlus className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSavedAudio(item.articleId)}
                        title="Save narration"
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
                          title={isCached ? 'Cached offline' : 'Download for offline listening'}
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
                  {language === 'km' ? 'មិនមានឯកសារសំឡេងក្នុងក្រុមនេះទេ។' : 'No audio tracks in this category yet.'}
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
