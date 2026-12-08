import { useEffect, useMemo, useRef, useState } from 'react';
import maplibregl, { type GeoJSONSource, type Map as MapLibreMap } from 'maplibre-gl';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, Compass } from 'lucide-react';
import { CAMBODIA_OVERVIEW } from '@/data/country';
import { buildLandmarksGeoJson, getLandmarkById, LANDMARKS } from '@/data/landmarks';
import { hasLandmarkPhotos } from '@/data/media';
import { PROVINCES, PROVINCES_BY_ID } from '@/data/provinces';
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
  return isDark ? '#25423a' : '#193c34';
}

export function CambodiaMap() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const hoverPopupRef = useRef<maplibregl.Popup | null>(null);
  const [webglOk] = useState<boolean>(() => isWebGLSupported());
  const [styleLoadedTick, setStyleLoadedTick] = useState(0);
  const [bearing, setBearing] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(6.6);
  const [tileFallbackNotice, setTileFallbackNotice] = useState(false);

  const language = useAtlasStore((s) => s.language);
  const resolvedTheme = useAtlasStore((s) => s.resolvedTheme);
  const mapStyle = useAtlasStore((s) => s.mapStyle);
  const is3D = useAtlasStore((s) => s.is3D);
  const terrainExaggeration = useAtlasStore((s) => s.terrainExaggeration);
  const choroplethMetric = useAtlasStore((s) => s.choroplethMetric);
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

  const setHoveredProvinceId = useAtlasStore((s) => s.setHoveredProvinceId);
  const setCursorCoords = useAtlasStore((s) => s.setCursorCoords);
  const addMeasurePoint = useAtlasStore((s) => s.addMeasurePoint);
  const setQuizPickedProvinceId = useAtlasStore((s) => s.setQuizPickedProvinceId);

  const isDark = resolvedTheme === 'dark' || mapStyle === 'dark';

  // Compute filtered landmarks GeoJSON
  const filteredLandmarksGeoJson = useMemo(() => {
    const items = LANDMARKS.filter((l) => {
      if (filters.provinceId !== 'all' && l.provinceId !== filters.provinceId) return false;
      if (filters.category !== 'all' && l.category !== filters.category) return false;
      if (filters.periodId !== 'all' && l.periodId !== filters.periodId) return false;
      if (filters.unescoStatus !== 'all' && l.unescoStatus !== filters.unescoStatus) return false;
      if (filters.onlyWithPhotos && !hasLandmarkPhotos(l.id)) return false;
      if (filters.onlyWith3DModel && !l.modelId) return false;
      return true;
    });
    return buildLandmarksGeoJson(items);
  }, [filters]);

  // Keep refs to latest values for native MapLibre event handlers without recreating map
  const stateRef = useRef({
    measureMode,
    quizMapPickActive,
    language,
    navigate,
    addMeasurePoint,
    setHoveredProvinceId,
    setCursorCoords,
    setQuizPickedProvinceId,
  });
  stateRef.current = {
    measureMode,
    quizMapPickActive,
    language,
    navigate,
    addMeasurePoint,
    setHoveredProvinceId,
    setCursorCoords,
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
      new maplibregl.AttributionControl({
        compact: true,
        customAttribution: 'Boundaries: geoBoundaries · Elevation: AWS Terrarium',
      }),
      'bottom-right',
    );

    const popup = new maplibregl.Popup({
      closeButton: false,
      closeOnClick: false,
      offset: 12,
      className: 'atlas-hover-popup',
    });
    hoverPopupRef.current = popup;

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
      setStyleLoadedTick((n) => n + 1);
    });

    map.on('rotate', () => setBearing(map.getBearing()));
    map.on('zoom', () => setZoomLevel(map.getZoom()));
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

      // 2. Check individual landmark click
      if (map.getLayer('landmarks-points')) {
        const lmFeats = map.queryRenderedFeatures(e.point, {
          layers: ['landmarks-points'],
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

    // Hover feedback for landmarks & provinces
    map.on('mousemove', (e) => {
      if (stateRef.current.measureMode !== 'off') {
        map.getCanvas().style.cursor = 'crosshair';
        popup.remove();
        return;
      }

      if (map.getLayer('landmarks-points')) {
        const lmHits = map.queryRenderedFeatures(e.point, {
          layers: ['landmarks-points', 'landmarks-clusters'].filter((id) => Boolean(map.getLayer(id))),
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
            const title = stateRef.current.language === 'km' ? props.nameKm : props.nameEn;
            const sub = stateRef.current.language === 'km' ? props.nameEn : props.nameKm;
            popup
              .setLngLat(e.lngLat)
              .setHTML(
                `<div class="text-xs leading-snug"><div class="font-semibold">${title}</div><div class="opacity-70">${sub}</div></div>`,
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
          const nameMain = stateRef.current.language === 'km' ? props.nameKm : props.nameEn;
          const nameAlt = stateRef.current.language === 'km' ? props.nameEn : props.nameKm;
          const pop = typeof props.population === 'number' ? formatNumber(props.population, stateRef.current.language) : '';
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

  // Attach/refresh Cambodia GeoJSON sources, 3D terrain DEM, landmarks, and measurement overlays after style loads
  useEffect(() => {
    const map = mapRef.current;
    if (!map || styleLoadedTick === 0) return;

    let cancelled = false;

    async function setupAtlasLayers() {
      if (!map || cancelled) return;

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
              visibility: useAtlasStore.getState().layers.hillshade ? 'visible' : 'none',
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
      const [adm0, adm1] = await Promise.all([
        loadGeoJsonCached('/geo/country/cambodia-adm0.geojson'),
        loadGeoJsonCached('/geo/provinces/cambodia-adm1.geojson'),
      ]);
      if (cancelled || !map.getStyle()) return;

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
            'fill-color': getChoroplethExpression(useAtlasStore.getState().choroplethMetric, isDark),
            'fill-opacity': useAtlasStore.getState().choroplethMetric === 'none' ? 0.1 : 0.62,
          },
        });

        // 3D Statistical Extrusion layer (toggled via Layers panel)
        map.addLayer({
          id: 'provinces-extrusion',
          type: 'fill-extrusion',
          source: 'provinces-source',
          layout: {
            visibility: useAtlasStore.getState().layers.extrusion3dStats ? 'visible' : 'none',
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
            'line-opacity': 0.55,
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
            'line-color': isDark ? '#c6ad8b' : '#193c34',
            'line-width': ['interpolate', ['linear'], ['zoom'], 5.5, 2.2, 9, 3.0],
            'line-opacity': 0.9,
          },
        });
      }

      // 4. Province bilingual centroid labels
      if (!map.getSource('province-labels-source')) {
        const labelGeoJson: GeoJSON.FeatureCollection = {
          type: 'FeatureCollection',
          features: PROVINCES.map((p) => ({
            type: 'Feature',
            geometry: { type: 'Point', coordinates: p.coordinates },
            properties: {
              provinceId: p.id,
              nameEn: p.name.en,
              nameKm: p.name.km,
              isCapital: p.isCapitalMunicipality,
            },
          })),
        };
        map.addSource('province-labels-source', { type: 'geojson', data: labelGeoJson });
        if (map.getStyle()?.glyphs) {
          map.addLayer({
            id: 'province-labels',
            type: 'symbol',
            source: 'province-labels-source',
            minzoom: 5.5,
            maxzoom: 11.5,
            layout: {
              'text-field':
                useAtlasStore.getState().language === 'km'
                  ? ['get', 'nameKm']
                  : ['get', 'nameEn'],
              'text-size': ['case', ['get', 'isCapital'], 13, 11],
              'text-font': ['Noto Sans Regular'],
              'text-anchor': 'center',
              'text-allow-overlap': false,
              'text-padding': 4,
            },
            paint: {
              'text-color': isDark ? '#f3f0e8' : '#192321',
              'text-halo-color': isDark ? 'rgba(16, 23, 21, 0.85)' : 'rgba(247, 245, 239, 0.9)',
              'text-halo-width': 1.5,
            },
          });
        }
      }

      // 5. Landmarks clustered GeoJSON source & layers
      if (!map.getSource('landmarks-source')) {
        map.addSource('landmarks-source', {
          type: 'geojson',
          data: filteredLandmarksGeoJson,
          cluster: true,
          clusterMaxZoom: 10.5,
          clusterRadius: 42,
        });

        map.addLayer({
          id: 'landmarks-clusters',
          type: 'circle',
          source: 'landmarks-source',
          filter: ['has', 'point_count'],
          paint: {
            'circle-color': isDark ? '#c6ad8b' : '#193c34',
            'circle-radius': ['step', ['get', 'point_count'], 15, 6, 19, 15, 23],
            'circle-stroke-width': 2.5,
            'circle-stroke-color': isDark ? '#17211e' : '#f7f5ef',
          },
        });

        if (map.getStyle()?.glyphs) {
          map.addLayer({
            id: 'landmarks-cluster-count',
            type: 'symbol',
            source: 'landmarks-source',
            filter: ['has', 'point_count'],
            layout: {
              'text-field': ['get', 'point_count_abbreviated'],
              'text-font': ['Noto Sans Bold'],
              'text-size': 11,
            },
            paint: {
              'text-color': isDark ? '#14221e' : '#f7f5ef',
            },
          });
        }

        // Outer halo for UNESCO World Heritage sites or 3D-model landmarks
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
            'circle-radius': ['interpolate', ['linear'], ['zoom'], 6, 10, 12, 13],
            'circle-color': 'transparent',
            'circle-stroke-width': 2,
            'circle-stroke-color': '#d2ae75',
            'circle-stroke-opacity': 0.9,
          },
        });

        map.addLayer({
          id: 'landmarks-points',
          type: 'circle',
          source: 'landmarks-source',
          filter: ['!', ['has', 'point_count']],
          paint: {
            'circle-color': ['get', 'color'],
            'circle-radius': ['interpolate', ['linear'], ['zoom'], 6, 6, 12, 8.5],
            'circle-stroke-width': 2,
            'circle-stroke-color': '#fdfcf9',
          },
        });

        map.addLayer({
          id: 'landmarks-selected-ring',
          type: 'circle',
          source: 'landmarks-source',
          filter: ['==', ['get', 'id'], ''],
          paint: {
            'circle-radius': 14,
            'circle-color': 'transparent',
            'circle-stroke-width': 3,
            'circle-stroke-color': isDark ? '#f3f0e8' : '#193c34',
          },
        });
      }

      // 6. Measurement overlay source & layers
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

      // 7. Exploration Route Plan overlay (numbered stops & Mekong-blue dashed polyline)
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

      // 8. Elevation profile interactive hover marker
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

  // Synchronize layer visibility, choropleth, language labels, and selections
  useEffect(() => {
    const map = mapRef.current;
    if (!map || styleLoadedTick === 0) return;

    const setVis = (id: string, vis: boolean) => {
      if (map.getLayer(id)) map.setLayoutProperty(id, 'visibility', vis ? 'visible' : 'none');
    };

    setVis('country-outline', layers.countryBoundary);
    setVis('provinces-fill', layers.provinceBoundaries || choroplethMetric !== 'none');
    setVis('provinces-outline', layers.provinceBoundaries);
    setVis('province-labels', layers.provinceLabels);
    setVis('landmarks-clusters', layers.landmarks);
    setVis('landmarks-cluster-count', layers.landmarks);
    setVis('landmarks-points', layers.landmarks);
    setVis('landmarks-unesco-halo', layers.landmarks);
    setVis('landmarks-selected-ring', layers.landmarks);
    setVis('cambodia-hillshade', layers.hillshade);
    setVis('provinces-extrusion', layers.extrusion3dStats);

    if (layers.extrusion3dStats && map.getPitch() < 35) {
      map.easeTo({ pitch: 52, duration: 700 });
    }

    if (map.getLayer('provinces-fill')) {
      map.setPaintProperty(
        'provinces-fill',
        'fill-color',
        getChoroplethExpression(choroplethMetric, isDark),
      );
      map.setPaintProperty(
        'provinces-fill',
        'fill-opacity',
        choroplethMetric === 'none' ? (mapStyle === 'satellite' ? 0.04 : 0.09) : 0.65,
      );
    }

    if (map.getLayer('province-labels')) {
      map.setLayoutProperty(
        'province-labels',
        'text-field',
        language === 'km' ? ['get', 'nameKm'] : ['get', 'nameEn'],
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
    isDark,
    mapStyle,
    language,
    hoveredProvinceId,
    selectedProvinceId,
    selectedLandmarkId,
    comparedProvinceIds,
    activeSidebarTab,
    styleLoadedTick,
  ]);

  // Update filtered landmarks data smoothly
  useEffect(() => {
    const map = mapRef.current;
    if (!map || styleLoadedTick === 0) return;
    const src = map.getSource('landmarks-source') as GeoJSONSource | undefined;
    if (src) src.setData(filteredLandmarksGeoJson);
  }, [filteredLandmarksGeoJson, styleLoadedTick]);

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
      />
    </div>
  );
}

export function CoordinateReadout() {
  const cursorCoords = useAtlasStore((s) => s.cursorCoords);
  return (
    <div className="pointer-events-none hidden items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] tabular-nums backdrop-blur-md sm:flex">
      <span>{cursorCoords ? formatCoords(cursorCoords) : '12.5600°N, 104.9900°E'}</span>
    </div>
  );
}
