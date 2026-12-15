import { beforeEach, describe, expect, it } from 'vitest';
import { searchAtlas } from '@/services/search';
import { DEFAULT_PREFS, loadPrefsSafe } from '@/services/storage';
import { useAtlasStore } from '@/stores/useAtlasStore';
import {
  findNearbyLandmarks,
  measurePathDistanceKm,
  measurePolygonAreaKm2,
  straightLineDistanceKm,
} from '@/utils/geo';

describe('Search, Turf.js Geography, State & Local Persistence', () => {
  beforeEach(() => {
    window.localStorage.clear();
    useAtlasStore.getState().clearAllPersonalData();
    useAtlasStore.getState().resetFilters();
  });

  it('searches accurately in English by province, temple, king, and district', () => {
    expect(searchAtlas('Angkor').ranked[0]?.id).toBe('angkor-wat');
    expect(searchAtlas('អង្គរ​វត្ត').ranked[0]?.id).toBe('angkor-wat');
    const angkor = searchAtlas('Angkor Wat');
    expect(angkor.landmarks[0]?.id).toBe('angkor-wat');

    const king = searchAtlas('Jayavarman VII');
    expect(king.landmarks.some((l) => l.id === 'bayon')).toBe(true);

    const kep = searchAtlas('Kep');
    expect(kep.provinces.some((p) => p.id === 'kep')).toBe(true);
  });

  it('searches accurately in Khmer Unicode script', () => {
    const pp = searchAtlas('ភ្នំពេញ');
    expect(pp.provinces[0]?.id).toBe('phnom-penh');

    const sr = searchAtlas('អង្គរវត្ត');
    expect(sr.landmarks.some((l) => l.id === 'angkor-wat')).toBe(true);
  });

  it('calculates geodesic straight-line distances, areas, and nearby landmarks with Turf.js', () => {
    // Phnom Penh to Siem Reap straight-line distance is ~230 km
    const dist = straightLineDistanceKm([104.92, 11.56], [103.86, 13.41]);
    expect(dist).toBeGreaterThan(215);
    expect(dist).toBeLessThan(255);

    const pathKm = measurePathDistanceKm([
      [104.92, 11.56],
      [103.86, 13.41],
    ]);
    expect(pathKm).toBeCloseTo(dist, 1);

    const areaKm2 = measurePolygonAreaKm2([
      [104.0, 12.0],
      [105.0, 12.0],
      [105.0, 13.0],
      [104.0, 13.0],
    ]);
    expect(areaKm2).toBeGreaterThan(10000);

    const nearAngkor = findNearbyLandmarks([103.86699, 13.41247], 'angkor-wat', 4);
    expect(nearAngkor).toHaveLength(4);
    expect(nearAngkor[0].distanceKm).toBeLessThan(10);
  });

  it('manages favorites, collections, comparison, timeline filters, and recovers from corrupted localStorage', () => {
    const store = useAtlasStore.getState();
    store.toggleFavoriteProvince('siem-reap');
    store.toggleFavoriteLandmark('angkor-wat');
    expect(useAtlasStore.getState().favoriteProvinces).toContain('siem-reap');
    expect(useAtlasStore.getState().favoriteLandmarks).toContain('angkor-wat');

    store.createCollection('Angkor Heritage');
    const col = useAtlasStore.getState().collections[0];
    expect(col?.name).toBe('Angkor Heritage');
    store.toggleItemInCollection(col.id, { type: 'landmark', id: 'angkor-wat' });
    expect(useAtlasStore.getState().collections[0]?.itemIds).toHaveLength(1);

    store.setTimelinePeriod('chenla');
    expect(useAtlasStore.getState().activeTimelinePeriodId).toBe('chenla');
    expect(useAtlasStore.getState().filters.periodId).toBe('chenla');

    // Corrupted browser storage recovery
    window.localStorage.setItem('khmer-map-book:prefs:v1', '{invalid-json');
    expect(loadPrefsSafe()).toEqual(DEFAULT_PREFS);
  });
});
