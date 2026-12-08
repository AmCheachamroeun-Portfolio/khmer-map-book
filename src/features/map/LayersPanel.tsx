import { useTranslation } from 'react-i18next';
import { BarChart3, Globe2, Layers, Mountain } from 'lucide-react';
import { ADMIN_DATASET_METADATA } from '@/data/geographic-names';
import type { MapLabelMode } from '@/features/map/khmerLabelRenderer';
import { MAP_STYLE_OPTIONS } from '@/features/map/mapStyles';
import {
  useAtlasStore,
  type ChoroplethMetric,
  type LayerVisibility,
  type MapDisplayMode,
} from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';

export function LayersPanel() {
  const { t } = useTranslation();
  const language = useAtlasStore((s) => s.language);
  const mapLabelMode = useAtlasStore((s) => s.mapLabelMode);
  const mapStyle = useAtlasStore((s) => s.mapStyle);
  const mapDisplayMode = useAtlasStore((s) => s.mapDisplayMode);
  const layers = useAtlasStore((s) => s.layers);
  const choroplethMetric = useAtlasStore((s) => s.choroplethMetric);
  const choroplethOpacity = useAtlasStore((s) => s.choroplethOpacity);
  const is3D = useAtlasStore((s) => s.is3D);
  const terrainExaggeration = useAtlasStore((s) => s.terrainExaggeration);

  const setMapLabelMode = useAtlasStore((s) => s.setMapLabelMode);
  const setMapStyle = useAtlasStore((s) => s.setMapStyle);
  const setMapDisplayMode = useAtlasStore((s) => s.setMapDisplayMode);
  const toggleLayer = useAtlasStore((s) => s.toggleLayer);
  const setChoroplethMetric = useAtlasStore((s) => s.setChoroplethMetric);
  const setChoroplethOpacity = useAtlasStore((s) => s.setChoroplethOpacity);
  const setIs3D = useAtlasStore((s) => s.setIs3D);
  const setTerrainExaggeration = useAtlasStore((s) => s.setTerrainExaggeration);

  const labelModeOptions: { id: MapLabelMode; en: string; km: string }[] = [
    { id: 'en', en: 'English Only', km: 'អង់គ្លេស' },
    { id: 'km', en: 'Khmer Only (ខ្មែរ)', km: 'ភាសាខ្មែរ' },
    { id: 'bilingual', en: 'Bilingual (ខ្មែរ + EN)', km: 'ពីរភាសា (ខ្មែរ + EN)' },
  ];

  const layerItems: { key: keyof LayerVisibility; en: string; km: string; meta?: string }[] = [
    { key: 'countryBoundary', en: t('map.layers.countryBoundary'), km: t('map.layers.countryBoundary'), meta: '2017' },
    { key: 'provinceBoundaries', en: t('map.layers.provinceBoundaries'), km: t('map.layers.provinceBoundaries'), meta: '25 · 2017' },
    { key: 'districtBoundaries', en: t('map.layers.districtBoundaries'), km: t('map.layers.districtBoundaries'), meta: '197 · 2014' },
    { key: 'provinceLabels', en: 'Province & Capital Labels', km: 'ឈ្មោះខេត្ត និងរាជធានី' },
    { key: 'districtLabels', en: 'District / Khan Labels (Zoom ≥ 8.4)', km: 'ឈ្មោះស្រុក-ក្រុង-ខណ្ឌ (Zoom ≥ 8.4)' },
    { key: 'physicalLabels', en: 'Rivers, Lakes & Mountains Labels', km: 'ឈ្មោះទន្លេ បឹង និងភ្នំ' },
    { key: 'waterways', en: 'Major Waterways & Tonle Sap', km: 'ទន្លេមេគង្គ បឹងទន្លេសាប និងដៃទន្លេ', meta: 'MRC' },
    { key: 'landmarks', en: t('map.layers.landmarks'), km: t('map.layers.landmarks') },
    { key: 'landmarkClusters', en: 'Numbered Landmark Clusters', km: 'ចង្កោមទីតាំងមានលេខរាប់' },
    { key: 'landmarkLabels', en: 'Landmark & Temple Labels (Zoom ≥ 9.2)', km: 'ឈ្មោះប្រាសាទ និងទីតាំង (Zoom ≥ 9.2)' },
    { key: 'ancientCapitals', en: 'Ancient Capitals & Political Centers', km: 'រាជធានីបុរាណកម្ពុជា (១០)' },
    { key: 'hillshade', en: t('map.layers.hillshade'), km: t('map.layers.hillshade'), meta: 'AWS DEM' },
    { key: 'extrusion3dStats', en: t('map.layers.extrusion3dStats'), km: t('map.layers.extrusion3dStats'), meta: 'CIPS 2024' },
  ];

  const choroplethOptions: {
    id: ChoroplethMetric;
    labelEn: string;
    labelKm: string;
    source: string;
    unit: string;
  }[] = [
    { id: 'none', labelEn: 'Off', labelKm: 'បិទ', source: '', unit: '' },
    {
      id: 'population',
      labelEn: 'Population (2024)',
      labelKm: 'ប្រជាជន (២០២៤)',
      source: 'NIS CIPS 2024',
      unit: 'persons',
    },
    {
      id: 'density',
      labelEn: 'Density (per km²)',
      labelKm: 'ដង់ស៊ីតេ (នាក់/គ.ម²)',
      source: 'NIS CIPS 2024',
      unit: 'persons / km²',
    },
    {
      id: 'area',
      labelEn: 'Land Area (km²)',
      labelKm: 'ផ្ទៃដី (គ.ម²)',
      source: 'NIS / MLMUPC',
      unit: 'km²',
    },
    {
      id: 'growth2019to2024',
      labelEn: 'Pop. Growth (2019–24)',
      labelKm: 'កំណើនប្រជាជន (២០១៩–២៤)',
      source: 'NIS Census 2019 vs CIPS 2024',
      unit: '% change',
    },
  ];

  const activeMetricMeta = choroplethOptions.find((o) => o.id === choroplethMetric);

  return (
    <div className="space-y-5 pb-6">
      <header>
        <h2 className="flex items-center gap-2 font-editorial text-xl font-semibold text-[var(--text-primary)]">
          <Layers className="h-4 w-4 text-[var(--accent-bronze)]" />
          {t('map.layers.title')}
        </h2>
        <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-muted)]">
          {language === 'km'
            ? 'គ្រប់គ្រងភាសាឈ្មោះលើផែនទី ស្រទាប់ភូមិសាស្ត្រ ទិន្នន័យស្ថិតិ និងសណ្ឋានដី 3D។'
            : 'Configure map label language independently from UI language, thematic statistical shading, hydrology, and 3D terrain.'}
        </p>
      </header>

      {/* Independent Map Label Language Mode */}
      <section className="space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          <Globe2 className="h-3.5 w-3.5 text-[var(--accent-bronze)]" />
          <span>{language === 'km' ? 'ភាសាឈ្មោះលើផែនទី' : 'Map Label Language'}</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {labelModeOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setMapLabelMode(opt.id)}
              aria-pressed={mapLabelMode === opt.id}
              className={cn(
                'rounded-lg border px-2 py-1.5 text-center text-[11px] font-medium transition',
                mapLabelMode === opt.id
                  ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
              )}
            >
              {language === 'km' ? opt.km : opt.en}
            </button>
          ))}
        </div>
        <p className="text-[10px] text-[var(--text-muted)]">
          {language === 'km'
            ? 'ឈ្មោះភាសាខ្មែរលើផែនទីត្រូវបានរៀបចំតាមស្តង់ដារ Unicode និង Noto Sans Khmer ដោយប្រើប្រព័ន្ធ Canvas Sprite។'
            : 'Khmer map labels render via browser-shaped Canvas 2D sprites (Noto Sans Khmer) for accurate subscripts and vowels.'}
        </p>
      </section>

      {/* Map Display Mode (Decluttered Exploration) */}
      <section className="space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          {language === 'km' ? 'របៀបបង្ហាញទីតាំងលើផែនទី' : 'Landmark Display Mode'}
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {(
            [
              ['all', 'All Landmarks', 'ទីតាំងទាំងអស់'],
              ['essential', 'Essential Only', 'ទីតាំងសំខាន់ៗប៉ុណ្ណោះ'],
              ['heritage', 'Heritage & Temples', 'ប្រាសាទ និងបេតិកភណ្ឌ'],
              ['nature', 'Natural Geography', 'ភូមិសាស្ត្រធម្មជាតិ'],
              ['historical', 'Historical Sites', 'ទីតាំងប្រវត្តិសាស្ត្រ'],
            ] as [MapDisplayMode, string, string][]
          ).map(([id, en, km]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMapDisplayMode(id)}
              aria-pressed={mapDisplayMode === id}
              className={cn(
                'rounded-lg border px-2 py-1.5 text-left text-[11px] font-medium transition',
                mapDisplayMode === id
                  ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]',
              )}
            >
              {language === 'km' ? km : en}
            </button>
          ))}
        </div>
      </section>

      {/* Map Styles Grid */}
      <section className="space-y-2">
        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          {language === 'km' ? 'រចនាបថផែនទីមូលដ្ឋាន' : 'Base Map Style'}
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

      {/* Thematic Statistical Choropleth Selector */}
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
              {language === 'km' ? opt.labelKm : opt.labelEn}
            </button>
          ))}
        </div>
        {choroplethMetric !== 'none' && activeMetricMeta && (
          <div className="space-y-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 text-[11px]">
            <div className="flex items-center justify-between text-[var(--text-muted)]">
              <span>{language === 'km' ? 'ភាពថ្លានៃស្រទាប់' : 'Layer opacity'}</span>
              <span className="tabular-nums">{Math.round(choroplethOpacity * 100)}%</span>
            </div>
            <input
              type="range"
              min={0.2}
              max={0.9}
              step={0.05}
              value={choroplethOpacity}
              onChange={(e) => setChoroplethOpacity(Number(e.target.value))}
              aria-label="Thematic layer opacity"
              className="h-1.5 w-full cursor-pointer accent-[var(--accent-forest)]"
            />
            <div className="text-[10px] text-[var(--text-muted)]">
              Source: {activeMetricMeta.source} · Unit: {activeMetricMeta.unit}
            </div>
          </div>
        )}
      </section>

      {/* Layer Visibility Toggles */}
      <section className="space-y-1.5">
        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          {language === 'km' ? 'ស្រទាប់វ៉ិចទ័រ និងផែនទីប្រធានបទ' : 'Atlas Vector & Thematic Layers'}
        </h3>
        <div className="divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          {layerItems.map(({ key, en, km, meta }) => (
            <label
              key={key}
              className="flex cursor-pointer items-center justify-between gap-2 px-3 py-2 text-xs text-[var(--text-primary)]"
            >
              <div className="min-w-0 flex-1">
                <span className="block truncate">{language === 'km' ? km : en}</span>
                {meta && <span className="text-[10px] text-[var(--text-muted)]">{meta}</span>}
              </div>
              <input
                type="checkbox"
                checked={layers[key]}
                onChange={() => toggleLayer(key)}
                className="h-4 w-4 shrink-0 accent-[var(--accent-forest)]"
              />
            </label>
          ))}
        </div>
      </section>

      {/* Cartographic Map Legend */}
      <section className="space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-[11px]">
        <h3 className="font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          {language === 'km' ? 'សម្គាល់ផែនទី (Map Legend)' : 'Cartographic Legend'}
        </h3>
        <ul className="space-y-1.5 text-[var(--text-secondary)]">
          <li className="flex items-center gap-2">
            <span className="h-3 w-3 shrink-0 rounded-full border-2 border-[#d2ae75] bg-[#6e4727]" />
            <span>
              {language === 'km'
                ? 'រូបតំណាងប្រាសាទពណ៌ត្នោត-មាស៖ ទីតាំងបេតិកភណ្ឌជាតិ និង UNESCO (មិនរាប់បញ្ចូលស្ទួនក្នុងចង្កោម)'
                : 'Bronze/gold monument icons: Flagship national & UNESCO landmarks (never double-counted in clusters)'}
            </span>
          </li>
          <li className="flex items-center gap-2">
            <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#193c34] text-[9px] font-bold text-white">
              8
            </span>
            <span>
              {language === 'km'
                ? 'រង្វង់ពណ៌បៃតងមានលេខ៖ ចំនួនទីតាំងជិតគ្នា — ចុចដើម្បីពង្រីកមើលទីតាំងខាងក្នុង'
                : 'Numbered forest circles: Count of grouped nearby landmarks — click any cluster to zoom in'}
            </span>
          </li>
          <li className="flex items-center gap-2">
            <span className="h-3 w-3 shrink-0 rounded-full border-2 border-[#d2ae75] bg-[#d2ae75]/30" />
            <span>
              {language === 'km'
                ? 'រង្វង់មាស៖ រាជធានីបុរាណកម្ពុជា (១០ ទីតាំងប្រវត្តិសាស្ត្រ)'
                : 'Gold halo markers: Documented ancient Cambodian capitals (10 historical centers)'}
            </span>
          </li>
        </ul>
      </section>

      {/* Dataset Version Provenance Footnote */}
      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 text-[10px] leading-relaxed text-[var(--text-muted)]">
        <div className="font-semibold text-[var(--text-secondary)]">
          {language === 'km' ? 'កំណែទិន្នន័យរដ្ឋបាល និងព្រំប្រទល់' : 'Administrative Dataset Provenance'}
        </div>
        <div className="mt-1">
          Names: {ADMIN_DATASET_METADATA.namingDataset} (25 ADM1 · {ADMIN_DATASET_METADATA.gazetteer2023DistrictCount} ADM2 in 2023 / {ADMIN_DATASET_METADATA.gazetteer2024DistrictCount} in 2024).
        </div>
        <div>
          Polygons: {ADMIN_DATASET_METADATA.boundaryGeometryDataset} (25 ADM1 · {ADMIN_DATASET_METADATA.geoBoundaries2014PolygonCount} ADM2 polygons).
        </div>
      </div>
    </div>
  );
}
