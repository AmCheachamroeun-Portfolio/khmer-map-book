import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, ChevronRight, History, RotateCcw } from 'lucide-react';
import { HISTORICAL_PERIODS } from '@/data/historical-periods';
import { LANDMARKS } from '@/data/landmarks';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';
import { tText } from '@/utils/format';

export function HistoricalTimelinePanel() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const language = useAtlasStore((s) => s.language);
  const activePeriodId = useAtlasStore((s) => s.activeTimelinePeriodId);
  const setTimelinePeriod = useAtlasStore((s) => s.setTimelinePeriod);
  const requestCamera = useAtlasStore((s) => s.requestCamera);

  const selectedPeriod = HISTORICAL_PERIODS.find((p) => p.id === activePeriodId) ?? null;
  const matchingLandmarks = activePeriodId
    ? LANDMARKS.filter((l) => l.periodId === activePeriodId)
    : [];

  return (
    <div className="space-y-4 pb-8">
      <header className="space-y-1">
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 font-editorial text-xl font-semibold text-[var(--text-primary)]">
            <History className="h-4 w-4 text-[var(--accent-bronze)]" />
            {t('timeline.title')}
          </h2>
          {activePeriodId && (
            <button
              type="button"
              onClick={() => setTimelinePeriod(null)}
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-bronze)] hover:underline"
            >
              <RotateCcw className="h-3 w-3" />
              {t('timeline.clearPeriod')}
            </button>
          )}
        </div>
        <p className="text-xs text-[var(--text-muted)]">{t('timeline.subtitle')}</p>
      </header>

      {/* Border Accuracy Disclaimer */}
      <div className="flex items-start gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 text-[11px] text-[var(--text-muted)]">
        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-bronze)]" />
        <span>{t('timeline.borderDisclaimer')}</span>
      </div>

      {/* Interactive Era Selector */}
      <ol className="relative space-y-2 border-l-2 border-[var(--border-strong)] pl-4">
        {HISTORICAL_PERIODS.map((era) => {
          const isActive = era.id === activePeriodId;
          const count = LANDMARKS.filter((l) => l.periodId === era.id).length;
          return (
            <li key={era.id} className="relative">
              <span
                className="absolute -left-[22px] top-3 h-3 w-3 rounded-full border-2 border-[var(--bg-surface)]"
                style={{ backgroundColor: era.color }}
              />
              <button
                type="button"
                onClick={() => setTimelinePeriod(isActive ? null : era.id)}
                className={cn(
                  'w-full rounded-xl border p-3 text-left transition',
                  isActive
                    ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)]/10'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)]/60',
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-[var(--accent-bronze)]">
                    {tText(era.dateRange, language)}
                  </span>
                  <span className="rounded bg-[var(--bg-canvas)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-muted)] tabular-nums">
                    {count} {language === 'km' ? 'ទីតាំង' : 'sites'}
                  </span>
                </div>
                <div className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                  {tText(era.name, language)}
                </div>
                <p className="mt-1 line-clamp-2 text-xs text-[var(--text-secondary)]">
                  {tText(era.summary, language)}
                </p>
              </button>
            </li>
          );
        })}
      </ol>

      {/* Active Period Details & Matching Landmarks */}
      {selectedPeriod && (
        <section className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              {t('timeline.associatedRulers')}
            </h3>
            <ul className="mt-1 space-y-0.5 text-xs text-[var(--text-primary)]">
              {selectedPeriod.associatedRulers.map((r, i) => (
                <li key={i}>• {tText(r, language)}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              {t('timeline.milestones')}
            </h3>
            <ul className="mt-1 space-y-1 text-xs text-[var(--text-secondary)]">
              {selectedPeriod.culturalMilestones.map((m, i) => (
                <li key={i}>• {tText(m, language)}</li>
              ))}
            </ul>
          </div>

          {selectedPeriod.uncertaintyNote && (
            <p className="rounded-md bg-[var(--accent-bronze)]/10 p-2 text-[11px] text-[var(--text-secondary)]">
              {tText(selectedPeriod.uncertaintyNote, language)}
            </p>
          )}

          <div>
            <h3 className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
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
          </div>
        </section>
      )}
    </div>
  );
}
