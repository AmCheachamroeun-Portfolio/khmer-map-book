import { create } from 'zustand';
import type { HistoricalPeriodId, LandmarkCategory, UnescoStatus, UserCollection } from '@/schemas/atlas.schema';
import {
  clearLocalAtlasData,
  DEFAULT_PREFS,
  loadPrefsSafe,
  savePrefsSafe,
  syncCollectionsToIndexedDB,
  type PersistedPrefs,
} from '@/services/storage';

export type MapStyleId =
  | 'standard'
  | 'light'
  | 'dark'
  | 'terrain'
  | 'satellite'
  | 'administrative'
  | 'population'
  | 'heritage';

export type ChoroplethMetric = 'none' | 'population' | 'density' | 'area';
export type MeasureMode = 'off' | 'distance' | 'area';

export interface LayerVisibility {
  countryBoundary: boolean;
  provinceBoundaries: boolean;
  districtBoundaries: boolean;
  provinceLabels: boolean;
  landmarks: boolean;
  hillshade: boolean;
  extrusion3dStats: boolean;
}

export interface LandmarkFilters {
  provinceId: string | 'all';
  category: LandmarkCategory | 'all';
  periodId: HistoricalPeriodId | 'all';
  unescoStatus: UnescoStatus | 'all';
  onlyWithPhotos: boolean;
  onlyWith3DModel: boolean;
}

export interface CameraRequest {
  center?: [number, number];
  zoom?: number;
  pitch?: number;
  bearing?: number;
  bounds?: [[number, number], [number, number]];
  timestamp: number;
}

interface AtlasState {
  // Preferences
  language: 'en' | 'km';
  theme: 'light' | 'dark' | 'system';
  resolvedTheme: 'light' | 'dark';

  // Map state
  mapStyle: MapStyleId;
  is3D: boolean;
  terrainExaggeration: number;
  choroplethMetric: ChoroplethMetric;
  layers: LayerVisibility;
  hoveredProvinceId: string | null;
  cursorCoords: [number, number] | null;
  cameraRequest: CameraRequest | null;
  mapError: string | null;

  // Selection & navigation
  selectedProvinceId: string | null;
  selectedDistrictId: string | null;
  selectedLandmarkId: string | null;
  activeSidebarTab: 'explore' | 'layers' | 'timeline' | 'compare' | 'collections' | 'tools';
  sidebarOpen: boolean;

  // Discovery filters
  filters: LandmarkFilters;
  activeTimelinePeriodId: HistoricalPeriodId | null;

  // Comparison
  comparedProvinceIds: string[];

  // Geographic measurement tool
  measureMode: MeasureMode;
  measurePoints: [number, number][];

  // Local-first personal data
  favoriteProvinces: string[];
  favoriteLandmarks: string[];
  recentSearches: string[];
  recentlyViewed: { type: 'province' | 'landmark'; id: string; viewedAt: string }[];
  collections: UserCollection[];

  // Actions
  setLanguage: (lang: 'en' | 'km') => void;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  setResolvedTheme: (resolved: 'light' | 'dark') => void;
  setMapStyle: (style: MapStyleId) => void;
  setIs3D: (enabled: boolean) => void;
  setTerrainExaggeration: (value: number) => void;
  setChoroplethMetric: (metric: ChoroplethMetric) => void;
  toggleLayer: (key: keyof LayerVisibility) => void;
  setHoveredProvinceId: (id: string | null) => void;
  setCursorCoords: (coords: [number, number] | null) => void;
  requestCamera: (req: Omit<CameraRequest, 'timestamp'>) => void;
  setMapError: (err: string | null) => void;

  selectNational: () => void;
  selectProvince: (provinceId: string | null) => void;
  selectDistrict: (districtId: string | null, provinceId?: string) => void;
  selectLandmark: (landmarkId: string | null, provinceId?: string) => void;

  setSidebarTab: (tab: AtlasState['activeSidebarTab']) => void;
  setSidebarOpen: (open: boolean) => void;

  setFilter: <K extends keyof LandmarkFilters>(key: K, value: LandmarkFilters[K]) => void;
  resetFilters: () => void;
  setTimelinePeriod: (periodId: HistoricalPeriodId | null) => void;

  toggleCompareProvince: (provinceId: string) => void;
  clearCompare: () => void;

  setMeasureMode: (mode: MeasureMode) => void;
  addMeasurePoint: (pt: [number, number]) => void;
  clearMeasure: () => void;

  toggleFavoriteProvince: (id: string) => void;
  toggleFavoriteLandmark: (id: string) => void;
  addRecentSearch: (q: string) => void;
  clearRecentSearches: () => void;
  createCollection: (name: string, description?: string) => void;
  deleteCollection: (id: string) => void;
  toggleItemInCollection: (collectionId: string, item: { type: 'province' | 'landmark'; id: string }) => void;
  clearAllPersonalData: () => void;
}

