import { useEffect, useRef, useState } from 'react';
import maplibregl, { type Map as MapLibreMap } from 'maplibre-gl';
import { Columns2, RotateCcw, X } from 'lucide-react';
import { getMapStyleSpec } from '@/features/map/mapStyles';
import { sanitizeBasemapLabels } from '@/features/map/khmerLabelRenderer';
import { useAtlasStore, type MapStyleId } from '@/stores/useAtlasStore';

interface MapCompareViewProps {
  onClose: () => void;
}

const COMPARE_STYLE_OPTIONS: {
  id: MapStyleId;
  labelEn: string;
  labelKm: string;
  sourceNote: string;
}[] = [
  {
    id: 'standard',
    labelEn: 'Standard Atlas',
    labelKm: 'ផែនទីស្តង់ដារ',
    sourceNote: 'OpenFreeMap / OpenStreetMap',
  },
  {
    id: 'satellite',
    labelEn: 'Satellite Imagery',
    labelKm: 'រូបភាពផ្កាយរណប',
    sourceNote: 'Esri World Imagery',
  },
  {
    id: 'terrain',
    labelEn: 'Terrain & Relief',
    labelKm: 'សណ្ឋានដី និងភ្នំ',
    sourceNote: 'OpenFreeMap Bright + AWS Terrarium DEM',
  },
  {
    id: 'heritage',
    labelEn: 'Heritage Atlas',
    labelKm: 'ផែនទីបេតិកភណ្ឌ',
    sourceNote: 'Cambodian Heritage Cartography',
  },
  {
    id: 'administrative',
    labelEn: 'Administrative',
    labelKm: 'រដ្ឋបាល',
    sourceNote: 'geoBoundaries ADM1/ADM2 · NCDD 2023',
  },
  {
    id: 'dark',
    labelEn: 'Night Atlas',
    labelKm: 'ផែនទីពេលយប់',
    sourceNote: 'OpenFreeMap Dark',
  },
];

/**
 * Interactive Synchronized Map Comparison Overlay
 *
 * Allows side-by-side draggable & keyboard-accessible split comparison between
 * compatible map styles (e.g., Satellite Imagery vs Standard Atlas, Terrain vs Administrative,
 * Heritage Map vs Satellite) with real-time synchronized cameras.
 */
