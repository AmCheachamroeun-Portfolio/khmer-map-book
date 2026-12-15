import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Compass } from 'lucide-react';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { GLOSSARY_TERMS } from '@/data/discover-glossary-quiz';
import { getLandmarkPhotos } from '@/data/media';
import type { TempleArchitectureGuide } from '@/schemas/experiences.schema';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';
import { tText } from '@/utils/format';

interface ArchitectureExplorerProps {
  guide: TempleArchitectureGuide;
}

export function ArchitectureExplorer({ guide }: ArchitectureExplorerProps) {
  const language = useAtlasStore((s) => s.language);
  const photos = getLandmarkPhotos(guide.landmarkId);
  const photo = photos[guide.photoIndex] ?? photos[0];
  const [activeId, setActiveId] = useState<string>(guide.hotspots[0]?.id ?? '');

  if (!photo) return null;

  const activeSpot = guide.hotspots.find((h) => h.id === activeId) ?? guide.hotspots[0];
  const linkedGlossary = activeSpot?.glossaryTermId
    ? GLOSSARY_TERMS.find((g) => g.id === activeSpot.glossaryTermId)
    : undefined;

  return (
    <section className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
      <div className="space-y-0.5">
        <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-bronze)]">
          <Compass className="h-3.5 w-3.5" />
          {language === 'km' ? 'ការស្វែងយល់ស្ថាបត្យកម្ម' : 'Interactive Architecture Explorer'}
        </div>
        <h3 className="font-editorial text-base font-semibold text-[var(--text-primary)]">
          {tText(guide.title, language)}
        </h3>
        <p className="text-[11px] text-[var(--text-muted)]">{tText(guide.intro, language)}</p>
      </div>

      {/* Annotated Photograph with Normalized Coordinates */}
      <div className="relative overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
        <ResponsiveImage
          src={photo.src}
          alt={language === 'km' ? photo.altKm : photo.altEn}
          preset="detail"
          className="aspect-[16/10] w-full object-cover"
        />
        {guide.hotspots.map((spot, idx) => {
          const isSelected = spot.id === activeSpot?.id;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => setActiveId(spot.id)}
              aria-pressed={isSelected}
              aria-label={`Architectural hotspot ${idx + 1}: ${tText(spot.title, language)}`}
              style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
              className={cn(
                'absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 text-xs font-bold shadow-md transition',
                isSelected
                  ? 'scale-110 border-[#f7f5ef] bg-[#193c34] text-[#f7f5ef]'
                  : 'border-white/90 bg-black/65 text-white hover:scale-105 hover:bg-[#193c34]',
              )}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Keyboard-Accessible Hotspot Index Buttons */}
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Architectural elements">
        {guide.hotspots.map((spot, idx) => {
          const isSelected = spot.id === activeSpot?.id;
          return (
            <button
              key={spot.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(spot.id)}
              className={cn(
                'rounded-md border px-2 py-1 text-[11px] font-medium transition',
                isSelected
                  ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
              )}
            >
              {idx + 1}. {tText(spot.title, language)}
            </button>
          );
        })}
      </div>

      {/* Active Architectural Explanation */}
      {activeSpot && (
        <div
          role="tabpanel"
          className="space-y-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs"
        >
          <div className="font-semibold text-[var(--text-primary)]">
            {tText(activeSpot.title, language)}
          </div>
          <p className="leading-relaxed text-[var(--text-secondary)]">
            {tText(activeSpot.explanation, language)}
          </p>
          {linkedGlossary && (
            <Link
              to={`/glossary#${linkedGlossary.id}`}
              className="inline-flex items-center gap-1 pt-0.5 text-[11px] font-medium text-[var(--accent-bronze)] hover:underline"
            >
              <BookOpen className="h-3 w-3" />
              {language === 'km' ? 'មើលវចនានុក្រម៖' : 'Glossary term:'}{' '}
              {tText(linkedGlossary.term, language)}
            </Link>
          )}
        </div>
      )}
    </section>
  );
}
