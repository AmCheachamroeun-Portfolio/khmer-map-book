import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  History,
  MapPin,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { HISTORICAL_EVENTS } from '@/data/historical-events';
import { HISTORICAL_PERIODS } from '@/data/historical-periods';
import { LANDMARKS } from '@/data/landmarks';
import type { HistoricalPeriodId } from '@/schemas/atlas.schema';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';
import { tText } from '@/utils/format';

const ERA_CAMERA_FOCUS: Record<HistoricalPeriodId, { center: [number, number]; zoom: number }> = {
  'prehistoric-funan': { center: [104.97, 11.2], zoom: 7.4 },
  chenla: { center: [105.04, 12.87], zoom: 8.6 },
  'early-angkor': { center: [104.1, 13.52], zoom: 9.0 },
  'classical-angkor': { center: [103.87, 13.42], zoom: 10.6 },
  'bayon-late-angkor': { center: [103.86, 13.44], zoom: 11.0 },
  'post-angkor': { center: [104.76, 11.83], zoom: 9.2 },
  'modern-cambodia': { center: [104.92, 11.56], zoom: 8.2 },
};

export function HistoricalTimelinePanel() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const language = useAtlasStore((s) => s.language);
  const activePeriodId = useAtlasStore((s) => s.activeTimelinePeriodId);
  const setTimelinePeriod = useAtlasStore((s) => s.setTimelinePeriod);
  const requestCamera = useAtlasStore((s) => s.requestCamera);
  const layers = useAtlasStore((s) => s.layers);
  const toggleLayer = useAtlasStore((s) => s.toggleLayer);

  const [isPlaying, setIsPlaying] = useState(false);

  const activeIdx = activePeriodId
    ? HISTORICAL_PERIODS.findIndex((p) => p.id === activePeriodId)
    : -1;

  const selectEraByIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(HISTORICAL_PERIODS.length - 1, idx));
    const era = HISTORICAL_PERIODS[clamped];
    setTimelinePeriod(era.id);
    if (!layers.ancientCapitals) toggleLayer('ancientCapitals');
    const cam = ERA_CAMERA_FOCUS[era.id];
    if (cam) requestCamera({ center: cam.center, zoom: cam.zoom, pitch: 35 });
  };

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      const next = activeIdx < 0 || activeIdx >= HISTORICAL_PERIODS.length - 1 ? 0 : activeIdx + 1;
      selectEraByIndex(next);
    }, 5000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, activeIdx]);

  const selectedPeriod = HISTORICAL_PERIODS.find((p) => p.id === activePeriodId) ?? null;

  const matchingEvents = useMemo(
    () =>
      activePeriodId
        ? HISTORICAL_EVENTS.filter((e) => e.periodId === activePeriodId)
        : HISTORICAL_EVENTS,
    [activePeriodId],
  );

  const matchingLandmarks = useMemo(
    () => (activePeriodId ? LANDMARKS.filter((l) => l.periodId === activePeriodId) : []),
    [activePeriodId],
  );

  return (
    <div className="space-y-4 pb-8">
      <header className="space-y-1">
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 font-editorial text-xl font-semibold text-[var(--text-primary)]">
            <History className="h-4 w-4 text-[var(--accent-bronze)]" />
            {language === 'km' ? 'ម៉ាស៊ីនពេលវេលាប្រវត្តិសាស្ត្រ' : 'Historical Time Machine'}
          </h2>
          {activePeriodId && (
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setTimelinePeriod(null);
              }}
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-bronze)] hover:underline"
            >
              <RotateCcw className="h-3 w-3" />
              {t('timeline.clearPeriod')}
            </button>
          )}
        </div>
        <p className="text-xs text-[var(--text-muted)]">
          {language === 'km'
            ? 'រំកិលតាមសម័យកាលទាំង ៧ និងព្រឹត្តិការណ៍ប្រវត្តិសាស្ត្រផ្ទៀងផ្ទាត់ ពី ៧១.០០០ ឆ្នាំមុន ដល់ឆ្នាំ ២០២៥។'
            : 'Scrub chronologically across 7 Cambodian historical eras and verified events from 71,000 BP to 2025.'}
        </p>
      </header>

      {/* Border & Approximate Geography Honesty Notice */}
      <div className="flex items-start gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 text-[11px] text-[var(--text-muted)]">
        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-bronze)]" />
        <span>
          {language === 'km'
            ? 'ផែនទីបង្ហាញទីតាំងប្រាសាទ និងរាជធានីបុរាណដែលមានភស្តុតាង ដោយមិនបង្កើតព្រំដែននយោបាយបុរាណដោយគ្មានឯកសារឡើយ។'
            : 'Map highlights documented capitals, temples, and event sites without fabricating imprecise ancient political borders.'}
        </span>
      </div>

      {/* Interactive Time Machine Scrubber & Transport Controls */}
      <section className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => selectEraByIndex(activeIdx <= 0 ? 0 : activeIdx - 1)}
              aria-label="Previous historical period"
              className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (!isPlaying && activeIdx < 0) selectEraByIndex(0);
                setIsPlaying((v) => !v);
              }}
              className="inline-flex items-center gap-1 rounded-md bg-[var(--accent-forest)] px-2.5 py-1 text-xs font-medium text-[var(--accent-on-primary)]"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{isPlaying ? (language === 'km' ? 'ផ្អាក' : 'Pause') : (language === 'km' ? 'ដំណើរការ' : 'Play Eras')}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                selectEraByIndex(activeIdx < 0 ? 0 : Math.min(HISTORICAL_PERIODS.length - 1, activeIdx + 1))
              }
              aria-label="Next historical period"
              className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <span className="text-[11px] font-semibold text-[var(--accent-bronze)]">
            {selectedPeriod ? tText(selectedPeriod.dateRange, language) : language === 'km' ? 'គ្រប់សម័យកាល' : 'All Eras'}
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={HISTORICAL_PERIODS.length - 1}
          step={1}
          value={activeIdx >= 0 ? activeIdx : 0}
          onChange={(e) => {
            setIsPlaying(false);
            selectEraByIndex(Number(e.target.value));
          }}
          aria-label="Historical period slider"
          className="w-full accent-[var(--accent-forest)]"
        />

        <div className="flex justify-between text-[9px] font-medium text-[var(--text-muted)]">
          <span>71k BP</span>
          <span>600 CE</span>
          <span>802</span>
          <span>1113</span>
          <span>1181</span>
          <span>1528</span>
          <span>2025</span>
        </div>
      </section>

      {/* Era Pills */}
      <div className="flex flex-wrap gap-1.5">
        {HISTORICAL_PERIODS.map((era, idx) => {
          const isActive = era.id === activePeriodId;
          return (
            <button
              key={era.id}
              type="button"
              onClick={() => {
                setIsPlaying(false);
                if (isActive) setTimelinePeriod(null);
                else selectEraByIndex(idx);
              }}
              className={cn(
                'rounded-full border px-2.5 py-1 text-[11px] font-medium transition',
                isActive
                  ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
              )}
            >
              {tText(era.name, language)}
            </button>
          );
        })}
      </div>

      {/* Selected Era Summary */}
      {selectedPeriod && (
        <section className="space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-xs">
          <div className="font-editorial text-base font-semibold text-[var(--text-primary)]">
            {tText(selectedPeriod.name, language)}
          </div>
          <p className="leading-relaxed text-[var(--text-secondary)]">
            {tText(selectedPeriod.summary, language)}
          </p>
          {selectedPeriod.uncertaintyNote && (
            <p className="rounded bg-[var(--accent-bronze)]/10 p-2 text-[11px] italic text-[var(--text-secondary)]">
              {tText(selectedPeriod.uncertaintyNote, language)}
            </p>
          )}
        </section>
      )}

      {/* Chronological Historical Events Encyclopedia */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            {language === 'km'
              ? `ព្រឹត្តិការណ៍ប្រវត្តិសាស្ត្រ (${matchingEvents.length})`
              : `Historical Events Encyclopedia (${matchingEvents.length})`}
          </h3>
          <Link to="/library" className="text-[11px] font-medium text-[var(--accent-forest)] hover:underline">
            {language === 'km' ? 'បណ្ណាល័យសៀវភៅ →' : 'Digital Library →'}
          </Link>
        </div>

        <ol className="relative space-y-2.5 border-l-2 border-[var(--border-strong)] pl-4">
          {matchingEvents.map((ev) => (
            <li key={ev.id} className="relative rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs">
              <span className="absolute -left-[22px] top-3.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--bg-surface)] bg-[var(--accent-bronze)]" />
              <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] font-semibold text-[var(--accent-bronze)]">
                <span>{tText(ev.dateLabel, language)}</span>
                <span className="text-[var(--text-muted)]">{tText(ev.locationLabel, language)}</span>
              </div>
              <div className="mt-0.5 font-editorial text-sm font-semibold text-[var(--text-primary)]">
                {tText(ev.title, language)}
              </div>
              <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">
                {tText(ev.summary, language)}
              </p>
              <div className="mt-2 space-y-0.5 border-t border-[var(--border-subtle)] pt-1.5 text-[11px] text-[var(--text-muted)]">
                <div>
                  <strong className="text-[var(--text-secondary)]">
                    {language === 'km' ? 'មូលហេតុ៖ ' : 'Context: '}
                  </strong>
                  {tText(ev.causes, language)}
                </div>
                <div>
                  <strong className="text-[var(--text-secondary)]">
                    {language === 'km' ? 'ផលវិបាក៖ ' : 'Legacy: '}
                  </strong>
                  {tText(ev.consequences, language)}
                </div>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {ev.coordinates && (
                  <button
                    type="button"
                    onClick={() =>
                      requestCamera({ center: ev.coordinates!, zoom: 11.2, pitch: 40 })
                    }
                    className="inline-flex items-center gap-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 text-[10px] font-medium text-[var(--accent-forest)] hover:bg-[var(--bg-subtle)]"
                  >
                    <MapPin className="h-3 w-3" />
                    <span>{language === 'km' ? 'ហោះទៅទីតាំង' : 'Fly to Site'}</span>
                  </button>
                )}
                {ev.relatedBookId && (
                  <Link
                    to={`/library/${ev.relatedBookId}`}
                    className="inline-flex items-center gap-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                  >
                    <BookOpen className="h-3 w-3 text-[var(--accent-bronze)]" />
                    <span>{language === 'km' ? 'អានសៀវភៅ' : 'Read Book'}</span>
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Matching Era Landmarks */}
      {selectedPeriod && matchingLandmarks.length > 0 && (
        <section className="space-y-1.5">
          <h3 className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
            {t('timeline.matchingLandmarks')} ({matchingLandmarks.length})
          </h3>
          <ul className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            {matchingLandmarks.map((lm) => (
              <li key={lm.id}>
                <button
                  type="button"
                  onClick={() => {
                    navigate(`/landmark/${lm.id}`);
                    requestCamera({ center: lm.coordinates, zoom: 12.2 });
                  }}
                  className="flex w-full items-center justify-between px-3 py-2 text-left text-xs hover:bg-[var(--bg-subtle)]"
                >
                  <span className="font-medium text-[var(--text-primary)]">
                    {tText(lm.name, language)}
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
