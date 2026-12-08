import { useState } from 'react';
import { Compass, Info } from 'lucide-react';
import { AudioNarrationBar } from '@/components/AudioNarrationBar';
import type { TempleComplexPlan } from '@/data/temple-complexes';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';
import { tText } from '@/utils/format';

interface TempleComplexExplorerProps {
  plan: TempleComplexPlan;
}

/**
 * Interactive Architectural Temple Complex Plan Explorer
 * Renders a clearly labeled educational schematic plan (moats, causeways, gopuras,
 * concentric galleries, central towers) with clickable architectural zones synchronized
 * with the 3D map camera and bilingual narration.
 */
export function TempleComplexExplorer({ plan }: TempleComplexExplorerProps) {
  const language = useAtlasStore((s) => s.language);
  const requestCamera = useAtlasStore((s) => s.requestCamera);
  const setIs3D = useAtlasStore((s) => s.setIs3D);
  const [activeZoneId, setActiveZoneId] = useState<string>(plan.zones[0]?.id ?? '');

  const activeZone = plan.zones.find((z) => z.id === activeZoneId) ?? plan.zones[0];

  const handleFlyToZone = (coords: [number, number]) => {
    setIs3D(true);
    requestCamera({ center: coords, zoom: 16.2, pitch: 58, bearing: 20 });
  };

  return (
    <section
      aria-label={tText(plan.name, language)}
      className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5"
    >
      <div className="space-y-1">
        <div className="text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-bronze)]">
          {language === 'km' ? 'ប្លង់ស្ថាបត្យកម្មប្រាសាទអន្តរកម្ម' : 'Interactive Temple Complex Explorer'}
        </div>
        <h3 className="font-editorial text-base font-semibold text-[var(--text-primary)]">
          {tText(plan.name, language)}
        </h3>
        <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-[11px] text-[var(--text-secondary)]">
          <span>{tText(plan.orientation, language)}</span>
          <span>·</span>
          <span>{tText(plan.dimensionsLabel, language)}</span>
        </div>
      </div>

      {/* Schematic SVG Architectural Footprint */}
      <div className="relative overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[#efe7d7] dark:bg-[#19221e]">
        <svg
          viewBox="0 0 400 220"
          className="h-48 w-full"
          role="img"
          aria-label={`Schematic plan of ${plan.name.en}`}
        >
          {plan.planLayout === 'angkor-wat' && (
            <g>
              {/* Outer Moat */}
              <rect x="16" y="14" width="368" height="192" rx="4" fill="none" stroke="#4f829c" strokeWidth="14" opacity="0.45" />
              {/* Outer Enclosure Wall */}
              <rect x="46" y="34" width="318" height="152" fill="#e2d5bc" fillOpacity="0.45" stroke="#85582e" strokeWidth="1.5" />
              {/* Western Causeway */}
              <line x1="16" y1="110" x2="225" y2="110" stroke="#7f5529" strokeWidth="6" />
              {/* Twin Reflection Ponds */}
              <rect x="132" y="66" width="30" height="20" rx="2" fill="#4f829c" opacity="0.55" />
              <rect x="132" y="134" width="30" height="20" rx="2" fill="#4f829c" opacity="0.55" />
              {/* Libraries */}
              <rect x="168" y="60" width="16" height="14" fill="#85582e" opacity="0.7" />
              <rect x="168" y="146" width="16" height="14" fill="#85582e" opacity="0.7" />
              {/* Third Enclosure Bas-Relief Gallery */}
              <rect x="218" y="54" width="122" height="112" fill="#c6ad8b" fillOpacity="0.45" stroke="#7f5529" strokeWidth="2" />
              {/* Second Enclosure */}
              <rect x="248" y="72" width="76" height="76" fill="#a5824e" fillOpacity="0.35" stroke="#7f5529" strokeWidth="1.5" />
              {/* Bakan Central Quincunx 5 Towers */}
              <rect x="274" y="88" width="44" height="44" fill="#7f5529" fillOpacity="0.5" stroke="#5a3c1c" strokeWidth="1.5" />
              <circle cx="296" cy="110" r="6" fill="#7f5529" />
              <circle cx="280" cy="94" r="3.5" fill="#7f5529" />
              <circle cx="312" cy="94" r="3.5" fill="#7f5529" />
              <circle cx="280" cy="126" r="3.5" fill="#7f5529" />
              <circle cx="312" cy="126" r="3.5" fill="#7f5529" />
            </g>
          )}

          {plan.planLayout === 'bayon' && (
            <g>
              <rect x="52" y="26" width="296" height="168" fill="#e2d5bc" fillOpacity="0.4" stroke="#85582e" strokeWidth="2" />
              <rect x="96" y="50" width="208" height="120" fill="#c6ad8b" fillOpacity="0.4" stroke="#7f5529" strokeWidth="1.5" />
              <rect x="136" y="70" width="128" height="80" fill="#a5824e" fillOpacity="0.4" stroke="#7f5529" strokeWidth="1.5" />
              {/* Circular Central Massif */}
              <circle cx="200" cy="110" r="24" fill="#7f5529" fillOpacity="0.65" stroke="#5a3c1c" strokeWidth="2" />
              {/* Eastern Approach Terrace */}
              <rect x="304" y="96" width="64" height="28" fill="#85582e" fillOpacity="0.45" />
            </g>
          )}

          {plan.planLayout === 'preah-vihear' && (
            <g>
              {/* Escarpment Cliff Contour */}
              <path d="M 320 20 Q 375 110 320 200 L 390 200 L 390 20 Z" fill="#2f5e52" opacity="0.25" />
              {/* Axial Causeway */}
              <line x1="40" y1="110" x2="335" y2="110" stroke="#7f5529" strokeWidth="5" />
              {/* Five Gopuras along N-S axis */}
              {[64, 130, 200, 268, 326].map((x, idx) => (
                <rect
                  key={x}
                  x={x - 16}
                  y={idx === 2 ? 78 : 88}
                  width="32"
                  height={idx === 2 ? 64 : 44}
                  fill="#85582e"
                  fillOpacity={0.35 + idx * 0.1}
                  stroke="#5a3c1c"
                  strokeWidth="1.5"
                />
              ))}
            </g>
          )}

          {plan.planLayout === 'koh-ker' && (
            <g>
              {/* Rahal Reservoir */}
              <rect x="26" y="42" width="96" height="136" rx="4" fill="#4f829c" opacity="0.4" stroke="#356c85" strokeWidth="1.5" />
              {/* Causeway to Prasat Krahom & 7-tier Pyramid */}
              <line x1="122" y1="110" x2="320" y2="110" stroke="#7f5529" strokeWidth="4" />
              <rect x="180" y="76" width="44" height="68" fill="#a85a47" fillOpacity="0.55" stroke="#7c3a2a" strokeWidth="1.5" />
              {/* Concentric 7-tier Prang Pyramid */}
              {[64, 54, 44, 34, 24, 14].map((sz, i) => (
                <rect
                  key={sz}
                  x={320 - sz / 2}
                  y={110 - sz / 2}
                  width={sz}
                  height={sz}
                  fill="#85582e"
                  fillOpacity={0.18 + i * 0.12}
                  stroke="#5a3c1c"
                  strokeWidth="1"
                />
              ))}
            </g>
          )}

          {/* Compass Rose */}
          <text x="382" y="24" textAnchor="end" fontSize="9" fill="#5c6b66" fontWeight="600">
            N ↑
          </text>
        </svg>

        {/* Interactive Numbered Hotspot Buttons */}
        {plan.zones.map((zone) => {
          const isSelected = activeZone?.id === zone.id;
          return (
            <button
              key={zone.id}
              type="button"
              onClick={() => setActiveZoneId(zone.id)}
              style={{ left: `${zone.xPct}%`, top: `${zone.yPct}%` }}
              aria-label={`${zone.code}. ${tText(zone.name, language)}`}
              aria-pressed={isSelected}
              className={cn(
                'absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 text-[11px] font-bold shadow transition',
                isSelected
                  ? 'scale-115 border-white bg-[var(--accent-bronze)] text-white ring-2 ring-[var(--accent-bronze)]/50'
                  : 'border-white bg-[var(--accent-forest)] text-[var(--accent-on-primary)] hover:scale-110',
              )}
            >
              {zone.code}
            </button>
          );
        })}
      </div>

      {/* Selected Zone Detail */}
      {activeZone && (
        <div className="space-y-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-bronze)]">
                #{activeZone.code} · {activeZone.kind}
              </div>
              <h4 className="font-semibold text-[var(--text-primary)]">
                {tText(activeZone.name, language)}
              </h4>
            </div>
            <button
              type="button"
              onClick={() => handleFlyToZone(activeZone.coordinates)}
              className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[var(--accent-forest)] px-2 py-1 text-[10px] font-medium text-[var(--accent-on-primary)] hover:bg-[var(--accent-forest-hover)]"
            >
              <Compass className="h-3 w-3" />
              {language === 'km' ? 'ហោះ 3D' : 'Fly 3D'}
            </button>
          </div>
          <p className="leading-relaxed text-[var(--text-secondary)]">
            {tText(activeZone.summary, language)}
          </p>
          <p className="text-[11px] text-[var(--text-muted)]">
            {tText(activeZone.architecturalNote, language)}
          </p>
          <AudioNarrationBar
            articleId={`complex:${plan.landmarkId}:${activeZone.id}`}
            titleEn={activeZone.name.en}
            titleKm={activeZone.name.km}
            textEn={`${activeZone.name.en}. ${activeZone.summary.en} ${activeZone.architecturalNote.en}`}
            textKm={`${activeZone.name.km}។ ${activeZone.summary.km} ${activeZone.architecturalNote.km}`}
          />
        </div>
      )}

      <div className="flex items-start gap-1.5 text-[10px] text-[var(--text-muted)]">
        <Info className="mt-0.5 h-3 w-3 shrink-0" />
        <span>{tText(plan.schematicDisclaimer, language)}</span>
      </div>
    </section>
  );
}
