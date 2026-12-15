import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Headphones,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { getLandmarkPhotos, getProvincePhotos } from '@/data/media';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { VIRTUAL_JOURNEYS, type VirtualJourney } from '@/data/virtual-journeys';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { useAudioGuideStore } from '@/stores/useAudioGuideStore';
import { cn } from '@/utils/cn';
import { tText } from '@/utils/format';

const JOURNEY_PROGRESS_KEY = 'khmer-map-book:journey-progress:v1';

function loadJourneyProgress(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(JOURNEY_PROGRESS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, number>) : {};
  } catch {
    return {};
  }
}

function saveJourneyProgress(map: Record<string, number>) {
  try {
    window.localStorage.setItem(JOURNEY_PROGRESS_KEY, JSON.stringify(map));
  } catch {
    // Ignore
  }
}

/**
 * Virtual Cambodia Journey — Press-Play Narrated Geographic Experience
 * Coordinates 3D map camera transitions, authentic photography, and the shared
 * bilingual audio engine while letting users pause to explore freely at any moment.
 */
export function VirtualJourneyPanel() {
  const navigate = useNavigate();
  const language = useAtlasStore((s) => s.language);
  const requestCamera = useAtlasStore((s) => s.requestCamera);
  const setIs3D = useAtlasStore((s) => s.setIs3D);
  const playTrack = useAudioGuideStore((s) => s.playTrack);
  const stopAudio = useAudioGuideStore((s) => s.stop);

  const [savedProgress, setSavedProgress] = useState<Record<string, number>>(() =>
    loadJourneyProgress(),
  );
  const [activeJourneyId, setActiveJourneyId] = useState<string | null>(null);
  const [chapterIdx, setChapterIdx] = useState<number>(0);
  const [autoAdvance, setAutoAdvance] = useState<boolean>(false);
  const [intervalSec, setIntervalSec] = useState<number>(12);

  const activeJourney: VirtualJourney | null =
    VIRTUAL_JOURNEYS.find((j) => j.id === activeJourneyId) ?? null;
  const activeChapter = activeJourney?.chapters[chapterIdx] ?? null;

  const enterChapter = (journey: VirtualJourney, idx: number, playAudioNow: boolean) => {
    const ch = journey.chapters[idx];
    if (!ch) return;
    setActiveJourneyId(journey.id);
    setChapterIdx(idx);

    const nextProg = { ...savedProgress, [journey.id]: idx };
    setSavedProgress(nextProg);
    saveJourneyProgress(nextProg);

    if (ch.enable3D) setIs3D(true);
    requestCamera({
      center: ch.camera.center,
      zoom: ch.camera.zoom,
      pitch: ch.camera.pitch,
      bearing: ch.camera.bearing,
    });

    if (playAudioNow) {
      playTrack(
        {
          articleId: ch.audioArticleId ?? `journey:${journey.id}:${ch.id}`,
          titleEn: ch.title.en,
          titleKm: ch.title.km,
          textEn: `${ch.title.en}. ${ch.narration.en}`,
          textKm: `${ch.title.km}។ ${ch.narration.km}`,
          routePath: '/journeys',
        },
        language,
        0,
      );
    }
  };

  // Optional auto-advance timer (respects prefers-reduced-motion; pauses cleanly on user interaction)
  useEffect(() => {
    if (!autoAdvance || !activeJourney) return;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const delayMs = (reducedMotion ? Math.max(intervalSec, 15) : intervalSec) * 1000;
    const timer = window.setTimeout(() => {
      if (chapterIdx + 1 < activeJourney.chapters.length) {
        enterChapter(activeJourney, chapterIdx + 1, false);
      } else {
        setAutoAdvance(false);
      }
    }, delayMs);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoAdvance, activeJourney?.id, chapterIdx, intervalSec]);

  if (activeJourney && activeChapter) {
    const photo = activeChapter.landmarkId
      ? getLandmarkPhotos(activeChapter.landmarkId)[0]
      : activeChapter.provinceId
        ? getProvincePhotos(activeChapter.provinceId)[0]
        : undefined;

    return (
      <div className="space-y-4 pb-8">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setAutoAdvance(false);
              stopAudio();
              setActiveJourneyId(null);
            }}
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-forest)]"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            {language === 'km' ? 'ដំណើរទាំងអស់' : 'All Journeys'}
          </button>
          <span className="text-[11px] font-medium text-[var(--text-muted)] tabular-nums">
            {chapterIdx + 1} / {activeJourney.chapters.length}
          </span>
        </div>

        <header className="space-y-1">
          <div className="text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-bronze)]">
            {tText(activeJourney.theme, language)}
          </div>
          <h2 className="font-editorial text-lg font-semibold leading-snug">
            {tText(activeJourney.title, language)}
          </h2>
        </header>

        {/* Chapter Progress Pills */}
        <div className="flex gap-1">
          {activeJourney.chapters.map((ch, idx) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => enterChapter(activeJourney, idx, false)}
              aria-label={`Chapter ${idx + 1}: ${tText(ch.title, language)}`}
              className={cn(
                'h-1.5 flex-1 rounded-full transition',
                idx <= chapterIdx ? 'bg-[var(--accent-bronze)]' : 'bg-[var(--bg-subtle)]',
              )}
            />
          ))}
        </div>

        {/* Authentic Chapter Cover Photo */}
        {photo && (
          <figure className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
            <ResponsiveImage
              src={photo.thumbSrc}
              alt={language === 'km' ? photo.altKm : photo.altEn}
              preset="province-card"
              className="aspect-[16/10] w-full object-cover"
            />
            <figcaption className="px-2.5 py-1.5 text-[10px] text-[var(--text-secondary)]">
              {photo.photographer} · {photo.license}
            </figcaption>
          </figure>
        )}

        {/* Active Chapter Narrative */}
        <article className="space-y-2.5">
          <h3 className="font-editorial text-base font-semibold text-[var(--text-primary)]">
            {chapterIdx + 1}. {tText(activeChapter.title, language)}
          </h3>
          <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
            {tText(activeChapter.narration, language)}
          </p>
        </article>

        {/* Playback & Camera Controls */}
        <div className="space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={chapterIdx === 0}
              onClick={() => enterChapter(activeJourney, chapterIdx - 1, true)}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              {language === 'km' ? 'មុន' : 'Prev'}
            </button>

            <button
              type="button"
              onClick={() => {
                if (autoAdvance) {
                  setAutoAdvance(false);
                } else {
                  setAutoAdvance(true);
                  enterChapter(activeJourney, chapterIdx, true);
                }
              }}
              className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-forest)] px-3 text-xs font-medium text-[var(--accent-on-primary)] hover:bg-[var(--accent-forest-hover)]"
            >
              {autoAdvance ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {autoAdvance
                ? language === 'km'
                  ? 'ផ្អាកដំណើរ'
                  : 'Pause Auto-Play'
                : language === 'km'
                  ? 'ចាក់ដំណើរ និងសំឡេង'
                  : 'Play Guided Journey'}
            </button>

            <button
              type="button"
              disabled={chapterIdx + 1 >= activeJourney.chapters.length}
              onClick={() => enterChapter(activeJourney, chapterIdx + 1, true)}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium disabled:opacity-40"
            >
              {language === 'km' ? 'បន្ទាប់' : 'Next'}
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-[var(--text-secondary)]">
            <button
              type="button"
              onClick={() => enterChapter(activeJourney, chapterIdx, true)}
              className="inline-flex items-center gap-1 font-medium text-[var(--accent-bronze)] hover:underline"
            >
              <Headphones className="h-3.5 w-3.5" />
              {language === 'km' ? 'ស្តាប់ជំពូកនេះ' : 'Narrate Chapter'}
            </button>

            <label className="flex items-center gap-1.5">
              <span>{language === 'km' ? 'ល្បឿនជំពូក៖' : 'Pace:'}</span>
              <select
                value={intervalSec}
                onChange={(e) => setIntervalSec(Number(e.target.value))}
                className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-0.5 text-[11px]"
              >
                <option value={8}>8s</option>
                <option value={12}>12s</option>
                <option value={20}>20s</option>
              </select>
            </label>
          </div>
        </div>

        {/* Manual Deep-Dive Links */}
        <div className="flex flex-wrap gap-2 text-xs">
          {activeChapter.landmarkId && (
            <button
              type="button"
              onClick={() => navigate(`/landmark/${activeChapter.landmarkId}`)}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-medium hover:border-[var(--accent-bronze)]"
            >
              {language === 'km' ? 'បើកអត្ថបទទីតាំងនេះ →' : 'Open Landmark Profile →'}
            </button>
          )}
          {activeChapter.provinceId && (
            <button
              type="button"
              onClick={() => navigate(`/province/${activeChapter.provinceId}`)}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-medium hover:border-[var(--accent-bronze)]"
            >
              {language === 'km' ? 'មើលខេត្តនេះ →' : 'Explore Province →'}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-8">
      <header className="space-y-1">
        <div className="text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-bronze)]">
          {language === 'km' ? 'ដំណើរទស្សនាអន្តរកម្ម' : 'Virtual Cambodia Journeys'}
        </div>
        <h1 className="font-editorial text-xl font-semibold text-[var(--text-primary)]">
          {language === 'km' ? 'រុករកកម្ពុជាតាមដំណើរសំឡេង 3D' : 'Press Play to Explore Cambodia'}
        </h1>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          {language === 'km'
            ? 'ជ្រើសរើសដំណើរនិទានដែលភ្ជាប់ផែនទី 3D រូបភាពពិត និងសំឡេងមគ្គុទ្ទេសក៍ភាសាខ្មែរ-អង់គ្លេស។ អ្នកអាចផ្អាកដើម្បីរុករកដោយសេរីគ្រប់ពេល។'
            : 'Choose a narrated geographic journey combining 3D camera choreography, verified photography, and Khmer/English audio. Pause anytime to explore freely.'}
        </p>
      </header>

      <div className="space-y-3">
        {VIRTUAL_JOURNEYS.map((j) => {
          const cover = j.coverLandmarkId ? getLandmarkPhotos(j.coverLandmarkId)[0] : undefined;
          const resumeIdx = savedProgress[j.id] ?? 0;
          return (
            <article
              key={j.id}
              className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
            >
              {cover && (
                <div className="relative">
                  <ResponsiveImage
                    src={cover.thumbSrc}
                    alt={tText(j.title, language)}
                    preset="landmark-card"
                    className="aspect-[16/9] w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3 pt-8 pb-2.5 text-white">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-[#e6d6bc]">
                      {tText(j.theme, language)} · {j.chapters.length}{' '}
                      {language === 'km' ? 'ជំពូក' : 'chapters'} · ~{j.estimatedMinutes} min
                    </div>
                    <h2 className="font-editorial text-base font-semibold leading-snug">
                      {tText(j.title, language)}
                    </h2>
                  </div>
                </div>
              )}
              <div className="space-y-2.5 p-3">
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {tText(j.subtitle, language)}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setAutoAdvance(false);
                      enterChapter(j, resumeIdx > 0 ? resumeIdx : 0, true);
                    }}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-forest)] px-3 py-2 text-xs font-medium text-[var(--accent-on-primary)] hover:bg-[var(--accent-forest-hover)]"
                  >
                    <Play className="h-3.5 w-3.5" />
                    {resumeIdx > 0
                      ? language === 'km'
                        ? `បន្តពីជំពូក ${resumeIdx + 1}`
                        : `Continue (Ch. ${resumeIdx + 1})`
                      : language === 'km'
                        ? 'ចាប់ផ្ដើមដំណើរ'
                        : 'Start Journey'}
                  </button>
                  {resumeIdx > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setAutoAdvance(false);
                        enterChapter(j, 0, true);
                      }}
                      title={language === 'km' ? 'ចាប់ផ្ដើមពីដើម' : 'Restart from chapter 1'}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-secondary)]">
        <span className="inline-flex items-center gap-1.5">
          <Compass className="h-3.5 w-3.5 text-[var(--accent-bronze)]" />
          {language === 'km' ? 'ចង់មើលរឿងរ៉ាវផែនទីបន្ថែម?' : 'Explore all Story Maps & Guided Tours'}
        </span>
        <button
          type="button"
          onClick={() => navigate('/stories')}
          className="font-semibold text-[var(--accent-forest)] hover:underline"
        >
          {language === 'km' ? 'រឿងរ៉ាវ →' : 'Stories →'}
        </button>
      </div>
    </div>
  );
}