const initialPrefs: PersistedPrefs =
  typeof window !== 'undefined' ? loadPrefsSafe() : DEFAULT_PREFS;

function persistFromState(s: AtlasState) {
  savePrefsSafe({
    language: s.language,
    theme: s.theme,
    mapStyle: s.mapStyle,
    is3D: s.is3D,
    terrainExaggeration: s.terrainExaggeration,
    favoriteProvinces: s.favoriteProvinces,
    favoriteLandmarks: s.favoriteLandmarks,
    recentSearches: s.recentSearches,
    recentlyViewed: s.recentlyViewed,
    collections: s.collections,
  });
}

const DEFAULT_FILTERS: LandmarkFilters = {
  provinceId: 'all',
  category: 'all',
  periodId: 'all',
  unescoStatus: 'all',
  onlyWithPhotos: false,
  onlyWith3DModel: false,
};

export const useAtlasStore = create<AtlasState>((set, get) => ({
  language: initialPrefs.language,
  theme: initialPrefs.theme,
  resolvedTheme: initialPrefs.theme === 'dark' ? 'dark' : 'light',

  mapStyle: initialPrefs.mapStyle,
  is3D: initialPrefs.is3D,
  terrainExaggeration: initialPrefs.terrainExaggeration,
  choroplethMetric: initialPrefs.mapStyle === 'population' ? 'population' : 'none',
  layers: {
    countryBoundary: true,
    provinceBoundaries: true,
    districtBoundaries: false,
    provinceLabels: true,
    landmarks: true,
    hillshade: true,
    extrusion3dStats: false,
  },
  hoveredProvinceId: null,
  cursorCoords: null,
  cameraRequest: null,
  mapError: null,

  selectedProvinceId: null,
  selectedDistrictId: null,
  selectedLandmarkId: null,
  activeSidebarTab: 'explore',
  sidebarOpen: true,

  filters: DEFAULT_FILTERS,
  activeTimelinePeriodId: null,

  comparedProvinceIds: ['phnom-penh', 'siem-reap', 'battambang'],

  measureMode: 'off',
  measurePoints: [],

  favoriteProvinces: initialPrefs.favoriteProvinces,
  favoriteLandmarks: initialPrefs.favoriteLandmarks,
  recentSearches: initialPrefs.recentSearches,
  recentlyViewed: initialPrefs.recentlyViewed,
  collections: initialPrefs.collections,

  setLanguage: (language) => {
    set({ language });
    persistFromState(get());
  },
  setTheme: (theme) => {
    set({ theme });
    persistFromState(get());
  },
  setResolvedTheme: (resolvedTheme) => set({ resolvedTheme }),
  setMapStyle: (mapStyle) => {
    set((s) => ({
      mapStyle,
      choroplethMetric:
        mapStyle === 'population'
          ? s.choroplethMetric === 'none'
            ? 'population'
            : s.choroplethMetric
          : mapStyle === 'heritage' || mapStyle === 'administrative'
            ? 'none'
            : s.choroplethMetric,
      layers: {
        ...s.layers,
        districtBoundaries: mapStyle === 'administrative' ? true : s.layers.districtBoundaries,
        hillshade: mapStyle === 'terrain' ? true : s.layers.hillshade,
      },
      is3D: mapStyle === 'terrain' ? true : s.is3D,
    }));
    persistFromState(get());
  },
  setIs3D: (is3D) => {
    set({ is3D });
    persistFromState(get());
  },
  setTerrainExaggeration: (terrainExaggeration) => {
    set({ terrainExaggeration });
    persistFromState(get());
  },
  setChoroplethMetric: (choroplethMetric) => set({ choroplethMetric }),
  toggleLayer: (key) =>
    set((s) => ({ layers: { ...s.layers, [key]: !s.layers[key] } })),
  setHoveredProvinceId: (hoveredProvinceId) => set({ hoveredProvinceId }),
  setCursorCoords: (cursorCoords) => set({ cursorCoords }),
  requestCamera: (req) => set({ cameraRequest: { ...req, timestamp: Date.now() } }),
  setMapError: (mapError) => set({ mapError }),

  selectNational: () =>
    set({
      selectedProvinceId: null,
      selectedDistrictId: null,
      selectedLandmarkId: null,
      cameraRequest: {
        bounds: [
          [102.2, 10.25],
          [107.75, 14.75],
        ],
        pitch: get().is3D ? 45 : 0,
        bearing: 0,
        timestamp: Date.now(),
      },
    }),

  selectProvince: (provinceId) => {
    set((s) => {
      const nextRecent = provinceId
        ? [
            { type: 'province' as const, id: provinceId, viewedAt: new Date().toISOString() },
            ...s.recentlyViewed.filter((r) => !(r.type === 'province' && r.id === provinceId)),
          ].slice(0, 15)
        : s.recentlyViewed;
      return {
        selectedProvinceId: provinceId,
        selectedDistrictId: null,
        selectedLandmarkId: null,
        recentlyViewed: nextRecent,
      };
    });
    persistFromState(get());
  },

  selectDistrict: (districtId, provinceId) =>
    set((s) => ({
      selectedDistrictId: districtId,
      selectedProvinceId: provinceId ?? s.selectedProvinceId,
      selectedLandmarkId: null,
      layers: { ...s.layers, districtBoundaries: true },
    })),

  selectLandmark: (landmarkId, provinceId) => {
    set((s) => {
      const nextRecent = landmarkId
        ? [
            { type: 'landmark' as const, id: landmarkId, viewedAt: new Date().toISOString() },
            ...s.recentlyViewed.filter((r) => !(r.type === 'landmark' && r.id === landmarkId)),
          ].slice(0, 15)
        : s.recentlyViewed;
      return {
        selectedLandmarkId: landmarkId,
        selectedProvinceId: provinceId ?? s.selectedProvinceId,
        recentlyViewed: nextRecent,
      };
    });
    persistFromState(get());
  },

  setSidebarTab: (activeSidebarTab) => set({ activeSidebarTab, sidebarOpen: true }),
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),

  setFilter: (key, value) =>
    set((s) => ({ filters: { ...s.filters, [key]: value } })),
  resetFilters: () => set({ filters: DEFAULT_FILTERS, activeTimelinePeriodId: null }),
  setTimelinePeriod: (periodId) =>
    set((s) => ({
      activeTimelinePeriodId: periodId,
      filters: { ...s.filters, periodId: periodId ?? 'all' },
    })),

  toggleCompareProvince: (provinceId) =>
    set((s) => {
      if (s.comparedProvinceIds.includes(provinceId)) {
        return { comparedProvinceIds: s.comparedProvinceIds.filter((id) => id !== provinceId) };
      }
      if (s.comparedProvinceIds.length >= 5) {
        return { comparedProvinceIds: [...s.comparedProvinceIds.slice(1), provinceId] };
      }
      return { comparedProvinceIds: [...s.comparedProvinceIds, provinceId] };
    }),
  clearCompare: () => set({ comparedProvinceIds: [] }),

  setMeasureMode: (measureMode) =>
    set({ measureMode, measurePoints: measureMode === 'off' ? [] : get().measurePoints }),
  addMeasurePoint: (pt) => set((s) => ({ measurePoints: [...s.measurePoints, pt] })),
  clearMeasure: () => set({ measurePoints: [] }),

  toggleFavoriteProvince: (id) => {
    set((s) => ({
      favoriteProvinces: s.favoriteProvinces.includes(id)
        ? s.favoriteProvinces.filter((x) => x !== id)
        : [id, ...s.favoriteProvinces],
    }));
    persistFromState(get());
  },

  toggleFavoriteLandmark: (id) => {
    set((s) => ({
      favoriteLandmarks: s.favoriteLandmarks.includes(id)
        ? s.favoriteLandmarks.filter((x) => x !== id)
        : [id, ...s.favoriteLandmarks],
    }));
    persistFromState(get());
  },

  addRecentSearch: (q) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    set((s) => ({
      recentSearches: [trimmed, ...s.recentSearches.filter((x) => x !== trimmed)].slice(0, 8),
    }));
    persistFromState(get());
  },

  clearRecentSearches: () => {
    set({ recentSearches: [] });
    persistFromState(get());
  },

  createCollection: (name, description = '') => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const col: UserCollection = {
      id: `col-${Date.now().toString(36)}`,
      name: trimmed,
      description: description.trim(),
      itemIds: [],
      createdAt: new Date().toISOString(),
    };
    set((s) => ({ collections: [col, ...s.collections] }));
    const next = get();
    persistFromState(next);
    void syncCollectionsToIndexedDB(next.collections);
  },

  deleteCollection: (id) => {
    set((s) => ({ collections: s.collections.filter((c) => c.id !== id) }));
    const next = get();
    persistFromState(next);
    void syncCollectionsToIndexedDB(next.collections);
  },

  toggleItemInCollection: (collectionId, item) => {
    set((s) => ({
      collections: s.collections.map((c) => {
        if (c.id !== collectionId) return c;
        const exists = c.itemIds.some((x) => x.type === item.type && x.id === item.id);
        return {
          ...c,
          itemIds: exists
            ? c.itemIds.filter((x) => !(x.type === item.type && x.id === item.id))
            : [...c.itemIds, item],
        };
      }),
    }));
    const next = get();
    persistFromState(next);
    void syncCollectionsToIndexedDB(next.collections);
  },

  clearAllPersonalData: () => {
    clearLocalAtlasData();
    set({
      favoriteProvinces: [],
      favoriteLandmarks: [],
      recentSearches: [],
      recentlyViewed: [],
      collections: [],
    });
  },
}));