export function MapCompareView({ onClose }: MapCompareViewProps) {
  const language = useAtlasStore((s) => s.language);
  const resolvedTheme = useAtlasStore((s) => s.resolvedTheme);
  const mapCenterCoords = useAtlasStore((s) => s.mapCenterCoords);

  const [leftStyle, setLeftStyle] = useState<MapStyleId>('satellite');
  const [rightStyle, setRightStyle] = useState<MapStyleId>('heritage');
  const [splitPct, setSplitPct] = useState<number>(50);

  const leftContainerRef = useRef<HTMLDivElement | null>(null);
  const rightContainerRef = useRef<HTMLDivElement | null>(null);
  const leftMapRef = useRef<MapLibreMap | null>(null);
  const rightMapRef = useRef<MapLibreMap | null>(null);
  const draggingRef = useRef(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!leftContainerRef.current || !rightContainerRef.current) return;

    const initialCenter = mapCenterCoords ?? [104.99, 12.56];
    const leftMap = new maplibregl.Map({
      container: leftContainerRef.current,
      style: getMapStyleSpec(leftStyle, resolvedTheme),
      center: initialCenter,
      zoom: 7.2,
      minZoom: 5.2,
      maxZoom: 16.5,
      attributionControl: false,
    });

    const rightMap = new maplibregl.Map({
      container: rightContainerRef.current,
      style: getMapStyleSpec(rightStyle, resolvedTheme),
      center: initialCenter,
      zoom: 7.2,
      minZoom: 5.2,
      maxZoom: 16.5,
      attributionControl: false,
    });

    let syncing = false;
    const syncFromTo = (src: MapLibreMap, dst: MapLibreMap) => {
      if (syncing) return;
      syncing = true;
      dst.jumpTo({
        center: src.getCenter(),
        zoom: src.getZoom(),
        bearing: src.getBearing(),
        pitch: src.getPitch(),
      });
      syncing = false;
    };

    leftMap.on('move', () => syncFromTo(leftMap, rightMap));
    rightMap.on('move', () => syncFromTo(rightMap, leftMap));

    leftMap.on('style.load', () => sanitizeBasemapLabels(leftMap, 'en'));
    rightMap.on('style.load', () => sanitizeBasemapLabels(rightMap, 'en'));

    leftMapRef.current = leftMap;
    rightMapRef.current = rightMap;

    return () => {
      leftMap.remove();
      rightMap.remove();
      leftMapRef.current = null;
      rightMapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    leftMapRef.current?.setStyle(getMapStyleSpec(leftStyle, resolvedTheme));
  }, [leftStyle, resolvedTheme]);

  useEffect(() => {
    rightMapRef.current?.setStyle(getMapStyleSpec(rightStyle, resolvedTheme));
  }, [rightStyle, resolvedTheme]);

  const updateSplitFromClientX = (clientX: number) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(8, Math.min(92, pct)));
  };

  const leftMeta = COMPARE_STYLE_OPTIONS.find((o) => o.id === leftStyle);
  const rightMeta = COMPARE_STYLE_OPTIONS.find((o) => o.id === rightStyle);

  return (
    <div
      ref={wrapRef}
      onPointerMove={(e) => {
        if (draggingRef.current) updateSplitFromClientX(e.clientX);
      }}
      onPointerUp={() => {
        draggingRef.current = false;
      }}
      className="absolute inset-0 z-30 overflow-hidden bg-[var(--bg-canvas)] select-none"
    >
      {/* Right Map (Full underlay) */}
      <div ref={rightContainerRef} className="absolute inset-0 h-full w-full" />

      {/* Left Map (Clipped to splitPct%) */}
      <div
        className="absolute inset-0 h-full w-full"
        style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
      >
        <div ref={leftContainerRef} className="h-full w-full" />
      </div>

      {/* Draggable Vertical Divider & Handle */}
      <div
        style={{ left: `${splitPct}%` }}
        className="pointer-events-none absolute top-0 bottom-0 z-20 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_8px_rgba(0,0,0,0.65)]"
      >
        <button
          type="button"
          role="slider"
          aria-label={language === 'km' ? 'រំកិលបន្ទាត់ប្រៀបធៀបផែនទី' : 'Drag map comparison divider'}
          aria-valuemin={8}
          aria-valuemax={92}
          aria-valuenow={Math.round(splitPct)}
          onPointerDown={(e) => {
            draggingRef.current = true;
            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setSplitPct((p) => Math.max(8, p - 4));
            if (e.key === 'ArrowRight') setSplitPct((p) => Math.min(92, p + 4));
          }}
          className="pointer-events-auto absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border-2 border-white bg-[var(--accent-forest)] text-[var(--accent-on-primary)] shadow-lg"
        >
          <Columns2 className="h-4 w-4" />
        </button>
      </div>

      {/* Top Comparison Toolbar */}
      <div className="absolute top-3 right-3 left-3 z-30 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-xs shadow-[var(--shadow-panel)] backdrop-blur">
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {language === 'km' ? 'ឆ្វេង' : 'Left'}
            </span>
            <select
              value={leftStyle}
              onChange={(e) => setLeftStyle(e.target.value as MapStyleId)}
              className="h-7 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 text-xs font-medium"
            >
              {COMPARE_STYLE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {language === 'km' ? opt.labelKm : opt.labelEn}
                </option>
              ))}
            </select>
          </label>

          <span className="text-[var(--text-muted)]">vs</span>

          <label className="flex items-center gap-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {language === 'km' ? 'ស្តាំ' : 'Right'}
            </span>
            <select
              value={rightStyle}
              onChange={(e) => setRightStyle(e.target.value as MapStyleId)}
              className="h-7 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 text-xs font-medium"
            >
              {COMPARE_STYLE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {language === 'km' ? opt.labelKm : opt.labelEn}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setSplitPct(50);
              leftMapRef.current?.easeTo({ center: [104.99, 12.56], zoom: 6.7, pitch: 0, bearing: 0 });
            }}
            className="inline-flex h-7 items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 text-[11px] font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
          >
            <RotateCcw className="h-3 w-3" />
            {language === 'km' ? 'កំណត់ឡើងវិញ' : 'Reset'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-7 items-center gap-1 rounded-md bg-[var(--accent-forest)] px-2.5 text-[11px] font-medium text-[var(--accent-on-primary)] hover:bg-[var(--accent-forest-hover)]"
          >
            <X className="h-3.5 w-3.5" />
            {language === 'km' ? 'បិទ' : 'Exit Compare'}
          </button>
        </div>
      </div>

      {/* Honest Source Attribution Footer */}
      <div className="pointer-events-none absolute right-3 bottom-3 left-3 z-20 flex flex-wrap justify-between gap-2 text-[10px]">
        <div className="rounded-md bg-[var(--bg-elevated)] px-2.5 py-1 text-[var(--text-secondary)] shadow">
          <strong>{language === 'km' ? leftMeta?.labelKm : leftMeta?.labelEn}:</strong> {leftMeta?.sourceNote}
        </div>
        <div className="rounded-md bg-[var(--bg-elevated)] px-2.5 py-1 text-[var(--text-secondary)] shadow">
          <strong>{language === 'km' ? rightMeta?.labelKm : rightMeta?.labelEn}:</strong> {rightMeta?.sourceNote}
        </div>
      </div>
    </div>
  );
}
