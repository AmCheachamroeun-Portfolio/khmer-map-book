import turfArea from '@turf/area';
import turfDistance from '@turf/distance';
import turfLength from '@turf/length';
import { lineString, point, polygon } from '@turf/helpers';
import { LANDMARKS } from '@/data/landmarks';
import type { Landmark } from '@/schemas/atlas.schema';

/**
 * Compute straight-line geodesic distance in kilometers between two [lng, lat] points.
 */
export function straightLineDistanceKm(a: [number, number], b: [number, number]): number {
  return turfDistance(point(a), point(b), { units: 'kilometers' });
}

/**
 * Compute cumulative geodesic polyline length in kilometers.
 */
export function measurePathDistanceKm(points: [number, number][]): number {
  if (points.length < 2) return 0;
  return turfLength(lineString(points), { units: 'kilometers' });
}

/**
 * Compute geodesic polygon area in square kilometers from >= 3 [lng, lat] points.
 */
export function measurePolygonAreaKm2(points: [number, number][]): number {
  if (points.length < 3) return 0;
  const closed = [...points, points[0]];
  const sqMeters = turfArea(polygon([closed]));
  return sqMeters / 1_000_000;
}

/**
 * Find nearest verified landmarks by straight-line geodesic distance.
 */
export function findNearbyLandmarks(
  origin: [number, number],
  excludeId?: string,
  limit = 5,
): { landmark: Landmark; distanceKm: number }[] {
  return LANDMARKS.filter((l) => l.id !== excludeId)
    .map((landmark) => ({
      landmark,
      distanceKm: straightLineDistanceKm(origin, landmark.coordinates),
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, limit);
}

/**
 * Detect whether WebGL rendering is available in the current browser context.
 */
export function isWebGLSupported(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const ctx =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    return Boolean(ctx);
  } catch {
    return false;
  }
}
