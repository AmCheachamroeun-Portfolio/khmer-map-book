import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import maplibregl, { type GeoJSONSource, type Map as MapLibreMap } from 'maplibre-gl';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, Compass } from 'lucide-react';
import { ANCIENT_CAPITALS } from '@/data/ancient-capitals';
import { CAMBODIA_OVERVIEW } from '@/data/country';
import { ALL_OFFICIAL_DISTRICTS } from '@/data/districts';
import {
  AUTHORITATIVE_PROVINCES,
  NATIONAL_ENTITY_NAME,
} from '@/data/geographic-names';
import {
  buildLandmarksGeoJson,
  getLandmarkById,
  LANDMARK_CATEGORY_META,
  LANDMARKS,
} from '@/data/landmarks';
import { getLandmarkPhotos, hasLandmarkPhotos } from '@/data/media';
import { resolveImageUrl } from '@/services/mediaResolver';
import {
  buildRiversGeoJson,
  PHYSICAL_FEATURES,
  TONLE_SAP_LAKE_POLYGON,
} from '@/data/physical-geography';
import { PROVINCES, PROVINCES_BY_ID } from '@/data/provinces';
import {
  CARTOGRAPHIC_ICON_PIXEL_RATIO,
  renderCartographicIconImage,
  renderClusterBadgeImage,
} from '@/features/map/cartographicIcons';
import {
  buildLabelSpriteId,
  ensureKhmerCanvasFonts,
  KHMER_LABEL_PIXEL_RATIO,
  renderShapedLabelImage,
  sanitizeBasemapLabels,
  type MapLabelKind,
  type MapLabelMode,
  type MapLabelSpec,
} from '@/features/map/khmerLabelRenderer';
import {
  AWS_TERRARIUM_TILES,
  createOfflineFallbackStyle,
  getMapStyleSpec,
  MAP_STYLE_OPTIONS,
} from '@/features/map/mapStyles';
import { MapControls } from '@/features/map/MapControls';
import { useAtlasStore, type ChoroplethMetric, type MapStyleId } from '@/stores/useAtlasStore';
import { formatCoords, formatNumber } from '@/utils/format';
import { isWebGLSupported } from '@/utils/geo';

const MapCompareView = lazy(() =>
  import('@/features/map/MapCompareView').then((m) => ({ default: m.MapCompareView })),
);

function getResponsiveFitPadding() {
  if (typeof window !== 'undefined' && window.innerWidth < 768) {
    return {
      top: 44,
      bottom: Math.round(window.innerHeight * 0.48),
      left: 28,
      right: 28,
    };
  }
  return { top: 72, bottom: 72, left: 60, right: 60 };
}

// Module-level GeoJSON cache to avoid re-fetching across style switches
const geoCache: Record<string, GeoJSON.FeatureCollection> = {};

async function loadGeoJsonCached(url: string): Promise<GeoJSON.FeatureCollection | null> {
  if (geoCache[url]) return geoCache[url];
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = (await res.json()) as GeoJSON.FeatureCollection;
    geoCache[url] = data;
    return data;
  } catch {
    return null;
  }
}

function getChoroplethExpression(
  metric: ChoroplethMetric,
  isDark: boolean,
): maplibregl.ExpressionSpecification | string {
  if (metric === 'population') {
    return [
      'interpolate',
      ['linear'],
      ['get', 'population'],
      45000,
      isDark ? '#1c332d' : '#e6efe9',
      250000,
      isDark ? '#275247' : '#b7d4c6',
      650000,
      isDark ? '#3a7565' : '#74a895',
      1100000,
      isDark ? '#8c7548' : '#326b5c',
      2350000,
      isDark ? '#d2ae75' : '#193c34',
    ];
  }
  if (metric === 'density') {
    return [
      'interpolate',
      ['linear'],
      ['get', 'populationDensity'],
      6,
      isDark ? '#1b2c33' : '#e6eef2',
      45,
      isDark ? '#2d4f5e' : '#b2ccd9',
      140,
      isDark ? '#4a7a8f' : '#6c9cb3',
      350,
      isDark ? '#a5824e' : '#3a687d',
      3400,
      isDark ? '#d9b578' : '#193c34',
    ];
  }
  if (metric === 'area') {
    return [
      'interpolate',
      ['linear'],
      ['get', 'areaKm2'],
      400,
      isDark ? '#2a261e' : '#f2eadc',
      3500,
      isDark ? '#4d412d' : '#dfd0b4',
      7500,
      isDark ? '#786342' : '#c6ad8b',
      11500,
      isDark ? '#9c7e4e' : '#a5824e',
      14300,
      isDark ? '#c9a469' : '#6e522b',
    ];
  }
  if (metric === 'growth2019to2024') {
    return [
      'interpolate',
      ['linear'],
      ['coalesce', ['get', 'growthPct'], 0],
      -2,
      isDark ? '#2f2930' : '#efe7e2',
      5,
      isDark ? '#3a4f4a' : '#d5e4dc',
      10,
      isDark ? '#4f7a6d' : '#8cb8a8',
      16,
      isDark ? '#9c824e' : '#3f7666',
      24,
      isDark ? '#d9b578' : '#193c34',
    ];
  }
  return isDark ? '#25423a' : '#193c34';
}

function buildLabelRegistry(): Record<string, MapLabelSpec> {
  const registry: Record<string, MapLabelSpec> = {};

  registry['country:cambodia'] = {
    id: 'country:cambodia',
    kind: 'country',
    nameEn: NATIONAL_ENTITY_NAME.nameEn,
    nameKm: NATIONAL_ENTITY_NAME.fullAdminNameKm,
  };

  for (const p of PROVINCES) {
    const auth = AUTHORITATIVE_PROVINCES[p.id];
    registry[`prov:${p.id}`] = {
      id: `prov:${p.id}`,
      kind: p.isCapitalMunicipality ? 'capital' : 'province',
      nameEn: auth?.nameEn ?? p.name.en,
      nameKm: auth?.nameKm ?? p.name.km,
    };
  }

  for (const d of ALL_OFFICIAL_DISTRICTS) {
    registry[`dist:${d.id}`] = {
      id: `dist:${d.id}`,
      kind: 'district',
      nameEn: d.nameEn,
      nameKm: d.fullAdminNameKm ?? d.nameKm ?? d.nameEn,
    };
  }

  for (const pf of PHYSICAL_FEATURES) {
    let kind: MapLabelKind = 'mountain';
    if (pf.category === 'river' || pf.category === 'lake' || pf.category === 'wetland' || pf.category === 'waterfall') {
      kind = 'water';
    } else if (pf.category === 'island' || pf.category === 'coast') {
      kind = 'island';
    } else if (
      pf.category === 'national-park' ||
      pf.category === 'wildlife-sanctuary' ||
      pf.category === 'biosphere-reserve'
    ) {
      kind = 'park';
    }
    registry[`phys:${pf.id}`] = {
      id: `phys:${pf.id}`,
      kind,
      nameEn: pf.name.en,
      nameKm: pf.name.km,
      subLabel: pf.elevationMeters ? `${pf.elevationMeters.toLocaleString()}m` : undefined,
    };
  }

  for (const lm of LANDMARKS) {
    registry[`lm:${lm.id}`] = {
      id: `lm:${lm.id}`,
      kind: 'landmark',
      nameEn: lm.name.en,
      nameKm: lm.name.km,
    };
  }

  for (const cap of ANCIENT_CAPITALS) {
    registry[`cap:${cap.id}`] = {
      id: `cap:${cap.id}`,
      kind: 'landmark',
      nameEn: cap.name.en,
      nameKm: cap.name.km,
    };
  }

  return registry;
}

const LABEL_SPECS_REGISTRY = buildLabelRegistry();

function buildSpriteKeyExpr(
  prefix: string,
  propName: string,
  mode: MapLabelMode,
  isDark: boolean,
  fontEpoch: number,
): maplibregl.ExpressionSpecification {
  return [
    'concat',
    `kmb-lbl:${fontEpoch}:${mode}:${isDark ? 'd' : 'l'}:${prefix}:`,
    ['get', propName],
  ];
}

