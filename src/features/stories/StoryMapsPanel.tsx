import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Download,
  ExternalLink,
  Pause,
  Play,
  Share2,
} from 'lucide-react';
import { AudioNarrationBar } from '@/components/AudioNarrationBar';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { getLandmarkById } from '@/data/landmarks';
import { getLandmarkPhotos, getProvincePhotos } from '@/data/media';
import { DATA_SOURCES } from '@/data/sources';
import { STORY_MAPS } from '@/data/stories';
import { isSavedOffline, saveChapterForOffline } from '@/services/offline';
import { resolveOfflineImageUrls } from '@/services/mediaResolver';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';
import { tText } from '@/utils/format';

export function StoryMapsPanel() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const language = useAtlasStore((s) => s.language);
  const requestCamera = useAtlasStore((s) => s.requestCamera);
  const setIs3D = useAtlasStore((s) => s.setIs3D);
  const selectLandmark = useAtlasStore((s) => s.selectLandmark);

  const activeStory = id ? STORY_MAPS.find((s) => s.id === id) ?? null : null;
  const [chapterIdx, setChapterIdx] = useState(0);
  const [autoCamera, setAutoCamera] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);
  const [offlineSaved, setOfflineSaved] = useState(false);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    setChapterIdx(0);
    if (activeStory) {
      setOfflineSaved(isSavedOffline('story', activeStory.id));
    }
  }, [activeStory]);

  // Trigger map camera transition & highlight when active chapter changes
  useEffect(() => {
    if (!activeStory || !autoCamera) return;
    const ch = activeStory.chapters[chapterIdx];
    if (!ch) return;
    setIs3D(ch.enable3D);
    requestCamera({
      center: ch.camera.center,
      zoom: ch.camera.zoom,
      pitch: ch.camera.pitch,
      bearing: ch.camera.bearing,
    });
    if (ch.highlightLandmarkId) {
      const lm = getLandmarkById(ch.highlightLandmarkId);
      if (lm) selectLandmark(lm.id, lm.provinceId);
    }
  }, [activeStory, chapterIdx, autoCamera, requestCamera, setIs3D, selectLandmark]);

  // Scroll-driven chapter progression using IntersectionObserver
  useEffect(() => {
    if (!activeStory) return;
    const nodes = chapterRefs.current.filter(Boolean) as HTMLElement[];
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-chapter-index'));
            if (!Number.isNaN(idx)) setChapterIdx(idx);
          }
        }
      },
      { threshold: 0.55 },
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [activeStory]);

  const jumpToChapter = (idx: number) => {
    if (!activeStory) return;
    const clamped = Math.max(0, Math.min(activeStory.chapters.length - 1, idx));
    setChapterIdx(clamped);
    chapterRefs.current[clamped]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (!activeStory) {
    return (
      <div className="space-y-5 pb-8">
        <header className="space-y-1.5 border-b border-[var(--border-subtle)] pb-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-bronze)]">
            {language === 'km' ? 'និទានរឿងតាមផែនទី' : 'Interactive Geographic Narratives'}
          </div>
          <h1 className="font-editorial text-2xl font-semibold text-[var(--text-primary)]">
            {language === 'km' ? 'រឿងរ៉ាវផែនទីកម្ពុជា' : 'Story Maps'}
          </h1>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            {language === 'km'
              ? 'អានរឿងរ៉ាវប្រវត្តិសាស្ត្រ និងភូមិសាស្ត្រកម្ពុជាដោយផែនទី 3D ផ្លាស់ទីតាមជំពូកនីមួយៗដោយស្វ័យប្រវត្តិ។'
              : 'Scroll-synchronized geographic essays pairing verified history, authentic photography, and 3D map choreography across Cambodia.'}
          </p>
        </header>

        <div className="space-y-3.5">
          {STORY_MAPS.map((story) => {
            const cover = story.coverLandmarkId
              ? getLandmarkPhotos(story.coverLandmarkId)[0]
              : story.coverProvinceId
                ? getProvincePhotos(story.coverProvinceId)[0]
                : undefined;
            return (
              <button
                key={story.id}
                type="button"
                onClick={() => navigate(`/stories/${story.id}`)}
                className="group block w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-left transition hover:border-[var(--accent-bronze)]"
              >
                {cover && (
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--bg-subtle)]">
                    <ResponsiveImage
                      src={cover.src}
                      alt={language === 'km' ? cover.altKm : cover.altEn}
                      preset="province-card"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-3.5 pt-8 pb-3 text-white">
                      <div className="text-[10px] font-semibold uppercase tracking-widest text-[#e6d6bc]">
                        {tText(story.theme, language)} · {story.chapters.length}{' '}
                        {language === 'km' ? 'ជំពូក' : 'chapters'} · {story.estimatedMinutes} min
                      </div>
                      <h2 className="mt-0.5 font-editorial text-lg font-semibold leading-snug">
                        {tText(story.title, language)}
                      </h2>
                    </div>
                  </div>
                )}
                <div className="p-3">
                  <p className="line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {tText(story.summary, language)}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const progressPct = Math.round(((chapterIdx + 1) / activeStory.chapters.length) * 100);

  const handleSaveOffline = async () => {
    const rawPaths = activeStory.chapters.flatMap((c) => {
      const ph = c.photoLandmarkId
        ? getLandmarkPhotos(c.photoLandmarkId)[0]
        : c.photoProvinceId
          ? getProvincePhotos(c.photoProvinceId)[0]
          : undefined;
      return ph ? [ph.src] : [];
    });
    const urls = resolveOfflineImageUrls(rawPaths);
    const ok = await saveChapterForOffline({
      id: activeStory.id,
      type: 'story',
      titleEn: activeStory.title.en,
      titleKm: activeStory.title.km,
      urls,
    });
    if (ok) setOfflineSaved(true);
  };

  return (
    <div className="space-y-4 pb-10">
      {/* Sticky Story Progress Header */}
      <div className="sticky top-0 z-10 -mx-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 px-4 py-2.5 backdrop-blur-md">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => navigate('/stories')}
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-forest)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {language === 'km' ? 'រឿងរ៉ាវទាំងអស់' : 'All Stories'}
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setAutoCamera((v) => !v)}
              aria-pressed={autoCamera}
              title={autoCamera ? 'Pause auto map movement' : 'Resume auto map movement'}
              className={cn(
                'inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium transition',
                autoCamera
                  ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)]/10 text-[var(--accent-forest)]'
                  : 'border-[var(--border-subtle)] text-[var(--text-muted)]',
              )}
            >
              {autoCamera ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              <span>{language === 'km' ? 'ផែនទីស្វ័យប្រវត្តិ' : 'Auto-Map'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                void navigator.clipboard?.writeText(window.location.href).catch(() => {});
                setCopiedLink(true);
                setTimeout(() => setCopiedLink(false), 1800);
              }}
              aria-label="Share story link"
              className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
            >
              {copiedLink ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Share2 className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        <div className="mt-2 flex items-center gap-2">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-[var(--bg-subtle)]">
            <div
              className="h-full bg-[var(--accent-forest)] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="text-[10px] font-semibold text-[var(--text-muted)] tabular-nums">
            {chapterIdx + 1} / {activeStory.chapters.length}
          </span>
        </div>
      </div>

      {/* Story Title */}
      <header className="space-y-2 pt-1">
        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-bronze)]">
          {tText(activeStory.theme, language)} · {activeStory.estimatedMinutes} min
        </div>
        <h1 className="font-editorial text-2xl font-semibold leading-tight text-[var(--text-primary)]">
          {tText(activeStory.title, language)}
        </h1>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          {tText(activeStory.subtitle, language)}
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => void handleSaveOffline()}
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent-bronze)]"
          >
            {offlineSaved ? <Check className="h-3 w-3 text-emerald-600" /> : <Download className="h-3 w-3" />}
            {offlineSaved
              ? language === 'km'
                ? 'រក្សាទុកសម្រាប់អានក្រៅបណ្តាញរួច'
                : 'Saved for Offline'
              : language === 'km'
                ? 'រក្សាទុកអានក្រៅបណ្តាញ'
                : 'Save Offline'}
          </button>
        </div>

        <AudioNarrationBar
          articleId={`story:${activeStory.id}`}
          titleEn={activeStory.title.en}
          titleKm={activeStory.title.km}
          textEn={`${activeStory.title.en}. ${activeStory.summary.en}\n${activeStory.chapters.map((c) => `${c.title.en}. ${c.body.en}`).join('\n')}`}
          textKm={`${activeStory.title.km}។ ${activeStory.summary.km}\n${activeStory.chapters.map((c) => `${c.title.km}។ ${c.body.km}`).join('\n')}`}
          sectionsEn={activeStory.chapters.map((c) => ({
            id: c.id,
            title: c.title.en,
            text: `${c.title.en}. ${c.body.en}`,
          }))}
          sectionsKm={activeStory.chapters.map((c) => ({
            id: c.id,
            title: c.title.km,
            text: `${c.title.km}។ ${c.body.km}`,
          }))}
          routePath={`/stories/${activeStory.id}`}
        />
      </header>

      {/* Scroll-Driven Chapters */}
      <div className="space-y-5">
        {activeStory.chapters.map((ch, idx) => {
          const isCurrent = idx === chapterIdx;
          const photo = ch.photoLandmarkId
            ? getLandmarkPhotos(ch.photoLandmarkId)[0]
            : ch.photoProvinceId
              ? getProvincePhotos(ch.photoProvinceId)[0]
              : undefined;
          return (
            <section
              key={ch.id}
              ref={(el) => {
                chapterRefs.current[idx] = el;
              }}
              data-chapter-index={idx}
              onClick={() => setChapterIdx(idx)}
              className={cn(
                'cursor-pointer space-y-3 rounded-xl border p-3.5 transition',
                isCurrent
                  ? 'border-[var(--accent-forest)] bg-[var(--bg-surface)] shadow-sm'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 opacity-85 hover:opacity-100',
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-editorial text-lg font-semibold leading-snug text-[var(--text-primary)]">
                  {tText(ch.title, language)}
                </h2>
                <Compass
                  className={cn(
                    'mt-1 h-4 w-4 shrink-0',
                    isCurrent ? 'text-[var(--accent-bronze)]' : 'text-[var(--text-muted)]',
                  )}
                />
              </div>

              {photo && (
                <figure className="overflow-hidden rounded-lg border border-[var(--border-subtle)]">
                  <ResponsiveImage
                    src={photo.thumbSrc}
                    alt={language === 'km' ? photo.altKm : photo.altEn}
                    preset="landmark-card"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <figcaption className="bg-[var(--bg-canvas)] px-2.5 py-1 text-[10px] text-[var(--text-muted)]">
                    {photo.photographer} · {photo.license}
                  </figcaption>
                </figure>
              )}

              <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
                {tText(ch.body, language)}
              </p>

              {ch.geographicNote && (
                <p className="border-l-2 border-[var(--accent-mekong)] pl-2.5 text-xs text-[var(--text-muted)]">
                  {tText(ch.geographicNote, language)}
                </p>
              )}
              {ch.historicalNote && (
                <p className="border-l-2 border-[var(--accent-bronze)] pl-2.5 text-xs text-[var(--text-muted)]">
                  {tText(ch.historicalNote, language)}
                </p>
              )}

              {ch.highlightLandmarkId && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/landmark/${ch.highlightLandmarkId}`);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-forest)] hover:underline"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  {language === 'km' ? 'បើកព័ត៌មានលម្អិតទីតាំងនេះ' : 'Explore this landmark'}
                </button>
              )}
            </section>
          );
        })}
      </div>

      {/* Prev / Next Chapter Footer */}
      <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
        <button
          type="button"
          onClick={() => jumpToChapter(chapterIdx - 1)}
          disabled={chapterIdx === 0}
          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] disabled:opacity-40"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          {language === 'km' ? 'ជំពូកមុន' : 'Previous'}
        </button>
        <button
          type="button"
          onClick={() => jumpToChapter(chapterIdx + 1)}
          disabled={chapterIdx === activeStory.chapters.length - 1}
          className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent-forest)] px-3 py-1.5 text-xs font-medium text-[var(--accent-on-primary)] disabled:opacity-40"
        >
          {language === 'km' ? 'ជំពូកបន្ទាប់' : 'Next Chapter'}
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Sources */}
      <footer className="border-t border-[var(--border-subtle)] pt-3 text-xs">
        <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Verified Sources
        </div>
        <ul className="space-y-1 text-[11px] text-[var(--text-muted)]">
          {activeStory.sourceIds.map((sid) => {
            const src = DATA_SOURCES[sid];
            if (!src) return null;
            return (
              <li key={sid}>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[var(--accent-bronze)]"
                >
                  {src.title} <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            );
          })}
        </ul>
      </footer>
    </div>
  );
}
