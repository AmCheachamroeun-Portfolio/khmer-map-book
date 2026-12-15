import { useRef, useState } from 'react';
import { ExternalLink, History, Info, MoveHorizontal } from 'lucide-react';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { HISTORICAL_MEDIA } from '@/data/historical-comparisons';
import { getLandmarkPhotos } from '@/data/media';
import type { HistoricalComparison } from '@/schemas/experiences.schema';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { tText } from '@/utils/format';

interface ThenAndNowSliderProps {
  comparison: HistoricalComparison;
}

export function ThenAndNowSlider({ comparison }: ThenAndNowSliderProps) {
  const language = useAtlasStore((s) => s.language);
  const [percent, setPercent] = useState(50);
  const frameRef = useRef<HTMLDivElement | null>(null);

  const thenImg = HISTORICAL_MEDIA[comparison.thenMediaKey];
  const nowPhotos = getLandmarkPhotos(comparison.landmarkId);
  const nowImg = nowPhotos[comparison.nowPhotoIndex] ?? nowPhotos[0];

  if (!thenImg || !nowImg) return null;

  const updateFromClientX = (clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const next = Math.min(96, Math.max(4, ((clientX - rect.left) / rect.width) * 100));
    setPercent(Math.round(next));
  };

  return (
    <section className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
      <div className="space-y-0.5">
        <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-bronze)]">
          <History className="h-3.5 w-3.5" />
          {language === 'km' ? 'ប្រៀបធៀបអតីតកាល និងបច្ចុប្បន្ន' : 'Then & Now Historical Comparison'}
        </div>
        <h3 className="font-editorial text-base font-semibold text-[var(--text-primary)]">
          {tText(comparison.title, language)}
        </h3>
      </div>

      {/* Interactive Comparison Frame */}
      <div
        ref={frameRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.buttons === 1) updateFromClientX(e.clientX);
        }}
        className="relative aspect-[16/10] w-full cursor-ew-resize overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-black select-none touch-none"
      >
        {/* Right / Base Layer: Contemporary Photograph */}
        <ResponsiveImage
          src={nowImg.src}
          alt={tText(comparison.nowCaption, language)}
          preset="detail"
          draggable={false}
          className="h-full w-full object-cover"
        />

        {/* Left / Clipped Layer: Historical Archival Photograph */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
        >
          <ResponsiveImage
            src={thenImg.src}
            alt={tText(comparison.thenCaption, language)}
            preset="detail"
            draggable={false}
            className="h-full w-full object-cover sepia-[0.12]"
          />
        </div>

        {/* Vertical Divider & Drag Handle */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#f7f5ef] shadow-[0_0_8px_rgba(0,0,0,0.65)]"
          style={{ left: `${percent}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#f7f5ef] bg-[#193c34] text-[#f7f5ef] shadow-lg">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        {/* Date Badges */}
        <span className="pointer-events-none absolute top-2.5 left-2.5 rounded bg-black/70 px-2 py-0.5 text-[11px] font-semibold text-[#f3f0e8] backdrop-blur-sm">
          {comparison.thenYear}
        </span>
        <span className="pointer-events-none absolute top-2.5 right-2.5 rounded bg-black/70 px-2 py-0.5 text-[11px] font-semibold text-[#f3f0e8] backdrop-blur-sm">
          {comparison.nowYear}
        </span>
      </div>

      {/* Keyboard-Accessible Slider Control */}
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-semibold text-[var(--text-muted)]">{comparison.thenYear}</span>
        <input
          type="range"
          min={4}
          max={96}
          value={percent}
          onChange={(e) => setPercent(Number(e.target.value))}
          aria-label={`Compare ${comparison.thenYear} historical photograph with ${comparison.nowYear} contemporary photograph`}
          className="h-1.5 flex-1 cursor-pointer accent-[var(--accent-forest)]"
        />
        <span className="text-[10px] font-semibold text-[var(--text-muted)]">{comparison.nowYear}</span>
      </div>

      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
        {tText(comparison.historicalExplanation, language)}
      </p>

      <div className="grid gap-2 text-[11px] text-[var(--text-muted)] sm:grid-cols-2">
        <div className="rounded-md bg-[var(--bg-surface)] p-2">
          <div className="font-semibold text-[var(--text-primary)]">{comparison.thenYear} Archive</div>
          <p className="mt-0.5">{tText(comparison.thenCaption, language)}</p>
          <a
            href={thenImg.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center gap-1 text-[var(--accent-bronze)] hover:underline"
          >
            {thenImg.license} <ExternalLink className="h-2.5 w-2.5" />
          </a>
        </div>
        <div className="rounded-md bg-[var(--bg-surface)] p-2">
          <div className="font-semibold text-[var(--text-primary)]">{comparison.nowYear} View</div>
          <p className="mt-0.5">{tText(comparison.nowCaption, language)}</p>
          <span className="mt-1 block">
            {nowImg.photographer} · {nowImg.license}
          </span>
        </div>
      </div>

      <div className="flex items-start gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-[11px] text-[var(--text-muted)]">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-bronze)]" />
        <span>{tText(comparison.alignmentNote, language)}</span>
      </div>
    </section>
  );
}
