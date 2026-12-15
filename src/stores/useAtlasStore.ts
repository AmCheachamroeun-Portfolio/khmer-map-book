import { create } from 'zustand';
import i18n from '@/locales/i18n';
import type { MapLabelMode } from '@/features/map/khmerLabelRenderer';
import type { HistoricalPeriodId, LandmarkCategory, UnescoStatus, UserCollection } from '@/schemas/atlas.schema';
import type { ExplorationPlan } from '@/schemas/experiences.schema';
import {
  clearLocalAtlasData,
  DEFAULT_PREFS,
  loadPrefsSafe,
  savePrefsSafe,
  syncCollectionsToIndexedDB,
  syncPlansToIndexedDB,
  type AtlasBackup,
  type JournalEntry,
  type PersistedPrefs,
  type PersonalMarker,
  type QuizAttempt,
  type VisitedPlace,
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

export type ChoroplethMetric = 'none' | 'population' | 'density' | 'area' | 'growth2019to2024';
export type MeasureMode = 'off' | 'distance' | 'area' | 'elevation';
export type MapDisplayMode = 'all' | 'essential' | 'heritage' | 'nature' | 'historical';

export type SidebarTabId =
  | 'explore'
  | 'geography'
  | 'history'
  | 'stories'
  | 'journeys'
  | 'tours'
  | 'discover'
  | 'layers'
  | 'timeline'
  | 'compare'
  | 'tools'
  | 'collections'
  | 'quiz';

export interface LayerVisibility {
  countryBoundary: boolean;
  provinceBoundaries: boolean;
  districtBoundaries: boolean;
  provinceLabels: boolean;
  districtLabels: boolean;
  physicalLabels: boolean;
  landmarkLabels: boolean;
  landmarks: boolean;
  landmarkClusters: boolean;
  waterways: boolean;
  ancientCapitals: boolean;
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
  mapLabelMode: MapLabelMode;
  theme: 'light' | 'dark' | 'system';
  resolvedTheme: 'light' | 'dark';

  // Map state
  mapStyle: MapStyleId;
  mapDisplayMode: MapDisplayMode;
  is3D: boolean;
  terrainExaggeration: number;
  choroplethMetric: ChoroplethMetric;
  choroplethOpacity: number;
  layers: LayerVisibility;
  hoveredProvinceId: string | null;
  cursorCoords: [number, number] | null;
  mapCenterCoords: [number, number];
  cameraRequest: CameraRequest | null;
  mapError: string | null;
  elevationHoverCoord: [number, number] | null;

  // Selection & navigation
  selectedProvinceId: string | null;
  selectedDistrictId: string | null;
  selectedLandmarkId: string | null;
  activeSidebarTab: SidebarTabId;
  sidebarOpen: boolean;

  // Discovery filters
  filters: LandmarkFilters;
  activeTimelinePeriodId: HistoricalPeriodId | null;

  // Comparison
  comparedProvinceIds: string[];

  // Geographic measurement tool
  measureMode: MeasureMode;
  measurePoints: [number, number][];

  // Exploration Route Planner
  activePlanLandmarkIds: string[];
  savedPlans: ExplorationPlan[];

  // Guided Tour Playback
  activeTourId: string | null;
  tourStopIndex: number;
  tourPlaying: boolean;
  tourSpeedMs: number;
  savedTourIds: string[];

  // Quiz Map Pick Mode
  quizMapPickActive: boolean;
  quizPickedProvinceId: string | null;
  quizHistory: QuizAttempt[];

  // Local-first personal data
  favoriteProvinces: string[];
  favoriteLandmarks: string[];
  recentSearches: string[];
  recentlyViewed: { type: 'province' | 'landmark'; id: string; viewedAt: string }[];
  collections: UserCollection[];
  visitedPlaces: VisitedPlace[];
  journalEntries: JournalEntry[];
  personalMarkers: PersonalMarker[];

  // Actions
  setLanguage: (lang: 'en' | 'km') => void;
  setMapLabelMode: (mode: MapLabelMode) => void;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  setResolvedTheme: (resolved: 'light' | 'dark') => void;
  setMapStyle: (style: MapStyleId) => void;
  setMapDisplayMode: (mode: MapDisplayMode) => void;
  setIs3D: (enabled: boolean) => void;
  setTerrainExaggeration: (value: number) => void;
  setChoroplethMetric: (metric: ChoroplethMetric) => void;
  setChoroplethOpacity: (opacity: number) => void;
  toggleLayer: (key: keyof LayerVisibility) => void;
  setHoveredProvinceId: (id: string | null) => void;
  setCursorCoords: (coords: [number, number] | null) => void;
  setMapCenterCoords: (coords: [number, number]) => void;
  requestCamera: (req: Omit<CameraRequest, 'timestamp'>) => void;
  setMapError: (err: string | null) => void;
  setElevationHoverCoord: (coord: [number, number] | null) => void;

  selectNational: () => void;
  selectProvince: (provinceId: string | null) => void;
  selectDistrict: (districtId: string | null, provinceId?: string) => void;
  selectLandmark: (landmarkId: string | null, provinceId?: string) => void;

  setSidebarTab: (tab: SidebarTabId) => void;
  setSidebarOpen: (open: boolean) => void;

  setFilter: <K extends keyof LandmarkFilters>(key: K, value: LandmarkFilters[K]) => void;
  resetFilters: () => void;
  setTimelinePeriod: (periodId: HistoricalPeriodId | null) => void;

  toggleCompareProvince: (provinceId: string) => void;
  clearCompare: () => void;

  setMeasureMode: (mode: MeasureMode) => void;
  addMeasurePoint: (pt: [number, number]) => void;
  clearMeasure: () => void;

  // Route Planner actions
  addLandmarkToPlan: (landmarkId: string) => void;
  removeLandmarkFromPlan: (landmarkId: string) => void;
  movePlanLandmark: (index: number, direction: -1 | 1) => void;
  clearActivePlan: () => void;
  saveCurrentPlan: (name: string) => void;
  renameSavedPlan: (id: string, name: string) => void;
  deleteSavedPlan: (id: string) => void;
  loadSavedPlan: (id: string) => void;

  // Guided Tour actions
  startTour: (tourId: string) => void;
  stopTour: () => void;
  setTourStopIndex: (idx: number) => void;
  setTourPlaying: (playing: boolean) => void;
  setTourSpeedMs: (ms: number) => void;
  toggleSavedTour: (tourId: string) => void;

  // Quiz actions
  setQuizMapPickActive: (active: boolean) => void;
  setQuizPickedProvinceId: (provinceId: string | null) => void;
  recordQuizAttempt: (attempt: Omit<QuizAttempt, 'id' | 'completedAt'>) => void;

  // Favorites, visited places, travel journal, personal markers, collections & backup
  toggleFavoriteProvince: (id: string) => void;
  toggleFavoriteLandmark: (id: string) => void;
  toggleVisitedPlace: (type: 'province' | 'landmark', id: string, visitedAt?: string, note?: string) => void;
  addJournalEntry: (entry: Omit<JournalEntry, 'id' | 'updatedAt'>) => void;
  updateJournalEntry: (id: string, patch: Partial<Omit<JournalEntry, 'id'>>) => void;
  deleteJournalEntry: (id: string) => void;
  addPersonalMarker: (marker: Omit<PersonalMarker, 'id' | 'createdAt'>) => void;
  deletePersonalMarker: (id: string) => void;
  addRecentSearch: (q: string) => void;
  clearRecentSearches: () => void;
  createCollection: (name: string, description?: string) => void;
  deleteCollection: (id: string) => void;
  toggleItemInCollection: (collectionId: string, item: { type: 'province' | 'landmark'; id: string }) => void;
  importBackupData: (backup: AtlasBackup, strategy: 'merge' | 'replace') => void;
  clearAllPersonalData: () => void;
}

const initialPrefs: PersistedPrefs =
  typeof window !== 'undefined' ? loadPrefsSafe() : DEFAULT_PREFS;

function persistFromState(s: AtlasState) {
  savePrefsSafe({
    language: s.language,
    mapLabelMode: s.mapLabelMode,
    theme: s.theme,
    mapStyle: s.mapStyle,
    is3D: s.is3D,
    terrainExaggeration: s.terrainExaggeration,
    favoriteProvinces: s.favoriteProvinces,
    favoriteLandmarks: s.favoriteLandmarks,
    recentSearches: s.recentSearches,
    recentlyViewed: s.recentlyViewed,
    collections: s.collections,
    savedPlans: s.savedPlans,
    savedTourIds: s.savedTourIds,
    quizHistory: s.quizHistory,
    visitedPlaces: s.visitedPlaces,
    journalEntries: s.journalEntries,
    personalMarkers: s.personalMarkers,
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
  mapLabelMode: initialPrefs.mapLabelMode,
  theme: initialPrefs.theme,
  resolvedTheme: initialPrefs.theme === 'dark' ? 'dark' : 'light',

  mapStyle: initialPrefs.mapStyle,
  mapDisplayMode: 'all',
  is3D: initialPrefs.is3D,
  terrainExaggeration: initialPrefs.terrainExaggeration,
  choroplethMetric: initialPrefs.mapStyle === 'population' ? 'population' : 'none',
  choroplethOpacity: 0.65,
  layers: {
    countryBoundary: true,
    provinceBoundaries: true,
    districtBoundaries: false,
    provinceLabels: true,
    districtLabels: true,
    physicalLabels: true,
    landmarkLabels: true,
    landmarks: true,
    landmarkClusters: true,
    waterways: true,
    ancientCapitals: false,
    hillshade: true,
    extrusion3dStats: false,
  },
  hoveredProvinceId: null,
  cursorCoords: null,
  mapCenterCoords: [104.99, 12.56],
  cameraRequest: null,
  mapError: null,
  elevationHoverCoord: null,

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

  activePlanLandmarkIds: [],
  savedPlans: initialPrefs.savedPlans,

  activeTourId: null,
  tourStopIndex: 0,
  tourPlaying: false,
  tourSpeedMs: 5500,
  savedTourIds: initialPrefs.savedTourIds,

  quizMapPickActive: false,
  quizPickedProvinceId: null,
  quizHistory: initialPrefs.quizHistory,

  favoriteProvinces: initialPrefs.favoriteProvinces,
  favoriteLandmarks: initialPrefs.favoriteLandmarks,
  recentSearches: initialPrefs.recentSearches,
  recentlyViewed: initialPrefs.recentlyViewed,
  collections: initialPrefs.collections,
  visitedPlaces: initialPrefs.visitedPlaces,
  journalEntries: initialPrefs.journalEntries,
  personalMarkers: initialPrefs.personalMarkers,

  setLanguage: (language) => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
    void i18n.changeLanguage(language);
    set({ language, mapLabelMode: language });
    persistFromState(get());
  },
  setMapLabelMode: (mapLabelMode) => {
    set({ mapLabelMode });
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
        ancientCapitals: mapStyle === 'heritage' ? true : s.layers.ancientCapitals,
      },
      is3D: mapStyle === 'terrain' ? true : s.is3D,
    }));
    persistFromState(get());
  },
  setMapDisplayMode: (mapDisplayMode) => {
    set((s) => ({
      mapDisplayMode,
      layers: {
        ...s.layers,
        ancientCapitals: mapDisplayMode === 'historical' ? true : s.layers.ancientCapitals,
      },
    }));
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
  setChoroplethOpacity: (choroplethOpacity) => set({ choroplethOpacity }),
  toggleLayer: (key) => set((s) => ({ layers: { ...s.layers, [key]: !s.layers[key] } })),
  setHoveredProvinceId: (hoveredProvinceId) => set({ hoveredProvinceId }),
  setCursorCoords: (cursorCoords) => set({ cursorCoords }),
  setMapCenterCoords: (mapCenterCoords) => set({ mapCenterCoords }),
  requestCamera: (req) => set({ cameraRequest: { ...req, timestamp: Date.now() } }),
  setMapError: (mapError) => set({ mapError }),
  setElevationHoverCoord: (elevationHoverCoord) => set({ elevationHoverCoord }),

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

  setSidebarTab: (activeSidebarTab) =>
    set({
      activeSidebarTab,
      sidebarOpen: true,
      quizMapPickActive: activeSidebarTab === 'quiz' ? get().quizMapPickActive : false,
    }),
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),

  setFilter: (key, value) => set((s) => ({ filters: { ...s.filters, [key]: value } })),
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
    set({
      measureMode,
      measurePoints: measureMode === 'off' ? [] : get().measurePoints,
      elevationHoverCoord: measureMode === 'off' ? null : get().elevationHoverCoord,
    }),
  addMeasurePoint: (pt) => set((s) => ({ measurePoints: [...s.measurePoints, pt] })),
  clearMeasure: () => set({ measurePoints: [], elevationHoverCoord: null }),

  addLandmarkToPlan: (landmarkId) =>
    set((s) => ({
      activePlanLandmarkIds: s.activePlanLandmarkIds.includes(landmarkId)
        ? s.activePlanLandmarkIds
        : [...s.activePlanLandmarkIds, landmarkId],
    })),
  removeLandmarkFromPlan: (landmarkId) =>
    set((s) => ({
      activePlanLandmarkIds: s.activePlanLandmarkIds.filter((id) => id !== landmarkId),
    })),
  movePlanLandmark: (index, direction) =>
    set((s) => {
      const next = [...s.activePlanLandmarkIds];
      const target = index + direction;
      if (target < 0 || target >= next.length) return s;
      [next[index], next[target]] = [next[target], next[index]];
      return { activePlanLandmarkIds: next };
    }),
  clearActivePlan: () => set({ activePlanLandmarkIds: [] }),
  saveCurrentPlan: (name) => {
    const trimmed = name.trim();
    const ids = get().activePlanLandmarkIds;
    if (!trimmed || ids.length < 2) return;
    const plan: ExplorationPlan = {
      id: `plan-${Date.now().toString(36)}`,
      name: trimmed,
      landmarkIds: [...ids],
      createdAt: new Date().toISOString(),
    };
    set((s) => ({ savedPlans: [plan, ...s.savedPlans] }));
    const next = get();
    persistFromState(next);
    void syncPlansToIndexedDB(next.savedPlans);
  },
  renameSavedPlan: (id, name) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    set((s) => ({
      savedPlans: s.savedPlans.map((p) => (p.id === id ? { ...p, name: trimmed } : p)),
    }));
    const next = get();
    persistFromState(next);
    void syncPlansToIndexedDB(next.savedPlans);
  },
  deleteSavedPlan: (id) => {
    set((s) => ({ savedPlans: s.savedPlans.filter((p) => p.id !== id) }));
    const next = get();
    persistFromState(next);
    void syncPlansToIndexedDB(next.savedPlans);
  },
  loadSavedPlan: (id) => {
    const plan = get().savedPlans.find((p) => p.id === id);
    if (plan) set({ activePlanLandmarkIds: [...plan.landmarkIds] });
  },

  startTour: (tourId) => set({ activeTourId: tourId, tourStopIndex: 0, tourPlaying: true }),
  stopTour: () => set({ activeTourId: null, tourStopIndex: 0, tourPlaying: false }),
  setTourStopIndex: (tourStopIndex) => set({ tourStopIndex }),
  setTourPlaying: (tourPlaying) => set({ tourPlaying }),
  setTourSpeedMs: (tourSpeedMs) => set({ tourSpeedMs }),
  toggleSavedTour: (tourId) => {
    set((s) => ({
      savedTourIds: s.savedTourIds.includes(tourId)
        ? s.savedTourIds.filter((x) => x !== tourId)
        : [tourId, ...s.savedTourIds],
    }));
    persistFromState(get());
  },

  setQuizMapPickActive: (quizMapPickActive) => set({ quizMapPickActive }),
  setQuizPickedProvinceId: (quizPickedProvinceId) => set({ quizPickedProvinceId }),
  recordQuizAttempt: (attempt) => {
    const rec: QuizAttempt = {
      ...attempt,
      id: `quiz-${Date.now().toString(36)}`,
      completedAt: new Date().toISOString(),
    };
    set((s) => ({ quizHistory: [rec, ...s.quizHistory].slice(0, 20) }));
    persistFromState(get());
  },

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

  toggleVisitedPlace: (type, id, visitedAt, note) => {
    set((s) => {
      const exists = s.visitedPlaces.some((v) => v.type === type && v.id === id);
      return {
        visitedPlaces: exists
          ? s.visitedPlaces.filter((v) => !(v.type === type && v.id === id))
          : [
              {
                type,
                id,
                visitedAt: visitedAt ?? new Date().toISOString().slice(0, 10),
                note: note?.trim() || undefined,
              },
              ...s.visitedPlaces,
            ],
      };
    });
    persistFromState(get());
  },

  addJournalEntry: (entry) => {
    const rec: JournalEntry = {
      ...entry,
      id: `jrn-${Date.now().toString(36)}`,
      updatedAt: new Date().toISOString(),
    };
    set((s) => ({ journalEntries: [rec, ...s.journalEntries] }));
    persistFromState(get());
  },

  updateJournalEntry: (id, patch) => {
    set((s) => ({
      journalEntries: s.journalEntries.map((j) =>
        j.id === id ? { ...j, ...patch, updatedAt: new Date().toISOString() } : j,
      ),
    }));
    persistFromState(get());
  },

  deleteJournalEntry: (id) => {
    set((s) => ({ journalEntries: s.journalEntries.filter((j) => j.id !== id) }));
    persistFromState(get());
  },

  addPersonalMarker: (marker) => {
    const rec: PersonalMarker = {
      ...marker,
      id: `pm-${Date.now().toString(36)}`,
      createdAt: new Date().toISOString(),
    };
    set((s) => ({ personalMarkers: [rec, ...s.personalMarkers] }));
    persistFromState(get());
  },

  deletePersonalMarker: (id) => {
    set((s) => ({ personalMarkers: s.personalMarkers.filter((m) => m.id !== id) }));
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

  importBackupData: (backup, strategy) => {
    set((s) => {
      if (strategy === 'replace') {
        return {
          favoriteProvinces: [...new Set(backup.favoriteProvinces)],
          favoriteLandmarks: [...new Set(backup.favoriteLandmarks)],
          collections: backup.collections,
          savedPlans: backup.savedPlans,
          visitedPlaces: backup.visitedPlaces ?? [],
          journalEntries: backup.journalEntries ?? [],
          personalMarkers: backup.personalMarkers ?? [],
        };
      }
      // Merge while deduplicating by id
      const colMap = new Map(s.collections.map((c) => [c.id, c]));
      for (const c of backup.collections) colMap.set(c.id, c);
      const planMap = new Map(s.savedPlans.map((p) => [p.id, p]));
      for (const p of backup.savedPlans) planMap.set(p.id, p);
      const visitedMap = new Map(s.visitedPlaces.map((v) => [`${v.type}:${v.id}`, v]));
      for (const v of backup.visitedPlaces ?? []) visitedMap.set(`${v.type}:${v.id}`, v);
      const journalMap = new Map(s.journalEntries.map((j) => [j.id, j]));
      for (const j of backup.journalEntries ?? []) journalMap.set(j.id, j);
      const markerMap = new Map(s.personalMarkers.map((m) => [m.id, m]));
      for (const m of backup.personalMarkers ?? []) markerMap.set(m.id, m);
      return {
        favoriteProvinces: [...new Set([...s.favoriteProvinces, ...backup.favoriteProvinces])],
        favoriteLandmarks: [...new Set([...s.favoriteLandmarks, ...backup.favoriteLandmarks])],
        collections: Array.from(colMap.values()),
        savedPlans: Array.from(planMap.values()),
        visitedPlaces: Array.from(visitedMap.values()),
        journalEntries: Array.from(journalMap.values()),
        personalMarkers: Array.from(markerMap.values()),
      };
    });
    const next = get();
    persistFromState(next);
    void syncCollectionsToIndexedDB(next.collections);
    void syncPlansToIndexedDB(next.savedPlans);
  },

  clearAllPersonalData: () => {
    clearLocalAtlasData();
    set({
      favoriteProvinces: [],
      favoriteLandmarks: [],
      recentSearches: [],
      recentlyViewed: [],
      collections: [],
      savedPlans: [],
      savedTourIds: [],
      quizHistory: [],
      visitedPlaces: [],
      journalEntries: [],
      personalMarkers: [],
    });
  },
}));
