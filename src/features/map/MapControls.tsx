import { useState, type RefObject } from 'react';
import type { Map as MapLibreMap } from 'maplibre-gl';
import { useTranslation } from 'react-i18next';
import {
  Check,
  Columns2,
  Compass,
  Home,
  Layers,
  Link2,
  Maximize2,
  Minimize2,
  Minus,
  Mountain,
  Plus,
} from 'lucide-react';
import { MAP_STYLE_OPTIONS } from '@/features/map/mapStyles';
import { CoordinateReadout } from '@/features/map/CambodiaMap';
import { useAtlasStore } from '@/stores/useAtlasStore';
import { cn } from '@/utils/cn';

interface MapControlsProps {
  mapRef: RefObject<MapLibreMap | null>;
  bearing: number;
  zoomLevel: number;
  onOpenCompare?: () => void;
}

export function MapControls({ mapRef, bearing, zoomLevel, onOpenCompare }: MapControlsProps) {
  const { t } = useTranslation();
  const [styleMenuOpen, setStyleMenuOpen] = useState(false);
  const [legendOpen, setLegendOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const language = useAtlasStore((s) => s.language);
  const mapLabelMode = useAtlasStore((s) => s.mapLabelMode);
  const mapStyle = useAtlasStore((s) => s.mapStyle);
  const is3D = useAtlasStore((s) => s.is3D);
  const terrainExaggeration = useAtlasStore((s) => s.terrainExaggeration);
  const choroplethMetric = useAtlasStore((s) => s.choroplethMetric);
  const setMapLabelMode = useAtlasStore((s) => s.setMapLabelMode);
  const setMapStyle = useAtlasStore((s) => s.setMapStyle);
  const setIs3D = useAtlasStore((s) => s.setIs3D);
  const setTerrainExaggeration = useAtlasStore((s) => s.setTerrainExaggeration);
  const selectNational = useAtlasStore((s) => s.selectNational);

  const handleZoomIn = () => mapRef.current?.zoomIn({ duration: 280 });
  const handleZoomOut = () => mapRef.current?.zoomOut({ duration: 280 });
  const handleResetNorth = () =>
    mapRef.current?.easeTo({ bearing: 0, pitch: is3D ? 52 : 0, duration: 450 });
  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      void document.documentElement
        .requestFullscreen()
        .then(() => setIsFullscreen(true))
        .catch(() => {});
    } else {
      void document
        .exitFullscreen()
        .then(() => setIsFullscreen(false))
        .catch(() => {});
    }
  };

  const handleCopyMapLink = () => {
    const map = mapRef.current;
    if (!map) return;
    const c = map.getCenter();
    const url = new URL(window.location.href);
    url.searchParams.set('style', mapStyle);
    url.searchParams.set('lat', c.lat.toFixed(4));
    url.searchParams.set('lng', c.lng.toFixed(4));
    url.searchParams.set('z', map.getZoom().toFixed(2));
    url.searchParams.set('pitch', Math.round(map.getPitch()).toString());
    url.searchParams.set('bearing', Math.round(map.getBearing()).toString());
    url.searchParams.set('3d', is3D ? '1' : '0');
    void navigator.clipboard?.writeText(url.toString()).then(() => {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    });
  };

  return (
    <>
      {/* Top-left coordinate readout, zoom level & independent Map Label Language selector */}
      <div className="pointer-events-none absolute top-3 right-16 left-3 z-10 flex flex-wrap items-center gap-1.5">
        <CoordinateReadout />
        <div className="hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1 text-[11px] font-medium text-[var(--text-muted)] tabular-nums backdrop-blur-md sm:block">
          Z {zoomLevel.toFixed(1)}
        </div>
        <div
          role="group"
          aria-label={language === 'km' ? 'ភាសាឈ្មោះលើផែនទី' : 'Map label language'}
          className="pointer-events-auto flex items-center overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-0.5 text-[10px] font-semibold shadow-[var(--shadow-control)] backdrop-blur-md"
        >
          {(
            [
              ['en', 'EN'],
              ['km', 'ខ្មែរ'],
              ['bilingual', 'EN+ខ្មែរ'],
            ] as const
          ).map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              onClick={() => setMapLabelMode(mode)}
              aria-pressed={mapLabelMode === mode}
              className={cn(
                'rounded px-1.5 py-0.5 transition',
                mode !== 'en' && 'font-khmer',
                mapLabelMode === mode
                  ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Top-right floating map controls */}
      <div className="pointer-events-none absolute top-3 right-3 z-10 flex flex-col items-end gap-2">
        <div className="pointer-events-auto flex flex-col overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-[var(--shadow-control)] backdrop-blur-md">
          <button
            type="button"
            onClick={handleZoomIn}
            aria-label={t('map.controls.zoomIn')}
            title={t('map.controls.zoomIn')}
            className="flex h-9 w-9 items-center justify-center border-b border-[var(--border-subtle)] text-[var(--text-primary)] transition hover:bg-[var(--bg-subtle)]"
          >
            <Plus className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            aria-label={t('map.controls.zoomOut')}
            title={t('map.controls.zoomOut')}
            className="flex h-9 w-9 items-center justify-center border-b border-[var(--border-subtle)] text-[var(--text-primary)] transition hover:bg-[var(--bg-subtle)]"
          >
            <Minus className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleResetNorth}
            aria-label={t('map.controls.resetNorth')}
            title={t('map.controls.resetNorth')}
            className="flex h-9 w-9 items-center justify-center border-b border-[var(--border-subtle)] text-[var(--text-primary)] transition hover:bg-[var(--bg-subtle)]"
          >
            <Compass
              className="h-4 w-4 transition-transform duration-150"
              style={{ transform: `rotate(${-bearing}deg)` }}
            />
          </button>
          <button
            type="button"
            onClick={selectNational}
            aria-label={t('map.controls.resetCambodia')}
            title={t('map.controls.resetCambodia')}
            className="flex h-9 w-9 items-center justify-center border-b border-[var(--border-subtle)] text-[var(--text-primary)] transition hover:bg-[var(--bg-subtle)]"
          >
            <Home className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleCopyMapLink}
            aria-label={language === 'km' ? 'ចម្លងតំណទិដ្ឋភាពផែនទី' : 'Copy shareable map view link'}
            title={
              copiedLink
                ? language === 'km'
                  ? 'បានចម្លងតំណ!'
                  : 'Link copied!'
                : language === 'km'
                  ? 'ចម្លងតំណទិដ្ឋភាពផែនទី'
                  : 'Copy shareable map view link'
            }
            className="flex h-9 w-9 items-center justify-center border-b border-[var(--border-subtle)] text-[var(--text-primary)] transition hover:bg-[var(--bg-subtle)]"
          >
            {copiedLink ? (
              <Check className="h-4 w-4 text-[var(--accent-forest)]" />
            ) : (
              <Link2 className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            onClick={handleFullscreen}
            aria-label={t('map.controls.fullscreen')}
            title={t('map.controls.fullscreen')}
            className="flex h-9 w-9 items-center justify-center text-[var(--text-primary)] transition hover:bg-[var(--bg-subtle)]"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
        </div>

        {/* 2D / 3D Terrain Toggle Pill */}
        <button
          type="button"
          onClick={() => setIs3D(!is3D)}
          aria-pressed={is3D}
          title={t('map.controls.toggle3D')}
          className={cn(
            'pointer-events-auto flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold shadow-[var(--shadow-control)] backdrop-blur-md transition',
            is3D
              ? 'border-[var(--accent-forest)] bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
              : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]',
          )}
        >
          <Mountain className="h-3.5 w-3.5" />
          <span>{is3D ? '3D' : '2D'}</span>
        </button>

        {/* Terrain Exaggeration Slider when 3D is active */}
        {is3D && (
          <div className="pointer-events-auto w-36 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 shadow-[var(--shadow-control)] backdrop-blur-md">
            <div className="mb-1 flex items-center justify-between text-[10px] font-medium text-[var(--text-secondary)]">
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
              aria-label={t('map.controls.exaggeration')}
              className="h-1.5 w-full cursor-pointer accent-[var(--accent-bronze)]"
            />
          </div>
        )}
      </div>

      {/* Bottom-left compact style switcher & legend — sits above peek mobile bottom sheet */}
      <div className="pointer-events-none absolute bottom-28 left-3 z-10 flex flex-col items-start gap-2 md:bottom-16">
        {styleMenuOpen && (
          <div className="pointer-events-auto w-56 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 shadow-[var(--shadow-panel)]">
            <div className="grid grid-cols-1 gap-1">
              {MAP_STYLE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setMapStyle(opt.id);
                    setStyleMenuOpen(false);
                  }}
                  className={cn(
                    'flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition',
                    mapStyle === opt.id
                      ? 'bg-[var(--accent-forest)] text-[var(--accent-on-primary)]'
                      : 'text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]',
                  )}
                >
                  <span
                    className="h-3 w-3 shrink-0 rounded-full border border-black/15"
                    style={{ backgroundColor: opt.badgeColor }}
                  />
                  <span>{t(`map.styles.${opt.id}`)}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {legendOpen && (
          <div className="pointer-events-auto w-60 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs shadow-[var(--shadow-panel)]">
            <div className="mb-2 font-semibold text-[var(--text-primary)]">
              {t('map.legend.title')}
            </div>
            <ul className="space-y-1.5 text-[11px] text-[var(--text-secondary)]">
              <li className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#A5824E]" />
                <span>{t('map.legend.temple')}</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#7D6A52]" />
                <span>{t('map.legend.culture')}</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#2F5E52]" />
                <span>{t('map.legend.nature')}</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full border-2 border-[#d2ae75] bg-transparent" />
                <span>{t('map.legend.model3d')} / UNESCO</span>
              </li>
            </ul>
            {choroplethMetric !== 'none' && (
              <div className="mt-2.5 border-t border-[var(--border-subtle)] pt-2">
                <div className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                  {t(
                    choroplethMetric === 'population'
                      ? 'map.layers.choroplethPop'
                      : choroplethMetric === 'density'
                        ? 'map.layers.choroplethDensity'
                        : 'map.layers.choroplethArea',
                  )}
                </div>
                <div className="h-2 w-full rounded-full bg-gradient-to-r from-[#e6efe9] via-[#74a895] to-[#193c34]" />
                <div className="mt-0.5 flex justify-between text-[10px] text-[var(--text-muted)] tabular-nums">
                  <span>Low</span>
                  <span>High</span>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setStyleMenuOpen((v) => !v);
              setLegendOpen(false);
            }}
            className="flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] shadow-[var(--shadow-control)] backdrop-blur-md transition hover:bg-[var(--bg-subtle)]"
          >
            <Layers className="h-3.5 w-3.5 text-[var(--accent-bronze)]" />
            <span>{t(`map.styles.${mapStyle}`)}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setLegendOpen((v) => !v);
              setStyleMenuOpen(false);
            }}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] shadow-[var(--shadow-control)] backdrop-blur-md transition hover:bg-[var(--bg-subtle)]"
          >
            {t('map.legend.title')}
          </button>

          {onOpenCompare && (
            <button
              type="button"
              onClick={onOpenCompare}
              title={language === 'km' ? 'ប្រៀបធៀបស្រទាប់ផែនទី' : 'Split-screen map comparison'}
              className="flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] shadow-[var(--shadow-control)] backdrop-blur-md transition hover:bg-[var(--bg-subtle)]"
            >
              <Columns2 className="h-3.5 w-3.5 text-[var(--accent-bronze)]" />
              <span className="hidden sm:inline">
                {language === 'km' ? 'ប្រៀបធៀប' : 'Compare'}
              </span>
            </button>
          )}
        </div>
      </div>
    </>
  );
}
