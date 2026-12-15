import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Compass,
  Info,
  Pause,
  Play,
  Square,
} from 'lucide-react';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { getLandmarkById } from '@/data/landmarks';
import { getLandmarkPhotos } from '@/data/media';
import { GUIDED_TOURS } from '@/data/tours';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';
import { tText } from '@/utils/format';

export function GuidedToursPanel() {
  const navigate = useNavigate();
  const language = useAtlasStore((s) => s.language);
  const activeTourId = useAtlasStore((s) => s.activeTourId);
  const tourStopIndex = useAtlasStore((s) => s.tourStopIndex);
  const tourPlaying = useAtlasStore((s) => s.tourPlaying);
  const tourSpeedMs = useAtlasStore((s) => s.tourSpeedMs);
  const savedTourIds = useAtlasStore((s) => s.savedTourIds);

  const startTour = useAtlasStore((s) => s.startTour);
  const stopTour = useAtlasStore((s) => s.stopTour);
  const setTourStopIndex = useAtlasStore((s) => s.setTourStopIndex);
  const setTourPlaying = useAtlasStore((s) => s.setTourPlaying);
  const setTourSpeedMs = useAtlasStore((s) => s.setTourSpeedMs);
  const toggleSavedTour = useAtlasStore((s) => s.toggleSavedTour);
  const requestCamera = useAtlasStore((s) => s.requestCamera);
  const selectLandmark = useAtlasStore((s) => s.selectLandmark);
  const setIs3D = useAtlasStore((s) => s.setIs3D);

  const activeTour = GUIDED_TOURS.find((t) => t.id === activeTourId) ?? null;

  // Fly map camera whenever active tour or stop index changes
  useEffect(() => {
    if (!activeTour) return;
    const stop = activeTour.stops[tourStopIndex];
    if (!stop) return;
    const lm = getLandmarkById(stop.landmarkId);
    if (!lm) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (stop.pitch >= 50) setIs3D(true);
    selectLandmark(lm.id, lm.provinceId);
    requestCamera({
      center: lm.coordinates,
      zoom: stop.zoom,
      pitch: prefersReduced ? 0 : stop.pitch,
      bearing: prefersReduced ? 0 : stop.bearing,
    });
  }, [activeTour, tourStopIndex, requestCamera, selectLandmark, setIs3D]);

  // Auto-advance timer when playing
  useEffect(() => {
    if (!activeTour || !tourPlaying) return;
    const timer = window.setInterval(() => {
      const next = (tourStopIndex + 1) % activeTour.stops.length;
      setTourStopIndex(next);
    }, tourSpeedMs);
    return () => window.clearInterval(timer);
  }, [activeTour, tourPlaying, tourStopIndex, tourSpeedMs, setTourStopIndex]);

  return (
    <div className="space-y-4 pb-8">
      <header className="space-y-1 border-b border-[var(--border-subtle)] pb-3.5">
        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-bronze)]">
          {language === 'km' ? 'ដំណើរហោះទស្សនាលើផែនទី' : 'Guided Geographic Flyovers'}
        </div>
        <h2 className="font-editorial text-2xl font-semibold text-[var(--text-primary)]">
          {language === 'km' ? 'ដំណើរទស្សនាណែនាំ' : 'Guided Tours'}
        </h2>
        <p className="text-xs text-[var(--text-muted)]">
          {language === 'km'
            ? 'ជ្រើសរើសដំណើរទស្សនាដើម្បីហោះមើលទីតាំងប្រវត្តិសាស្ត្រ និងធម្មជាតិសំខាន់ៗតាមលំដាប់។'
            : 'Ordered aerial map flyovers curated across UNESCO sites, temples, mountains, and coasts.'}
        </p>
      </header>

      <div className="flex items-start gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 text-[11px] text-[var(--text-muted)]">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-mekong)]" />
        <span>
          {language === 'km'
            ? 'ដំណើរទស្សនាទាំងនេះជាបទពិសោធន៍ហោះមើលភូមិសាស្ត្រលើផែនទី មិនមែនជាការណែនាំផ្លូវបើកបរទេ។'
            : 'Guided tours are geographic map exploration flyovers, not turn-by-turn road navigation.'}
        </span>
      </div>

      {/* Active Tour Playback Controls */}
      {activeTour && (() => {
        const stop = activeTour.stops[tourStopIndex];
        const lm = stop ? getLandmarkById(stop.landmarkId) : undefined;
        const photo = lm ? getLandmarkPhotos(lm.id)[0] : undefined;
        return (
          <section className="space-y-3 rounded-xl border border-[var(--accent-forest)] bg-[var(--bg-surface)] p-3.5 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-semibold text-[var(--accent-forest)]">
                {tText(activeTour.title, language)}
              </div>
              <button
                type="button"
                onClick={stopTour}
                className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] px-2 py-1 text-[11px] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
              >
                <Square className="h-3 w-3" />
                {language === 'km' ? 'បញ្ឈប់' : 'Stop'}
              </button>
            </div>

            {photo && (
              <ResponsiveImage
                src={photo.thumbSrc}
                alt={language === 'km' ? photo.altKm : photo.altEn}
                preset="landmark-card"
                className="aspect-[16/9] w-full rounded-lg object-cover"
              />
            )}

            {lm && stop && (
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => navigate(`/landmark/${lm.id}`)}
                    className="font-editorial text-lg font-semibold text-[var(--text-primary)] hover:underline"
                  >
                    {tText(lm.name, language)}
                  </button>
                  <span className="text-[11px] font-medium text-[var(--text-muted)] tabular-nums">
                    {tourStopIndex + 1} / {activeTour.stops.length}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {tText(stop.narration, language)}
                </p>
              </div>
            )}

            {/* Playback bar */}
            <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    setTourStopIndex(
                      (tourStopIndex - 1 + activeTour.stops.length) % activeTour.stops.length,
                    )
                  }
                  aria-label="Previous stop"
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] hover:bg-[var(--bg-subtle)]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setTourPlaying(!tourPlaying)}
                  aria-label={tourPlaying ? 'Pause tour' : 'Resume tour'}
                  className="inline-flex h-8 items-center gap-1 rounded-md bg-[var(--accent-forest)] px-3 text-xs font-medium text-[var(--accent-on-primary)]"
                >
                  {tourPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {tourPlaying
                    ? language === 'km'
                      ? 'ផ្អាក'
                      : 'Pause'
                    : language === 'km'
                      ? 'បន្ត'
                      : 'Resume'}
                </button>
                <button
                  type="button"
                  onClick={() => setTourStopIndex((tourStopIndex + 1) % activeTour.stops.length)}
                  aria-label="Next stop"
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] hover:bg-[var(--bg-subtle)]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <select
                value={tourSpeedMs}
                onChange={(e) => setTourSpeedMs(Number(e.target.value))}
                aria-label="Tour pace"
                className="h-8 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 text-[11px] text-[var(--text-secondary)]"
              >
                <option value={4000}>Fast (4s)</option>
                <option value={6000}>Balanced (6s)</option>
                <option value={9000}>Relaxed (9s)</option>
              </select>
            </div>
          </section>
        );
      })()}

      {/* Tour Catalog */}
      <div className="space-y-2.5">
        {GUIDED_TOURS.map((tour) => {
          const isCurrent = tour.id === activeTourId;
          const isSaved = savedTourIds.includes(tour.id);
          return (
            <div
              key={tour.id}
              className={cn(
                'rounded-xl border p-3.5 transition',
                isCurrent
                  ? 'border-[var(--accent-bronze)] bg-[var(--accent-bronze)]/5'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]',
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-bronze)]">
                    {tText(tour.theme, language)} · {tour.stops.length}{' '}
                    {language === 'km' ? 'ទីតាំង' : 'stops'}
                  </div>
                  <h3 className="mt-0.5 font-editorial text-base font-semibold text-[var(--text-primary)]">
                    {tText(tour.title, language)}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => toggleSavedTour(tour.id)}
                  aria-label="Save tour"
                  aria-pressed={isSaved}
                  className={cn(
                    'rounded-md p-1.5 transition',
                    isSaved ? 'text-[var(--accent-bronze)]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]',
                  )}
                >
                  <Bookmark className={cn('h-4 w-4', isSaved && 'fill-current')} />
                </button>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                {tText(tour.description, language)}
              </p>
              <div className="mt-2.5 flex items-center justify-between">
                <div className="flex flex-wrap gap-1 text-[10px] text-[var(--text-muted)]">
                  {tour.stops.slice(0, 3).map((s) => (
                    <span key={s.landmarkId} className="rounded bg-[var(--bg-canvas)] px-1.5 py-0.5">
                      {getLandmarkById(s.landmarkId)?.name[language]}
                    </span>
                  ))}
                  {tour.stops.length > 3 && <span>+{tour.stops.length - 3}</span>}
                </div>
                <button
                  type="button"
                  onClick={() => startTour(tour.id)}
                  className="inline-flex items-center gap-1 rounded-md bg-[var(--accent-forest)] px-2.5 py-1.5 text-xs font-medium text-[var(--accent-on-primary)] transition hover:bg-[var(--accent-forest-hover)]"
                >
                  <Compass className="h-3.5 w-3.5" />
                  {language === 'km' ? 'ចាប់ផ្តើម' : 'Start Tour'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