export function CambodiaMap() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const hoverPopupRef = useRef<maplibregl.Popup | null>(null);
  const [webglOk] = useState<boolean>(() => isWebGLSupported());
  const [styleLoadedTick, setStyleLoadedTick] = useState(0);
  const [fontEpoch, setFontEpoch] = useState(0);
  const [bearing, setBearing] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(6.6);
  const [tileFallbackNotice, setTileFallbackNotice] = useState(false);
  const [compareMapOpen, setCompareMapOpen] = useState(false);

  const language = useAtlasStore((s) => s.language);
  const mapLabelMode = useAtlasStore((s) => s.mapLabelMode);
  const resolvedTheme = useAtlasStore((s) => s.resolvedTheme);
  const mapStyle = useAtlasStore((s) => s.mapStyle);
  const mapDisplayMode = useAtlasStore((s) => s.mapDisplayMode);
  const is3D = useAtlasStore((s) => s.is3D);
  const terrainExaggeration = useAtlasStore((s) => s.terrainExaggeration);
  const choroplethMetric = useAtlasStore((s) => s.choroplethMetric);
  const choroplethOpacity = useAtlasStore((s) => s.choroplethOpacity);
  const layers = useAtlasStore((s) => s.layers);
  const selectedProvinceId = useAtlasStore((s) => s.selectedProvinceId);
  const selectedDistrictId = useAtlasStore((s) => s.selectedDistrictId);
  const selectedLandmarkId = useAtlasStore((s) => s.selectedLandmarkId);
  const hoveredProvinceId = useAtlasStore((s) => s.hoveredProvinceId);
  const comparedProvinceIds = useAtlasStore((s) => s.comparedProvinceIds);
  const activeSidebarTab = useAtlasStore((s) => s.activeSidebarTab);
  const filters = useAtlasStore((s) => s.filters);
  const cameraRequest = useAtlasStore((s) => s.cameraRequest);
  const measureMode = useAtlasStore((s) => s.measureMode);
  const measurePoints = useAtlasStore((s) => s.measurePoints);
  const activePlanLandmarkIds = useAtlasStore((s) => s.activePlanLandmarkIds);
  const elevationHoverCoord = useAtlasStore((s) => s.elevationHoverCoord);
  const quizMapPickActive = useAtlasStore((s) => s.quizMapPickActive);
  const personalMarkers = useAtlasStore((s) => s.personalMarkers);

  const setHoveredProvinceId = useAtlasStore((s) => s.setHoveredProvinceId);
  const setCursorCoords = useAtlasStore((s) => s.setCursorCoords);
  const setMapCenterCoords = useAtlasStore((s) => s.setMapCenterCoords);
  const addMeasurePoint = useAtlasStore((s) => s.addMeasurePoint);
  const setQuizPickedProvinceId = useAtlasStore((s) => s.setQuizPickedProvinceId);

  const isDark = resolvedTheme === 'dark' || mapStyle === 'dark' || mapStyle === 'satellite';

  // Ensure Noto Sans Khmer + Inter fonts load cleanly, then bump fontEpoch so sprites re-render with exact font metrics
  useEffect(() => {
    let active = true;
    void ensureKhmerCanvasFonts().then(() => {
      if (active) setFontEpoch((e) => e + 1);
    });
    return () => {
      active = false;
    };
  }, []);

  // Compute filtered landmarks GeoJSON respecting both sidebar filters and Map Display Mode
  const filteredLandmarksGeoJson = useMemo(() => {
    const heritageCats = new Set([
      'ancient-temple',
      'archaeological-site',
      'historical-monument',
      'religious-site',
      'cultural-landmark',
      'museum',
    ]);
    const natureCats = new Set([
      'mountain',
      'waterfall',
      'national-park',
      'wildlife',
      'lake',
      'river',
      'island',
      'beach',
      'natural-landscape',
    ]);
    const items = LANDMARKS.filter((l) => {
      if (filters.provinceId !== 'all' && l.provinceId !== filters.provinceId) return false;
      if (filters.category !== 'all' && l.category !== filters.category) return false;
      if (filters.periodId !== 'all' && l.periodId !== filters.periodId) return false;
      if (filters.unescoStatus !== 'all' && l.unescoStatus !== filters.unescoStatus) return false;
      if (filters.onlyWithPhotos && !hasLandmarkPhotos(l.id)) return false;
      if (filters.onlyWith3DModel && !l.modelId) return false;
      if (mapDisplayMode === 'heritage' && !heritageCats.has(l.category)) return false;
      if (mapDisplayMode === 'nature' && !natureCats.has(l.category)) return false;
      if (mapDisplayMode === 'historical' && !l.periodId && l.category !== 'ancient-temple') return false;
      return true;
    });
    const full = buildLandmarksGeoJson(items);
    if (mapDisplayMode === 'essential') {
      return {
        type: 'FeatureCollection' as const,
        features: full.features.filter(
          (f) => f.properties.iconTier === 1 || f.properties.unescoStatus === 'world-heritage',
        ),
      };
    }
    return full;
  }, [filters, mapDisplayMode]);

  // Split flagship signature landmarks (iconTier === 1) OUT of clustered source to prevent double-counting
  const clusteredLandmarksGeoJson = useMemo(
    () => ({
      type: 'FeatureCollection' as const,
      features: filteredLandmarksGeoJson.features.filter((f) => f.properties.iconTier !== 1),
    }),
    [filteredLandmarksGeoJson],
  );

  const signatureLandmarksGeoJson = useMemo(
    () => ({
      type: 'FeatureCollection' as const,
      features: filteredLandmarksGeoJson.features.filter((f) => f.properties.iconTier === 1),
    }),
    [filteredLandmarksGeoJson],
  );

  // Keep refs to latest values for native MapLibre event handlers without recreating map
  const stateRef = useRef({
    measureMode,
    quizMapPickActive,
    language,
    mapLabelMode,
    navigate,
    addMeasurePoint,
    setHoveredProvinceId,
    setCursorCoords,
    setMapCenterCoords,
    setQuizPickedProvinceId,
  });
  stateRef.current = {
    measureMode,
    quizMapPickActive,
    language,
    mapLabelMode,
    navigate,
    addMeasurePoint,
    setHoveredProvinceId,
    setCursorCoords,
    setMapCenterCoords,
    setQuizPickedProvinceId,
  };

  // Mount MapLibre GL JS once (respecting optional shareable URL camera & style params)
  useEffect(() => {
    if (!webglOk || !containerRef.current || mapRef.current) return;

    const params = new URLSearchParams(window.location.search);
    const paramStyle = params.get('style') as MapStyleId | null;
    if (paramStyle && MAP_STYLE_OPTIONS.some((o) => o.id === paramStyle)) {
      useAtlasStore.getState().setMapStyle(paramStyle);
    }
    const param3d = params.get('3d');
    if (param3d === '1' || param3d === 'true') {
      useAtlasStore.getState().setIs3D(true);
    } else if (param3d === '0' || param3d === 'false') {
      useAtlasStore.getState().setIs3D(false);
    }
    const paramPlan = params.get('plan');
    if (paramPlan) {
      const ids = paramPlan.split(',').filter((id) => Boolean(getLandmarkById(id)));
      if (ids.length > 0) {
        const st = useAtlasStore.getState();
        st.clearActivePlan();
        for (const id of ids) st.addLandmarkToPlan(id);
      }
    }

    const latNum = Number(params.get('lat'));
    const lngNum = Number(params.get('lng'));
    const zNum = Number(params.get('z'));
    const pitchNum = Number(params.get('pitch'));
    const bearingNum = Number(params.get('bearing'));

    const initialCenter: [number, number] =
      Number.isFinite(latNum) && Number.isFinite(lngNum) && latNum > 9 && latNum < 16 && lngNum > 101 && lngNum < 109
        ? [lngNum, latNum]
        : CAMBODIA_OVERVIEW.center;
    const initialZoom = Number.isFinite(zNum) && zNum >= 5.2 && zNum <= 17.5 ? zNum : 6.6;
    const initialPitch =
      Number.isFinite(pitchNum) && pitchNum >= 0 && pitchNum <= 75
        ? pitchNum
        : useAtlasStore.getState().is3D
          ? 52
          : 0;
    const initialBearing = Number.isFinite(bearingNum) ? bearingNum : 0;

    const initialStyle = getMapStyleSpec(
      useAtlasStore.getState().mapStyle,
      useAtlasStore.getState().resolvedTheme,
    );

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: initialStyle,
      center: initialCenter,
      zoom: initialZoom,
      minZoom: 5.2,
      maxZoom: 17.5,
      pitch: initialPitch,
      bearing: initialBearing,
      maxPitch: 75,
      attributionControl: false,
    });

    map.addControl(
      new maplibregl.ScaleControl({ maxWidth: 100, unit: 'metric' }),
      'bottom-right',
    );
    map.addControl(
      new maplibregl.AttributionControl({
        compact: true,
        customAttribution: 'Boundaries: geoBoundaries · Names: NCDD 2023 · Elevation: AWS Terrarium',
      }),
      'bottom-right',
    );
    // Start attribution collapsed to compact (i) toggle on narrow viewports to prevent overlap with bottom-left controls
    requestAnimationFrame(() => {
      const attribEl = containerRef.current?.querySelector('.maplibregl-ctrl-attrib');
      if (attribEl && window.innerWidth < 1024) {
        attribEl.classList.remove('maplibregl-compact-show');
      }
    });

    const popup = new maplibregl.Popup({
      closeButton: false,
      closeOnClick: false,
      offset: 12,
      className: 'atlas-hover-popup',
    });
    hoverPopupRef.current = popup;

    // On-demand HarfBuzz/Canvas2D Khmer labels, Custom Landmark Icons & Numbered Cluster Badges
    map.on('styleimagemissing', (ev) => {
      const spriteId = ev.id;
      if (map.hasImage(spriteId)) return;

      if (spriteId.startsWith('kmb-lbl:')) {
        // Format: kmb-lbl:<epoch>:<mode>:<d|l>:<specId>
        const parts = spriteId.split(':');
        if (parts.length < 5) return;
        const mode = parts[2] as MapLabelMode;
        const darkFlag = parts[3] === 'd';
        const specKey = parts.slice(4).join(':');
        const spec = LABEL_SPECS_REGISTRY[specKey];
        if (!spec) return;

        const rendered = renderShapedLabelImage(spec, mode, darkFlag);
        if (rendered) {
          try {
            map.addImage(spriteId, rendered, { pixelRatio: KHMER_LABEL_PIXEL_RATIO });
          } catch {
            // Ignore race
          }
        }
        return;
      }

      if (spriteId.startsWith('kmb-ico:')) {
        // Format: kmb-ico:<d|l>:<h|s>:<0|1>:<iconKey>
        const parts = spriteId.split(':');
        if (parts.length < 5) return;
        const darkFlag = parts[1] === 'd';
        const heritageFlag = parts[2] === 'h';
        const selectedFlag = parts[3] === '1';
        const iconKey = parts.slice(4).join(':');
        const rendered = renderCartographicIconImage(iconKey, darkFlag, heritageFlag, selectedFlag);
        if (rendered) {
          try {
            map.addImage(spriteId, rendered, { pixelRatio: CARTOGRAPHIC_ICON_PIXEL_RATIO });
          } catch {
            // Ignore race
          }
        }
        return;
      }

      if (spriteId.startsWith('kmb-cluster:')) {
        // Format: kmb-cluster:<d|l>:<countLabel>
        const parts = spriteId.split(':');
        if (parts.length < 3) return;
        const darkFlag = parts[1] === 'd';
        const countLabel = parts.slice(2).join(':');
        const rendered = renderClusterBadgeImage(countLabel, darkFlag);
        if (rendered) {
          try {
            map.addImage(spriteId, rendered, { pixelRatio: CARTOGRAPHIC_ICON_PIXEL_RATIO });
          } catch {
            // Ignore race
          }
        }
      }
    });

    let fallbackApplied = false;
    map.on('error', (e) => {
      const msg = String(e.error?.message || '');
      if (
        !fallbackApplied &&
        (msg.includes('Failed to fetch') || msg.includes('NetworkError') || msg.includes('Load failed'))
      ) {
        if (!map.isStyleLoaded()) {
          fallbackApplied = true;
          setTileFallbackNotice(true);
          map.setStyle(createOfflineFallbackStyle(useAtlasStore.getState().resolvedTheme === 'dark'));
        } else {
          setTileFallbackNotice(true);
        }
      }
    });

    map.on('style.load', () => {
      sanitizeBasemapLabels(map, stateRef.current.mapLabelMode);
      setStyleLoadedTick((n) => n + 1);
    });

    map.on('rotate', () => setBearing(map.getBearing()));
    map.on('zoom', () => setZoomLevel(map.getZoom()));
    map.on('moveend', () => {
      const c = map.getCenter();
      stateRef.current.setMapCenterCoords([c.lng, c.lat]);
    });
    map.on('mousemove', (e) => {
      stateRef.current.setCursorCoords([e.lngLat.lng, e.lngLat.lat]);
    });
    map.on('mouseout', () => {
      stateRef.current.setCursorCoords(null);
      popup.remove();
    });

    // Click handler (quiz map-pick vs measurement mode vs landmarks vs clusters vs provinces)
    map.on('click', (e) => {
      if (stateRef.current.quizMapPickActive) {
        if (map.getLayer('provinces-fill')) {
          const provFeats = map.queryRenderedFeatures(e.point, {
            layers: ['provinces-fill'],
          });
          if (provFeats.length > 0) {
            const pid = provFeats[0].properties?.provinceId as string | undefined;
            if (pid) {
              stateRef.current.setQuizPickedProvinceId(pid);
              return;
            }
          }
        }
        return;
      }

      if (stateRef.current.measureMode !== 'off') {
        stateRef.current.addMeasurePoint([e.lngLat.lng, e.lngLat.lat]);
        return;
      }

      // 1. Check landmark cluster click
      if (map.getLayer('landmarks-clusters')) {
        const clusterFeats = map.queryRenderedFeatures(e.point, {
          layers: ['landmarks-clusters'],
        });
        if (clusterFeats.length > 0) {
          const clusterId = clusterFeats[0].properties?.cluster_id as number;
          const src = map.getSource('landmarks-source') as GeoJSONSource | undefined;
          if (src && typeof clusterId === 'number') {
            src
              .getClusterExpansionZoom(clusterId)
              .then((zoom) => {
                const coords = (clusterFeats[0].geometry as GeoJSON.Point).coordinates as [
                  number,
                  number,
                ];
                map.easeTo({ center: coords, zoom: Math.min(zoom + 0.5, 14), duration: 600 });
              })
              .catch(() => {});
          }
          return;
        }
      }

      // 2. Check individual landmark click (signature national icons first, then category icons)
      const lmClickableLayers = ['landmarks-signature-points', 'landmarks-points'].filter((id) =>
        Boolean(map.getLayer(id)),
      );
      if (lmClickableLayers.length > 0) {
        const lmFeats = map.queryRenderedFeatures(e.point, {
          layers: lmClickableLayers,
        });
        if (lmFeats.length > 0) {
          const lid = lmFeats[0].properties?.id as string | undefined;
          if (lid) {
            stateRef.current.navigate(`/landmark/${lid}`);
            return;
          }
        }
      }

      // 3. Check district click when district layer is active & zoomed in
      if (map.getLayer('districts-fill') && map.getZoom() >= 8.4) {
        const distFeats = map.queryRenderedFeatures(e.point, {
          layers: ['districts-fill'],
        });
        if (distFeats.length > 0) {
          const did = distFeats[0].properties?.districtId as string | undefined;
          const pid = distFeats[0].properties?.provinceId as string | undefined;
          if (did && pid) {
            useAtlasStore.getState().selectDistrict(did, pid);
            stateRef.current.navigate(`/province/${pid}?district=${encodeURIComponent(did)}`);
            return;
          }
        }
      }

      // 4. Check province polygon click
      if (map.getLayer('provinces-fill')) {
        const provFeats = map.queryRenderedFeatures(e.point, {
          layers: ['provinces-fill'],
        });
        if (provFeats.length > 0) {
          const pid = provFeats[0].properties?.provinceId as string | undefined;
          if (pid) {
            stateRef.current.navigate(`/province/${pid}`);
            return;
          }
        }
      }
    });

    // Hover feedback for landmarks & provinces (HTML DOM tooltips shape Khmer natively)
    map.on('mousemove', (e) => {
      if (stateRef.current.measureMode !== 'off') {
        map.getCanvas().style.cursor = 'crosshair';
        popup.remove();
        return;
      }

      const lmHoverLayers = [
        'landmarks-signature-points',
        'landmarks-points',
        'landmarks-clusters',
      ].filter((id) => Boolean(map.getLayer(id)));
      if (lmHoverLayers.length > 0) {
        const lmHits = map.queryRenderedFeatures(e.point, {
          layers: lmHoverLayers,
        });
        if (lmHits.length > 0) {
          map.getCanvas().style.cursor = 'pointer';
          const props = lmHits[0].properties ?? {};
          if (props.point_count) {
            popup
              .setLngLat(e.lngLat)
              .setHTML(
                `<div class="text-xs font-medium">${props.point_count} ${stateRef.current.language === 'km' ? 'ទីតាំង (ចុចដើម្បីពង្រីក)' : 'landmarks (click to zoom)'}</div>`,
              )
              .addTo(map);
          } else {
            const lid = String(props.id ?? '');
            const title = stateRef.current.language === 'km' ? props.nameKm : props.nameEn;
            const sub = stateRef.current.language === 'km' ? props.nameEn : props.nameKm;
            const cat = LANDMARK_CATEGORY_META[props.category as keyof typeof LANDMARK_CATEGORY_META];
            const catLabel = cat
              ? stateRef.current.language === 'km'
                ? cat.km
                : cat.en
              : '';
            const rawThumb = lid ? getLandmarkPhotos(lid)[0]?.thumbSrc : undefined;
            const thumb = rawThumb ? resolveImageUrl(rawThumb, 'thumbnail') : undefined;
            const imgHtml = thumb
              ? `<img src="${thumb}" alt="" width="48" height="48" loading="lazy" decoding="async" style="width:48px;height:48px;object-fit:cover;border-radius:6px;flex-shrink:0;background:var(--bg-subtle);" onerror="this.style.display='none'" />`
              : '';
            popup
              .setLngLat(e.lngLat)
              .setHTML(
                `<div style="display:flex;align-items:center;gap:8px;max-width:230px;">${imgHtml}<div class="text-xs leading-snug" style="min-width:0;"><div class="font-semibold" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${title}</div><div style="opacity:0.75;font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${sub}</div>${catLabel ? `<div style="opacity:0.65;font-size:10px;margin-top:2px;">${catLabel}</div>` : ''}</div></div>`,
              )
              .addTo(map);
          }
          return;
        }
      }

      if (map.getLayer('provinces-fill')) {
        const provHits = map.queryRenderedFeatures(e.point, { layers: ['provinces-fill'] });
        if (provHits.length > 0) {
          map.getCanvas().style.cursor = 'pointer';
          const props = provHits[0].properties ?? {};
          const pid = props.provinceId as string;
          stateRef.current.setHoveredProvinceId(pid);
          const auth = AUTHORITATIVE_PROVINCES[pid];
          const nameMain =
            stateRef.current.language === 'km'
              ? (auth?.fullAdminNameKm ?? props.nameKm)
              : (auth?.nameEn ?? props.nameEn);
          const nameAlt =
            stateRef.current.language === 'km'
              ? (auth?.nameEn ?? props.nameEn)
              : (auth?.nameKm ?? props.nameKm);
          const pop =
            typeof props.population === 'number'
              ? formatNumber(props.population, stateRef.current.language)
              : '';
          popup
            .setLngLat(e.lngLat)
            .setHTML(
              `<div class="text-xs leading-snug"><div class="font-semibold">${nameMain}</div><div class="opacity-75">${nameAlt}${pop ? ` · ${pop}` : ''}</div></div>`,
            )
            .addTo(map);
          return;
        }
      }

      map.getCanvas().style.cursor = '';
      stateRef.current.setHoveredProvinceId(null);
      popup.remove();
    });

    map.getCanvas().addEventListener('webglcontextlost', (ev) => {
      ev.preventDefault();
      useAtlasStore.getState().setMapError('WebGL context lost. Reloading map canvas…');
    });

    mapRef.current = map;

    return () => {
      popup.remove();
      map.remove();
      mapRef.current = null;
    };
  }, [webglOk]);

  // Switch MapLibre base style cleanly when mapStyle or resolvedTheme changes
  const prevStyleKeyRef = useRef<string>(`${mapStyle}:${resolvedTheme}`);
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const key = `${mapStyle}:${resolvedTheme}`;
    if (key === prevStyleKeyRef.current) return;
    prevStyleKeyRef.current = key;
    setTileFallbackNotice(false);
    map.setStyle(getMapStyleSpec(mapStyle, resolvedTheme));
  }, [mapStyle, resolvedTheme]);

  // Attach/refresh Cambodia GeoJSON sources, 3D terrain DEM, hydrology, landmarks, and shaped sprite label layers
  useEffect(() => {
    const map = mapRef.current;
    if (!map || styleLoadedTick === 0) return;

    let cancelled = false;

    async function setupAtlasLayers() {
      if (!map || cancelled) return;
      await ensureKhmerCanvasFonts();
      if (cancelled || !map.getStyle()) return;

      const storeState = useAtlasStore.getState();
      const mode = storeState.mapLabelMode;

      // 1. Add AWS Terrarium 3D Elevation DEM source + hillshade
      if (!map.getSource('aws-terrarium')) {
        try {
          map.addSource('aws-terrarium', {
            type: 'raster-dem',
            tiles: AWS_TERRARIUM_TILES,
            tileSize: 256,
            encoding: 'terrarium',
            maxzoom: 15,
          });
        } catch {
          // Ignore if terrain source fails
        }
      }

      if (!map.getLayer('cambodia-hillshade') && map.getSource('aws-terrarium')) {
        try {
          map.addLayer({
            id: 'cambodia-hillshade',
            type: 'hillshade',
            source: 'aws-terrarium',
            layout: {
              visibility: storeState.layers.hillshade ? 'visible' : 'none',
            },
            paint: {
              'hillshade-shadow-color': isDark ? '#06110e' : '#3a4a3f',
              'hillshade-highlight-color': isDark ? '#4a5c53' : '#f7f3e8',
              'hillshade-exaggeration': 0.35,
            },
          });
        } catch {
          // Ignore
        }
      }

      // 2. Load Cambodia ADM0 & ADM1 verified GeoJSON
      const [adm0, adm1Raw] = await Promise.all([
        loadGeoJsonCached('/geo/country/cambodia-adm0.geojson'),
        loadGeoJsonCached('/geo/provinces/cambodia-adm1.geojson'),
      ]);
      if (cancelled || !map.getStyle()) return;

      // Enrich ADM1 features with verified 2019 -> 2024 population growth % for thematic choropleth
      const adm1: GeoJSON.FeatureCollection | null = adm1Raw
        ? {
            type: 'FeatureCollection',
            features: adm1Raw.features.map((f) => {
              const pid = String(f.properties?.provinceId ?? '');
              const prof = PROVINCES_BY_ID[pid];
              const growthPct =
                prof && prof.population.census2019 > 0
                  ? +(((prof.population.total - prof.population.census2019) / prof.population.census2019) * 100).toFixed(1)
                  : 0;
              return {
                ...f,
                properties: {
                  ...f.properties,
                  growthPct,
                },
              };
            }),
          }
        : null;

      if (adm1 && !map.getSource('provinces-source')) {
        map.addSource('provinces-source', {
          type: 'geojson',
          data: adm1,
        });

        map.addLayer({
          id: 'provinces-fill',
          type: 'fill',
          source: 'provinces-source',
          paint: {
            'fill-color': getChoroplethExpression(storeState.choroplethMetric, isDark),
            'fill-opacity':
              storeState.choroplethMetric === 'none'
                ? mapStyle === 'satellite'
                  ? 0.04
                  : 0.08
                : storeState.choroplethOpacity,
          },
        });

        map.addLayer({
          id: 'provinces-extrusion',
          type: 'fill-extrusion',
          source: 'provinces-source',
          layout: {
            visibility: storeState.layers.extrusion3dStats ? 'visible' : 'none',
          },
          paint: {
            'fill-extrusion-color': getChoroplethExpression('population', isDark),
            'fill-extrusion-height': ['*', ['get', 'population'], 0.032],
            'fill-extrusion-base': 0,
            'fill-extrusion-opacity': 0.78,
          },
        });

        map.addLayer({
          id: 'provinces-outline',
          type: 'line',
          source: 'provinces-source',
          paint: {
            'line-color': isDark ? '#c6ad8b' : '#193c34',
            'line-width': ['interpolate', ['linear'], ['zoom'], 6, 1.0, 10, 1.8],
            'line-opacity': 0.58,
          },
        });

        map.addLayer({
          id: 'provinces-hover',
          type: 'line',
          source: 'provinces-source',
          filter: ['==', ['get', 'provinceId'], ''],
          paint: {
            'line-color': '#a5824e',
            'line-width': 2.6,
          },
        });

        map.addLayer({
          id: 'provinces-selected-fill',
          type: 'fill',
          source: 'provinces-source',
          filter: ['==', ['get', 'provinceId'], ''],
          paint: {
            'fill-color': isDark ? '#c6ad8b' : '#193c34',
            'fill-opacity': 0.22,
          },
        });

        map.addLayer({
          id: 'provinces-selected-outline',
          type: 'line',
          source: 'provinces-source',
          filter: ['==', ['get', 'provinceId'], ''],
          paint: {
            'line-color': isDark ? '#e6cca4' : '#193c34',
            'line-width': 3.2,
          },
        });

        map.addLayer({
          id: 'provinces-compare-outline',
          type: 'line',
          source: 'provinces-source',
          filter: ['in', ['get', 'provinceId'], ['literal', []]],
          paint: {
            'line-color': '#a5824e',
            'line-width': 3.2,
            'line-dasharray': [2, 1.5],
          },
        });
      }

      // 3. Country national border (ADM0)
      if (adm0 && !map.getSource('country-source')) {
        map.addSource('country-source', { type: 'geojson', data: adm0 });
        map.addLayer({
          id: 'country-outline',
          type: 'line',
          source: 'country-source',
          paint: {
            'line-color': isDark ? '#d2ae75' : '#193c34',
            'line-width': ['interpolate', ['linear'], ['zoom'], 5.5, 2.2, 9, 3.0],
            'line-opacity': 0.9,
          },
        });
      }

      // 3.5 Hydrology overlay (Mekong, Tonle Sap Lake & River, Bassac, 3S tributaries)
      if (!map.getSource('hydro-rivers-source')) {
        map.addSource('hydro-rivers-source', {
          type: 'geojson',
          data: buildRiversGeoJson(),
        });
        map.addSource('hydro-lake-source', {
          type: 'geojson',
          data: { type: 'FeatureCollection', features: [TONLE_SAP_LAKE_POLYGON] },
        });
        map.addLayer({
          id: 'hydro-tonle-sap-fill',
          type: 'fill',
          source: 'hydro-lake-source',
          layout: {
            visibility: storeState.layers.waterways ? 'visible' : 'none',
          },
          paint: {
            'fill-color': isDark ? '#2b5f78' : '#5897b3',
            'fill-opacity': isDark ? 0.34 : 0.24,
          },
        });
        map.addLayer({
          id: 'hydro-tonle-sap-outline',
          type: 'line',
          source: 'hydro-lake-source',
          layout: {
            visibility: storeState.layers.waterways ? 'visible' : 'none',
          },
          paint: {
            'line-color': isDark ? '#73a3b8' : '#356c85',
            'line-width': 1.2,
            'line-opacity': 0.75,
          },
        });
        map.addLayer({
          id: 'hydro-rivers-line',
          type: 'line',
          source: 'hydro-rivers-source',
          layout: {
            visibility: storeState.layers.waterways ? 'visible' : 'none',
            'line-cap': 'round',
            'line-join': 'round',
          },
          paint: {
            'line-color': isDark ? '#6ba7c2' : '#356c85',
            'line-width': [
              'case',
              ['==', ['get', 'kind'], 'mainstem'],
              ['interpolate', ['linear'], ['zoom'], 6, 2.2, 10, 4.2],
              ['interpolate', ['linear'], ['zoom'], 6, 1.3, 10, 2.6],
            ],
            'line-opacity': 0.78,
          },
        });
      }

      // 4. Ancient Capitals overlay (toggled from Atlas Layers or History & Heritage)
      if (!map.getSource('atlas-capitals-source')) {
        const capGeoJson: GeoJSON.FeatureCollection = {
          type: 'FeatureCollection',
          features: ANCIENT_CAPITALS.map((c) => ({
            type: 'Feature',
            geometry: { type: 'Point', coordinates: c.coordinates },
            properties: {
              id: c.id,
              order: c.order,
              nameEn: c.name.en,
              nameKm: c.name.km,
            },
          })),
        };
        map.addSource('atlas-capitals-source', { type: 'geojson', data: capGeoJson });
        map.addLayer({
          id: 'atlas-ancient-capitals-ring',
          type: 'circle',
          source: 'atlas-capitals-source',
          layout: {
            visibility: storeState.layers.ancientCapitals ? 'visible' : 'none',
          },
          paint: {
            'circle-radius': 9,
            'circle-color': 'rgba(165, 130, 78, 0.25)',
            'circle-stroke-width': 2,
            'circle-stroke-color': '#d2ae75',
          },
        });
      }

      // 5. Landmarks Custom Architectural & Category Icon Layers (LOD + Canvas2D Cluster Badges)
      const isHeritage = storeState.mapStyle === 'heritage';
      const icoPrefix = `kmb-ico:${isDark ? 'd' : 'l'}:${isHeritage ? 'h' : 's'}:0:`;
      const clusterPrefix = `kmb-cluster:${isDark ? 'd' : 'l'}:`;

      if (!map.getSource('landmarks-source')) {
        map.addSource('landmarks-source', {
          type: 'geojson',
          data: clusteredLandmarksGeoJson,
          cluster: true,
          clusterMaxZoom: 10.2,
          clusterRadius: 56,
        });

        // Numbered Canvas2D cluster badge sprites — collision-aware so they NEVER stamp over province names
        map.addLayer({
          id: 'landmarks-clusters',
          type: 'symbol',
          source: 'landmarks-source',
          filter: ['has', 'point_count'],
          layout: {
            visibility:
              storeState.layers.landmarks && storeState.layers.landmarkClusters ? 'visible' : 'none',
            'icon-image': ['concat', clusterPrefix, ['get', 'point_count_abbreviated']],
            'icon-allow-overlap': false,
            'icon-ignore-placement': false,
            'icon-padding': 6,
            'symbol-sort-key': 8,
          },
        });

        map.addLayer({
          id: 'landmarks-unesco-halo',
          type: 'circle',
          source: 'landmarks-source',
          filter: [
            'all',
            ['!', ['has', 'point_count']],
            ['any', ['==', ['get', 'unescoStatus'], 'world-heritage'], ['==', ['get', 'has3dModel'], true]],
          ],
          paint: {
            'circle-radius': ['interpolate', ['linear'], ['zoom'], 6, 13, 12, 16],
            'circle-color': 'transparent',
            'circle-stroke-width': 2,
            'circle-stroke-color': '#d2ae75',
            'circle-stroke-opacity': 0.9,
          },
        });

        // Custom SVG/Canvas2D cartographic icons for all unclustered landmarks
        map.addLayer({
          id: 'landmarks-points',
          type: 'symbol',
          source: 'landmarks-source',
          filter: ['!', ['has', 'point_count']],
          layout: {
            'icon-image': ['concat', icoPrefix, ['get', 'iconKey']],
            'icon-size': ['interpolate', ['linear'], ['zoom'], 6, 0.82, 10, 1.0, 14, 1.15],
            'symbol-sort-key': ['get', 'iconTier'],
            'icon-allow-overlap': false,
            'icon-padding': 4,
          },
        });

        map.addLayer({
          id: 'landmarks-selected-ring',
          type: 'circle',
          source: 'landmarks-source',
          filter: ['==', ['get', 'id'], ''],
          paint: {
            'circle-radius': 19,
            'circle-color': 'rgba(165, 130, 78, 0.18)',
            'circle-stroke-width': 3,
            'circle-stroke-color': isDark ? '#f3f0e8' : '#193c34',
          },
        });
      }

      // 5b. Unclustered Signature National Architectural Landmarks (Angkor Wat, Royal Palace, Koh Ker, etc.)
      // Excluded from landmarks-source (zero double counting) & collision-aware against province labels
      if (!map.getSource('landmarks-signature-source')) {
        map.addSource('landmarks-signature-source', {
          type: 'geojson',
          data: signatureLandmarksGeoJson,
        });
        map.addLayer({
          id: 'landmarks-signature-points',
          type: 'symbol',
          source: 'landmarks-signature-source',
          minzoom: 5.5,
          maxzoom: 17.5,
          layout: {
            visibility: storeState.layers.landmarks ? 'visible' : 'none',
            'icon-image': ['concat', icoPrefix, ['get', 'iconKey']],
            'icon-size': ['interpolate', ['linear'], ['zoom'], 5.8, 0.82, 9.5, 1.04, 13, 1.18],
            'symbol-sort-key': 2,
            'icon-allow-overlap': false,
            'icon-padding': 6,
          },
        });
      }

      // 6. Browser-Shaped HarfBuzz Canvas2D Sprite Label Layers (ZERO broken Khmer glyphs!)
      // 6a. Country label (low zoom overview)
      if (!map.getSource('kmb-country-label-source')) {
        map.addSource('kmb-country-label-source', {
          type: 'geojson',
          data: {
            type: 'FeatureCollection',
            features: [
              {
                type: 'Feature',
                geometry: { type: 'Point', coordinates: [104.95, 12.78] },
                properties: { id: 'cambodia' },
              },
            ],
          },
        });
        map.addLayer({
          id: 'kmb-country-label',
          type: 'symbol',
          source: 'kmb-country-label-source',
          minzoom: 5.0,
          maxzoom: 6.3,
          layout: {
            'icon-image': buildLabelSpriteId('country:cambodia', mode, isDark, fontEpoch),
            'icon-allow-overlap': true,
            'icon-ignore-placement': false,
          },
        });
      }

      // 6b. Province & Phnom Penh Capital shaped labels
      if (!map.getSource('province-labels-source')) {
        const labelGeoJson: GeoJSON.FeatureCollection = {
          type: 'FeatureCollection',
          features: PROVINCES.map((p) => ({
            type: 'Feature',
            geometry: { type: 'Point', coordinates: p.coordinates },
            properties: {
              provinceId: p.id,
              priority: p.isCapitalMunicipality
                ? 1
                : p.id === 'siem-reap' || p.id === 'battambang' || p.id === 'tboung-khmum'
                  ? 2
                  : p.id === 'preah-sihanouk' || p.id === 'pailin' || p.id === 'kampong-thom'
                    ? 3
                    : 5,
            },
          })),
        };
        map.addSource('province-labels-source', { type: 'geojson', data: labelGeoJson });
        map.addLayer({
          id: 'province-labels',
          type: 'symbol',
          source: 'province-labels-source',
          minzoom: 5.8,
          maxzoom: 12.2,
          layout: {
            visibility: storeState.layers.provinceLabels ? 'visible' : 'none',
            'icon-image': buildSpriteKeyExpr('prov', 'provinceId', mode, isDark, fontEpoch),
            'symbol-sort-key': ['get', 'priority'],
            'icon-anchor': 'center',
            'icon-allow-overlap': false,
            'icon-padding': 2,
          },
        });
      }

      // 6c. Physical geography shaped labels (rivers, Tonle Sap Lake, mountain peaks/ranges, parks, islands)
      if (!map.getSource('kmb-physical-labels-source')) {
        const physGeoJson: GeoJSON.FeatureCollection = {
          type: 'FeatureCollection',
          features: PHYSICAL_FEATURES.map((f) => ({
            type: 'Feature',
            geometry: { type: 'Point', coordinates: f.coordinates },
            properties: {
              id: f.id,
              priority:
                f.id === 'phys-tonle-sap-lake' || f.id === 'phys-mekong-river' || f.id === 'phys-phnom-aural'
                  ? 3
                  : 8,
            },
          })),
        };
        map.addSource('kmb-physical-labels-source', { type: 'geojson', data: physGeoJson });
        map.addLayer({
          id: 'kmb-physical-labels',
          type: 'symbol',
          source: 'kmb-physical-labels-source',
          minzoom: 6.8,
          maxzoom: 13.5,
          layout: {
            visibility: storeState.layers.physicalLabels ? 'visible' : 'none',
            'icon-image': buildSpriteKeyExpr('phys', 'id', mode, isDark, fontEpoch),
            'symbol-sort-key': ['get', 'priority'],
            'icon-anchor': 'center',
            'icon-allow-overlap': false,
            'icon-padding': 6,
          },
        });
      }

      // 6d. ADM2 District / Municipality / Khan shaped labels (zoom >= 8.4)
      if (!map.getSource('kmb-district-labels-source')) {
        const distLabelGeoJson: GeoJSON.FeatureCollection = {
          type: 'FeatureCollection',
          features: ALL_OFFICIAL_DISTRICTS.map((d) => ({
            type: 'Feature',
            geometry: { type: 'Point', coordinates: d.centroid },
            properties: {
              id: d.id,
              priority: d.adminType === 'municipality' || d.adminType === 'khan' ? 6 : 10,
            },
          })),
        };
        map.addSource('kmb-district-labels-source', { type: 'geojson', data: distLabelGeoJson });
        map.addLayer({
          id: 'kmb-district-labels',
          type: 'symbol',
          source: 'kmb-district-labels-source',
          minzoom: 8.4,
          maxzoom: 15.0,
          layout: {
            visibility: storeState.layers.districtLabels ? 'visible' : 'none',
            'icon-image': buildSpriteKeyExpr('dist', 'id', mode, isDark, fontEpoch),
            'symbol-sort-key': ['get', 'priority'],
            'icon-anchor': 'center',
            'icon-allow-overlap': false,
            'icon-padding': 5,
          },
        });
      }

      // 6e. Landmark shaped labels (zoom >= 9.2, offset below landmark dots so markers never overlap text)
      if (!map.getLayer('kmb-landmark-labels') && map.getSource('landmarks-source')) {
        map.addLayer({
          id: 'kmb-landmark-labels',
          type: 'symbol',
          source: 'landmarks-source',
          filter: ['!', ['has', 'point_count']],
          minzoom: 9.2,
          maxzoom: 17.5,
          layout: {
            visibility: storeState.layers.landmarks && storeState.layers.landmarkLabels ? 'visible' : 'none',
            'icon-image': buildSpriteKeyExpr('lm', 'id', mode, isDark, fontEpoch),
            'icon-anchor': 'top',
            'icon-offset': [0, 12],
            'icon-allow-overlap': false,
            'icon-padding': 4,
          },
        });
      }

      // 6f. Ancient Capitals shaped labels (when Ancient Capitals layer is active)
      if (!map.getLayer('kmb-capital-labels') && map.getSource('atlas-capitals-source')) {
        map.addLayer({
          id: 'kmb-capital-labels',
          type: 'symbol',
          source: 'atlas-capitals-source',
          layout: {
            visibility: storeState.layers.ancientCapitals ? 'visible' : 'none',
            'icon-image': buildSpriteKeyExpr('cap', 'id', mode, isDark, fontEpoch),
            'icon-anchor': 'top',
            'icon-offset': [0, 14],
            'icon-allow-overlap': false,
            'icon-padding': 5,
          },
        });
      }

      // 7. Measurement overlay source & layers
      if (!map.getSource('measure-source')) {
        map.addSource('measure-source', {
          type: 'geojson',
          data: { type: 'FeatureCollection', features: [] },
        });
        map.addLayer({
          id: 'measure-fill',
          type: 'fill',
          source: 'measure-source',
          filter: ['==', ['geometry-type'], 'Polygon'],
          paint: { 'fill-color': '#a5824e', 'fill-opacity': 0.2 },
        });
        map.addLayer({
          id: 'measure-line',
          type: 'line',
          source: 'measure-source',
          filter: ['in', ['geometry-type'], ['literal', ['LineString', 'Polygon']]],
          paint: {
            'line-color': '#a5824e',
            'line-width': 2.5,
            'line-dasharray': [2, 2],
          },
        });
        map.addLayer({
          id: 'measure-points',
          type: 'circle',
          source: 'measure-source',
          filter: ['==', ['geometry-type'], 'Point'],
          paint: {
            'circle-radius': 5,
            'circle-color': '#193c34',
            'circle-stroke-color': '#f7f5ef',
            'circle-stroke-width': 2,
          },
        });
      }

      // 8. Exploration Route Plan overlay
      if (!map.getSource('route-plan-source')) {
        map.addSource('route-plan-source', {
          type: 'geojson',
          data: { type: 'FeatureCollection', features: [] },
        });
        map.addLayer({
          id: 'route-plan-line',
          type: 'line',
          source: 'route-plan-source',
          filter: ['==', ['geometry-type'], 'LineString'],
          paint: {
            'line-color': isDark ? '#73a3b8' : '#3b677a',
            'line-width': 3,
            'line-dasharray': [3, 2],
          },
        });
        map.addLayer({
          id: 'route-plan-stops',
          type: 'circle',
          source: 'route-plan-source',
          filter: ['==', ['geometry-type'], 'Point'],
          paint: {
            'circle-radius': 10,
            'circle-color': '#193c34',
            'circle-stroke-color': '#f7f5ef',
            'circle-stroke-width': 2,
          },
        });
        if (map.getStyle()?.glyphs) {
          map.addLayer({
            id: 'route-plan-numbers',
            type: 'symbol',
            source: 'route-plan-source',
            filter: ['==', ['geometry-type'], 'Point'],
            layout: {
              'text-field': ['to-string', ['get', 'order']],
              'text-font': ['Noto Sans Bold'],
              'text-size': 10,
              'text-allow-overlap': true,
            },
            paint: {
              'text-color': '#f7f5ef',
            },
          });
        }
      }

      // 9. Elevation profile interactive hover marker
      if (!map.getSource('elevation-hover-source')) {
        map.addSource('elevation-hover-source', {
          type: 'geojson',
          data: { type: 'FeatureCollection', features: [] },
        });
        map.addLayer({
          id: 'elevation-hover-dot',
          type: 'circle',
          source: 'elevation-hover-source',
          paint: {
            'circle-radius': 7,
            'circle-color': '#d2ae75',
            'circle-stroke-color': '#193c34',
            'circle-stroke-width': 2.5,
          },
        });
      }

      // 10. Personal Local Markers overlay (visually distinct from verified geographic datasets)
      if (!map.getSource('personal-markers-source')) {
        map.addSource('personal-markers-source', {
          type: 'geojson',
          data: { type: 'FeatureCollection', features: [] },
        });
        map.addLayer({
          id: 'personal-markers-ring',
          type: 'circle',
          source: 'personal-markers-source',
          paint: {
            'circle-radius': 11,
            'circle-color': 'rgba(180, 83, 9, 0.20)',
            'circle-stroke-color': '#d97706',
            'circle-stroke-width': 2,
          },
        });
        map.addLayer({
          id: 'personal-markers-dot',
          type: 'circle',
          source: 'personal-markers-source',
          paint: {
            'circle-radius': 5,
            'circle-color': '#d97706',
            'circle-stroke-color': '#ffffff',
            'circle-stroke-width': 1.8,
          },
        });
      }
    }

    void setupAtlasLayers();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [styleLoadedTick, isDark]);

  // Lazy-load ADM2 district boundaries only when needed
  useEffect(() => {
    const map = mapRef.current;
    if (!map || styleLoadedTick === 0) return;

    const shouldLoadDistricts = layers.districtBoundaries || Boolean(selectedDistrictId);
    if (!shouldLoadDistricts) {
      if (map.getLayer('districts-fill')) {
        map.setLayoutProperty('districts-fill', 'visibility', 'none');
        map.setLayoutProperty('districts-outline', 'visibility', 'none');
        map.setLayoutProperty('districts-selected', 'visibility', 'none');
      }
      return;
    }

    let cancelled = false;
    async function attachDistricts() {
      const adm2 = await loadGeoJsonCached('/geo/districts/cambodia-adm2.geojson');
      if (cancelled || !map || !map.getStyle() || !adm2) return;

      if (!map.getSource('districts-source')) {
        map.addSource('districts-source', { type: 'geojson', data: adm2 });
        const beforeLayer = map.getLayer('provinces-outline') ? 'provinces-outline' : undefined;
        map.addLayer(
          {
            id: 'districts-fill',
            type: 'fill',
            source: 'districts-source',
            paint: {
              'fill-color': isDark ? '#608b9d' : '#4f7b8e',
              'fill-opacity': 0.05,
            },
          },
          beforeLayer,
        );
        map.addLayer(
          {
            id: 'districts-outline',
            type: 'line',
            source: 'districts-source',
            paint: {
              'line-color': isDark ? '#8bb5c7' : '#4f7b8e',
              'line-width': 0.85,
              'line-dasharray': [2, 2],
              'line-opacity': 0.75,
            },
          },
          beforeLayer,
        );
        map.addLayer(
          {
            id: 'districts-selected',
            type: 'fill',
            source: 'districts-source',
            filter: ['==', ['get', 'districtId'], selectedDistrictId ?? ''],
            paint: {
              'fill-color': '#a5824e',
              'fill-opacity': 0.32,
            },
          },
          beforeLayer,
        );
      } else {
        map.setLayoutProperty('districts-fill', 'visibility', 'visible');
        map.setLayoutProperty('districts-outline', 'visibility', 'visible');
        map.setLayoutProperty('districts-selected', 'visibility', 'visible');
        map.setFilter('districts-selected', ['==', ['get', 'districtId'], selectedDistrictId ?? '']);
      }
    }

    void attachDistricts();
    return () => {
      cancelled = true;
    };
  }, [layers.districtBoundaries, selectedDistrictId, styleLoadedTick, isDark]);

  // Synchronize 3D terrain toggle & exaggeration
  useEffect(() => {
    const map = mapRef.current;
    if (!map || styleLoadedTick === 0) return;

    if (is3D && map.getSource('aws-terrarium')) {
      try {
        map.setTerrain({ source: 'aws-terrarium', exaggeration: terrainExaggeration });
      } catch {
        // Ignore if terrain unsupported
      }
      if (map.getPitch() < 30) {
        map.easeTo({ pitch: 54, duration: 750 });
      }
    } else {
      try {
        map.setTerrain(null);
      } catch {
        // Ignore
      }
      if (!layers.extrusion3dStats && map.getPitch() > 5) {
        map.easeTo({ pitch: 0, duration: 600 });
      }
    }
  }, [is3D, terrainExaggeration, layers.extrusion3dStats, styleLoadedTick]);

  // Synchronize layer visibility, choropleth, independent mapLabelMode sprites, and selections (ZERO map recreation!)
  useEffect(() => {
    const map = mapRef.current;
    if (!map || styleLoadedTick === 0) return;

    sanitizeBasemapLabels(map, mapLabelMode);

    const setVis = (id: string, vis: boolean) => {
      if (map.getLayer(id)) map.setLayoutProperty(id, 'visibility', vis ? 'visible' : 'none');
    };

    setVis('country-outline', layers.countryBoundary);
    setVis('provinces-fill', layers.provinceBoundaries || choroplethMetric !== 'none');
    setVis('provinces-outline', layers.provinceBoundaries);
    setVis('province-labels', layers.provinceLabels);
    setVis('kmb-district-labels', layers.districtLabels);
    setVis('kmb-physical-labels', layers.physicalLabels);
    setVis('kmb-landmark-labels', layers.landmarks && layers.landmarkLabels);
    setVis(
      'landmarks-clusters',
      layers.landmarks && layers.landmarkClusters && mapDisplayMode !== 'essential',
    );
    setVis('landmarks-points', layers.landmarks);
    setVis('landmarks-signature-points', layers.landmarks);
    setVis('landmarks-unesco-halo', layers.landmarks);
    setVis('landmarks-selected-ring', layers.landmarks);
    setVis('hydro-tonle-sap-fill', layers.waterways);
    setVis('hydro-tonle-sap-outline', layers.waterways);
    setVis('hydro-rivers-line', layers.waterways);
    setVis('atlas-ancient-capitals-ring', layers.ancientCapitals);
    setVis('kmb-capital-labels', layers.ancientCapitals);
    setVis('cambodia-hillshade', layers.hillshade);
    setVis('provinces-extrusion', layers.extrusion3dStats);

    if (layers.extrusion3dStats && map.getPitch() < 35) {
      map.easeTo({ pitch: 52, duration: 700 });
    }

    if (map.getLayer('provinces-fill')) {
      const isHeritage = mapStyle === 'heritage';
      map.setPaintProperty(
        'provinces-fill',
        'fill-color',
        choroplethMetric === 'none' && isHeritage
          ? isDark
            ? '#3c2e1f'
            : '#dfd1b6'
          : getChoroplethExpression(choroplethMetric, isDark),
      );
      map.setPaintProperty(
        'provinces-fill',
        'fill-opacity',
        choroplethMetric === 'none'
          ? mapStyle === 'satellite'
            ? 0.04
            : isHeritage
              ? isDark
                ? 0.22
                : 0.26
              : 0.08
          : choroplethOpacity,
      );
    }

    // Keep custom landmark & cluster sprites synced with theme & heritage mode
    const icoPrefix = `kmb-ico:${isDark ? 'd' : 'l'}:${mapStyle === 'heritage' ? 'h' : 's'}:0:`;
    const clusterPrefix = `kmb-cluster:${isDark ? 'd' : 'l'}:`;
    if (map.getLayer('landmarks-points')) {
      map.setLayoutProperty('landmarks-points', 'icon-image', ['concat', icoPrefix, ['get', 'iconKey']]);
    }
    if (map.getLayer('landmarks-signature-points')) {
      map.setLayoutProperty('landmarks-signature-points', 'icon-image', [
        'concat',
        icoPrefix,
        ['get', 'iconKey'],
      ]);
    }
    if (map.getLayer('landmarks-clusters')) {
      map.setLayoutProperty('landmarks-clusters', 'icon-image', [
        'concat',
        clusterPrefix,
        ['get', 'point_count_abbreviated'],
      ]);
    }

    // Instantly switch all shaped sprite label layers when mapLabelMode, theme, or fontEpoch changes
    if (map.getLayer('kmb-country-label')) {
      map.setLayoutProperty(
        'kmb-country-label',
        'icon-image',
        buildLabelSpriteId('country:cambodia', mapLabelMode, isDark, fontEpoch),
      );
    }
    if (map.getLayer('province-labels')) {
      map.setLayoutProperty(
        'province-labels',
        'icon-image',
        buildSpriteKeyExpr('prov', 'provinceId', mapLabelMode, isDark, fontEpoch),
      );
    }
    if (map.getLayer('kmb-physical-labels')) {
      map.setLayoutProperty(
        'kmb-physical-labels',
        'icon-image',
        buildSpriteKeyExpr('phys', 'id', mapLabelMode, isDark, fontEpoch),
      );
    }
    if (map.getLayer('kmb-district-labels')) {
      map.setLayoutProperty(
        'kmb-district-labels',
        'icon-image',
        buildSpriteKeyExpr('dist', 'id', mapLabelMode, isDark, fontEpoch),
      );
    }
    if (map.getLayer('kmb-landmark-labels')) {
      map.setLayoutProperty(
        'kmb-landmark-labels',
        'icon-image',
        buildSpriteKeyExpr('lm', 'id', mapLabelMode, isDark, fontEpoch),
      );
    }
    if (map.getLayer('kmb-capital-labels')) {
      map.setLayoutProperty(
        'kmb-capital-labels',
        'icon-image',
        buildSpriteKeyExpr('cap', 'id', mapLabelMode, isDark, fontEpoch),
      );
    }

    if (map.getLayer('provinces-hover')) {
      map.setFilter('provinces-hover', ['==', ['get', 'provinceId'], hoveredProvinceId ?? '']);
    }
    if (map.getLayer('provinces-selected-fill')) {
      map.setFilter('provinces-selected-fill', ['==', ['get', 'provinceId'], selectedProvinceId ?? '']);
      map.setFilter('provinces-selected-outline', [
        '==',
        ['get', 'provinceId'],
        selectedProvinceId ?? '',
      ]);
    }
    if (map.getLayer('provinces-compare-outline')) {
      const ids = activeSidebarTab === 'compare' ? comparedProvinceIds : [];
      map.setFilter('provinces-compare-outline', ['in', ['get', 'provinceId'], ['literal', ids]]);
    }
    if (map.getLayer('landmarks-selected-ring')) {
      map.setFilter('landmarks-selected-ring', ['==', ['get', 'id'], selectedLandmarkId ?? '']);
    }
  }, [
    layers,
    choroplethMetric,
    choroplethOpacity,
    isDark,
    mapStyle,
    mapLabelMode,
    fontEpoch,
    hoveredProvinceId,
    selectedProvinceId,
    selectedLandmarkId,
    comparedProvinceIds,
    activeSidebarTab,
    mapDisplayMode,
    styleLoadedTick,
  ]);

  // Update filtered landmarks data smoothly (without double-counting signature tier-1 icons)
  useEffect(() => {
    const map = mapRef.current;
    if (!map || styleLoadedTick === 0) return;
    const src = map.getSource('landmarks-source') as GeoJSONSource | undefined;
    if (src) src.setData(clusteredLandmarksGeoJson);
    const sigSrc = map.getSource('landmarks-signature-source') as GeoJSONSource | undefined;
    if (sigSrc) sigSrc.setData(signatureLandmarksGeoJson);
  }, [clusteredLandmarksGeoJson, signatureLandmarksGeoJson, styleLoadedTick]);

  // Update measurement overlay geometry
  useEffect(() => {
    const map = mapRef.current;
    if (!map || styleLoadedTick === 0) return;
    const src = map.getSource('measure-source') as GeoJSONSource | undefined;
    if (!src) return;

    const features: GeoJSON.Feature[] = measurePoints.map((pt) => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: pt },
      properties: {},
    }));
    if (measurePoints.length >= 2) {
      features.push({
        type: 'Feature',
        geometry: { type: 'LineString', coordinates: measurePoints },
        properties: {},
      });
    }
    if (measureMode === 'area' && measurePoints.length >= 3) {
      features.push({
        type: 'Feature',
        geometry: { type: 'Polygon', coordinates: [[...measurePoints, measurePoints[0]]] },
        properties: {},
      });
    }
    src.setData({ type: 'FeatureCollection', features });
  }, [measurePoints, measureMode, styleLoadedTick]);

  // Update route planner overlay geometry
  useEffect(() => {
    const map = mapRef.current;
    if (!map || styleLoadedTick === 0) return;
    const src = map.getSource('route-plan-source') as GeoJSONSource | undefined;
    if (!src) return;

    const stops = activePlanLandmarkIds
      .map((id) => getLandmarkById(id))
      .filter((item): item is NonNullable<typeof item> => Boolean(item));

    const features: GeoJSON.Feature[] = stops.map((lm, idx) => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: lm.coordinates },
      properties: { order: idx + 1, id: lm.id },
    }));

    if (stops.length >= 2) {
      features.unshift({
        type: 'Feature',
        geometry: {
          type: 'LineString',
          coordinates: stops.map((s) => s.coordinates),
        },
        properties: {},
      });
    }

    src.setData({ type: 'FeatureCollection', features });
  }, [activePlanLandmarkIds, styleLoadedTick]);

  // Update elevation hover marker
  useEffect(() => {
    const map = mapRef.current;
    if (!map || styleLoadedTick === 0) return;
    const src = map.getSource('elevation-hover-source') as GeoJSONSource | undefined;
    if (!src) return;

    const features: GeoJSON.Feature[] = elevationHoverCoord
      ? [
          {
            type: 'Feature',
            geometry: { type: 'Point', coordinates: elevationHoverCoord },
            properties: {},
          },
        ]
      : [];
    src.setData({ type: 'FeatureCollection', features });
  }, [elevationHoverCoord, styleLoadedTick]);

  // Update personal local markers overlay
  useEffect(() => {
    const map = mapRef.current;
    if (!map || styleLoadedTick === 0) return;
    const src = map.getSource('personal-markers-source') as GeoJSONSource | undefined;
    if (!src) return;
    const features: GeoJSON.Feature[] = personalMarkers.map((m) => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: m.coordinates },
      properties: { id: m.id, title: m.title, category: m.category, notes: m.notes },
    }));
    src.setData({ type: 'FeatureCollection', features });
  }, [personalMarkers, styleLoadedTick]);

  // Execute camera fly-to / fitBounds requests
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !cameraRequest) return;

    if (cameraRequest.bounds) {
      map.fitBounds(cameraRequest.bounds, {
        padding: getResponsiveFitPadding(),
        pitch: cameraRequest.pitch ?? map.getPitch(),
        bearing: cameraRequest.bearing ?? 0,
        duration: 850,
        maxZoom: 12,
      });
    } else if (cameraRequest.center) {
      map.flyTo({
        center: cameraRequest.center,
        zoom: cameraRequest.zoom ?? 11,
        pitch: cameraRequest.pitch ?? (is3D ? 56 : 0),
        bearing: cameraRequest.bearing ?? 0,
        duration: 950,
        essential: true,
      });
    }
  }, [cameraRequest, is3D]);

  // Auto fit to selected province when selected via route
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedProvinceId || selectedLandmarkId) return;
    const prov = PROVINCES_BY_ID[selectedProvinceId];
    if (!prov) return;
    map.fitBounds(
      [
        [prov.bbox[0], prov.bbox[1]],
        [prov.bbox[2], prov.bbox[3]],
      ],
      {
        padding: getResponsiveFitPadding(),
        duration: 850,
        maxZoom: 10.8,
      },
    );
  }, [selectedProvinceId, selectedLandmarkId]);

  if (!webglOk) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[var(--bg-subtle)] p-6 text-center">
        <div className="max-w-md rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-sm">
          <Compass className="mx-auto mb-3 h-10 w-10 text-[var(--accent-bronze)]" />
          <h2 className="font-editorial text-xl font-semibold text-[var(--text-primary)]">
            {t('map.fallback.webglTitle')}
          </h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            {t('map.fallback.webglBody')}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[var(--bg-subtle)]">
      <div
        ref={containerRef}
        className="h-full w-full"
        role="region"
        aria-label={t('brand.subtitle')}
        data-testid="cambodia-map-canvas"
      />

      {quizMapPickActive && (
        <div
          role="status"
          className="pointer-events-none absolute top-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-lg border border-[var(--accent-bronze)] bg-[var(--accent-forest)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-on-primary)] shadow-[var(--shadow-control)]"
        >
          <Compass className="h-3.5 w-3.5 shrink-0 text-[var(--accent-sandstone)]" />
          <span>
            {language === 'km'
              ? 'សូមចុចលើខេត្តនៅលើផែនទី ដើម្បីឆ្លើយសំណួរ'
              : 'Click a province on the map to answer the quiz'}
          </span>
        </div>
      )}

      {tileFallbackNotice && !quizMapPickActive && (
        <div
          role="status"
          className="pointer-events-auto absolute top-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs text-[var(--text-primary)] shadow-sm backdrop-blur-md"
        >
          <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[var(--accent-bronze)]" />
          <span>{t('map.fallback.tileWarning')}</span>
        </div>
      )}

      <MapControls
        mapRef={mapRef}
        bearing={bearing}
        zoomLevel={zoomLevel}
        onOpenCompare={() => setCompareMapOpen(true)}
      />

      {compareMapOpen && (
        <Suspense
          fallback={
            <div className="absolute inset-0 z-30 flex items-center justify-center bg-[var(--bg-canvas)]/90 text-xs text-[var(--text-muted)]">
              Loading map comparison…
            </div>
          }
        >
          <MapCompareView onClose={() => setCompareMapOpen(false)} />
        </Suspense>
      )}
    </div>
  );
}

export function CoordinateReadout() {
  const cursorCoords = useAtlasStore((s) => s.cursorCoords);
  const mapCenterCoords = useAtlasStore((s) => s.mapCenterCoords);
  const active = cursorCoords ?? mapCenterCoords;
  return (
    <div className="pointer-events-none hidden items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] tabular-nums backdrop-blur-md sm:flex">
      <span>{formatCoords(active)}</span>
    </div>
  );
}
