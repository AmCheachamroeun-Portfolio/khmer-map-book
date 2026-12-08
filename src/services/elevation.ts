import { straightLineDistanceKm } from '@/utils/geo';

export interface ElevationSample {
  distanceKm: number;
  elevationMeters: number;
  coordinates: [number, number];
}

export interface ElevationProfileResult {
  samples: ElevationSample[];
  minMeters: number;
  maxMeters: number;
  ascentMeters: number;
  descentMeters: number;
  totalDistanceKm: number;
  zoomUsed: number;
}

const tileImageCache = new Map<string, ImageData>();

function lngLatToTilePixel(lng: number, lat: number, zoom: number) {
  const n = Math.pow(2, zoom);
  const xFloat = ((lng + 180) / 360) * n;
  const latRad = (lat * Math.PI) / 180;
  const yFloat = ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n;

  const tileX = Math.floor(xFloat);
  const tileY = Math.floor(yFloat);
  const pixelX = Math.min(255, Math.max(0, Math.floor((xFloat - tileX) * 256)));
  const pixelY = Math.min(255, Math.max(0, Math.floor((yFloat - tileY) * 256)));

  return { tileX, tileY, pixelX, pixelY };
}

async function loadTerrariumTile(z: number, x: number, y: number): Promise<ImageData> {
  const key = `${z}/${x}/${y}`;
  const cached = tileImageCache.get(key);
  if (cached) return cached;

  const url = `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`;
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.crossOrigin = 'anonymous';
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Unable to load AWS Terrarium elevation tile'));
    el.src = url;
  });

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('Canvas 2D context unavailable');
  ctx.drawImage(img, 0, 0);
  const imageData = ctx.getImageData(0, 0, 256, 256);
  tileImageCache.set(key, imageData);
  return imageData;
}

function decodeTerrariumPixel(data: ImageData, px: number, py: number): number {
  const idx = (py * 256 + px) * 4;
  const r = data.data[idx];
  const g = data.data[idx + 1];
  const b = data.data[idx + 2];
  // Official Mapzen Terrarium RGB elevation formula
  return Math.round(r * 256 + g + b / 256 - 32768);
}

/**
 * Sample genuine elevation along a user-drawn geographic path using
 * AWS Open Data Mapzen Terrarium RGB DEM tiles (no fabricated values).
 */
export async function computeTerrainElevationProfile(
  points: [number, number][],
  sampleCount = 30,
): Promise<ElevationProfileResult> {
  if (points.length < 2) {
    throw new Error('Place at least 2 points on the map to sample terrain elevation.');
  }

  // Build cumulative distances along path segments
  const segLengths: number[] = [];
  let totalDist = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const d = straightLineDistanceKm(points[i], points[i + 1]);
    segLengths.push(d);
    totalDist += d;
  }

  // Pick appropriate Terrarium zoom (z=10 ~150m/px, z=11 ~75m/px) to limit tile fetches
  const zoom = totalDist > 120 ? 9 : totalDist > 40 ? 10 : 11;

  // Interpolate sample coordinates evenly along path
  const sampleCoords: { distKm: number; coords: [number, number] }[] = [];
  for (let s = 0; s < sampleCount; s++) {
    const targetDist = (totalDist * s) / (sampleCount - 1);
    let acc = 0;
    let chosen: [number, number] = points[points.length - 1];
    for (let i = 0; i < segLengths.length; i++) {
      const len = segLengths[i];
      if (targetDist <= acc + len || i === segLengths.length - 1) {
        const t = len > 0 ? Math.min(1, Math.max(0, (targetDist - acc) / len)) : 0;
        chosen = [
          points[i][0] + (points[i + 1][0] - points[i][0]) * t,
          points[i][1] + (points[i + 1][1] - points[i][1]) * t,
        ];
        break;
      }
      acc += len;
    }
    sampleCoords.push({ distKm: targetDist, coords: chosen });
  }

  // Collect unique tiles required
  const neededTiles = new Map<string, { z: number; x: number; y: number }>();
  for (const sc of sampleCoords) {
    const { tileX, tileY } = lngLatToTilePixel(sc.coords[0], sc.coords[1], zoom);
    neededTiles.set(`${zoom}/${tileX}/${tileY}`, { z: zoom, x: tileX, y: tileY });
  }

  // Fetch all required Terrarium tiles concurrently
  await Promise.all(
    Array.from(neededTiles.values()).map((t) => loadTerrariumTile(t.z, t.x, t.y)),
  );

  // Decode elevation at every sample point
  const samples: ElevationSample[] = sampleCoords.map((sc) => {
    const { tileX, tileY, pixelX, pixelY } = lngLatToTilePixel(sc.coords[0], sc.coords[1], zoom);
    const tileData = tileImageCache.get(`${zoom}/${tileX}/${tileY}`)!;
    const elev = Math.max(0, decodeTerrariumPixel(tileData, pixelX, pixelY));
    return {
      distanceKm: +sc.distKm.toFixed(2),
      elevationMeters: elev,
      coordinates: sc.coords,
    };
  });

  let minMeters = Infinity;
  let maxMeters = -Infinity;
  let ascentMeters = 0;
  let descentMeters = 0;

  for (let i = 0; i < samples.length; i++) {
    const e = samples[i].elevationMeters;
    if (e < minMeters) minMeters = e;
    if (e > maxMeters) maxMeters = e;
    if (i > 0) {
      const delta = e - samples[i - 1].elevationMeters;
      if (delta > 0) ascentMeters += delta;
      else descentMeters += Math.abs(delta);
    }
  }

  return {
    samples,
    minMeters,
    maxMeters,
    ascentMeters: Math.round(ascentMeters),
    descentMeters: Math.round(descentMeters),
    totalDistanceKm: +totalDist.toFixed(2),
    zoomUsed: zoom,
  };
}
