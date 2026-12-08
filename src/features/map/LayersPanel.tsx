import { useTranslation } from 'react-i18next';
import { BarChart3, Layers, Mountain } from 'lucide-react';
import { MAP_STYLE_OPTIONS } from '@/features/map/mapStyles';
import { useAtlasStore, type ChoroplethMetric, type LayerVisibility } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';

export function LayersPanel() {
  const { t } = useTranslation();
  const mapStyle = useAtlasStore((s) => s.mapStyle);
  const layers = useAtlasStore((s) => s.layers);
  const choroplethMetric = useAtlasStore((s) => s.choroplethMetric);
  const is3D = useAtlasStore((s) => s.is3D);
  const terrainExaggeration = useAtlasStore((s) => s.terrainExaggeration);

  const setMapStyle = useAtlasStore((s) => s.setMapStyle);
  const toggleLayer = useAtlasStore((s) => s.toggleLayer);
  const setChoroplethMetric = useAtlasStore((s) => s.setChoroplethMetric);
  const setIs3D = useAtlasStore((s) => s.setIs3D);
  const setTerrainExaggeration = useAtlasStore((s) => s.setTerrainExaggeration);

  const layerItems: { key: keyof LayerVisibility; label: string }[] = [
    { key: 'countryBoundary', label: t('map.layers.countryBoundary') },
    { key: 'provinceBoundaries', label: t('map.layers.provinceBoundaries') },
    { key: 'districtBoundaries', label: t('map.layers.districtBoundaries') },
    { key: 'provinceLabels', label: t('map.layers.provinceLabels') },
    { key: 'landmarks', label: t('map.layers.landmarks') },
    { key: 'hillshade', label: t('map.layers.hillshade') },
    { key: 'extrusion3dStats', label: t('map.layers.extrusion3dStats') },
  ];

  const choroplethOptions: { id: ChoroplethMetric; label: string }[] = [
    { id: 'none', label: t('map.layers.choroplethNone') },
    { id: 'population', label: t('map.layers.choroplethPop') },
    { id: 'density', label: t('map.layers.choroplethDensity') },
    { id: 'area', label: t('map.layers.choroplethArea') },
  ];

  return (
    <div className="space-y-5 pb-6">
      <header>
        <h2 className="flex items-center gap-2 font-editorial text-xl font-semibold text-[var(--text-primary)]">
          <Layers className="h-4 w-4 text-[var(--accent-bronze)]" />
          {t('map.layers.title')}
        </h2>
      </header>

      {/* Map Styles Grid */}
      <section className="space-y-2">
        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Base Map Style
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {MAP_STYLE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setMapStyle(opt.id)}
              className={cn(
                'flex items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-xs font-medium transition',
                mapStyle === opt.id
                  ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]',
              )}
            >
              <span
                className="h-3 w-3 shrink-0 rounded-full border border-black/20"
                style={{ backgroundColor: opt.badgeColor }}
              />
              <span className="truncate">{t(`map.styles.${opt.id}`)}</span>
            </button>
          ))}
        </div>
      </section>

      {/* 3D Terrain Section */}
      <section className="space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
            <Mountain className="h-4 w-4 text-[var(--accent-forest)]" />
            <span>{t('map.controls.toggle3D')}</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={is3D}
            onClick={() => setIs3D(!is3D)}
            className={cn(
              'relative h-5 w-9 rounded-full transition',
              is3D ? 'bg-[var(--accent-forest)]' : 'bg-[var(--border-strong)]',
            )}
          >
            <span
              className={cn(
                'absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white transition-transform',
                is3D && 'translate-x-4',
              )}
            />
          </button>
        </div>
        {is3D && (
          <div className="space-y-1 pt-1">
            <div className="flex justify-between text-[11px] text-[var(--text-muted)]">
              <span>{t('map.controls.exaggeration')}</span>
              <span className="tabular-nums">{terrainExaggeration.toFixed(1)}×</span>
            </div>
            <input
              type="range"
              min={0.8}
              max={2.6}
              step={0.1}
              value={terrainExaggeration}
              onChange={(e) => setTerrainExaggeration(Number(e.target.value))}
              className="h-1.5 w-full cursor-pointer accent-[var(--accent-bronze)]"
            />
          </div>
        )}
      </section>

      {/* Statistical Choropleth Selector */}
      <section className="space-y-2">
        <h3 className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          <BarChart3 className="h-3.5 w-3.5" />
          {t('map.layers.choropleth')}
        </h3>
        <div className="grid grid-cols-2 gap-1.5">
          {choroplethOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setChoroplethMetric(opt.id)}
              className={cn(
                'rounded-lg border px-2.5 py-1.5 text-left text-xs font-medium transition',
                choroplethMetric === opt.id
                  ? 'border-[var(--accent-bronze)] bg-[var(--accent-bronze)]/15 text-[var(--text-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </section>

      {/* Layer Visibility Toggles */}
      <section className="space-y-1.5">
        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Vector Overlays
        </h3>
        <div className="divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          {layerItems.map(({ key, label }) => (
            <label
              key={key}
              className="flex cursor-pointer items-center justify-between px-3 py-2.5 text-xs text-[var(--text-primary)]"
            >
              <span>{label}</span>
              <input
                type="checkbox"
                checked={layers[key]}
                onChange={() => toggleLayer(key)}
                className="h-4 w-4 accent-[var(--accent-forest)]"
              />
            </label>
          ))}
        </div>
      </section>
    </div>
  );
}
