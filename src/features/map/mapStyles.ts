import type { StyleSpecification } from 'maplibre-gl';
import type { MapStyleId } from '@/stores/useAtlasStore';

/**
 * Verified zero-API-key, zero-watermark map styles for Khmer Map Book:
 * - OpenFreeMap vector styles (HTTP 200 verified: liberty, bright, positron, dark, fiord)
 *   © OpenStreetMap contributors, Tiles by OpenFreeMap (https://openfreemap.org)
 * - Esri World Imagery satellite tiles (© Esri, Maxar, Earthstar Geographics)
 * - AWS Open Data Mapzen Terrarium RGB elevation tiles for real 3D terrain & elevation profiles
 */

export const AWS_TERRARIUM_TILES = [
  'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',
];

function createRasterStyle(
  name: string,
  tiles: string[],
  attribution: string,
  backgroundColor: string,
): StyleSpecification {
  return {
    version: 8,
    name,
    glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
    sources: {
      'base-raster': {
        type: 'raster',
        tiles,
        tileSize: 256,
        attribution,
      },
    },
    layers: [
      {
        id: 'background',
        type: 'background',
        paint: { 'background-color': backgroundColor },
      },
      {
        id: 'base-raster-layer',
        type: 'raster',
        source: 'base-raster',
        minzoom: 0,
        maxzoom: 19,
      },
    ],
  };
}

export function createOfflineFallbackStyle(isDark: boolean): StyleSpecification {
  return {
    version: 8,
    name: 'Khmer Map Book Local Vector Atlas',
    sources: {},
    layers: [
      {
        id: 'background',
        type: 'background',
        paint: {
          'background-color': isDark ? '#101917' : '#EFECE4',
        },
      },
    ],
  };
}

export function getMapStyleSpec(
  styleId: MapStyleId,
  resolvedTheme: 'light' | 'dark',
): string | StyleSpecification {
  switch (styleId) {
    case 'standard':
      return resolvedTheme === 'dark'
        ? 'https://tiles.openfreemap.org/styles/dark'
        : 'https://tiles.openfreemap.org/styles/liberty';
    case 'light':
      return 'https://tiles.openfreemap.org/styles/positron';
    case 'dark':
      return 'https://tiles.openfreemap.org/styles/dark';
    case 'terrain':
      return resolvedTheme === 'dark'
        ? 'https://tiles.openfreemap.org/styles/fiord'
        : 'https://tiles.openfreemap.org/styles/bright';
    case 'satellite':
      return createRasterStyle(
        'Satellite Imagery',
        [
          'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        ],
        'Imagery © Esri, Maxar, Earthstar Geographics, USDA FSA, USGS',
        '#12201b',
      );
    case 'administrative':
    case 'population':
      return resolvedTheme === 'dark'
        ? 'https://tiles.openfreemap.org/styles/dark'
        : 'https://tiles.openfreemap.org/styles/positron';
    case 'heritage':
      return resolvedTheme === 'dark'
        ? 'https://tiles.openfreemap.org/styles/fiord'
        : 'https://tiles.openfreemap.org/styles/liberty';
    default:
      return 'https://tiles.openfreemap.org/styles/liberty';
  }
}

export const MAP_STYLE_OPTIONS: {
  id: MapStyleId;
  badgeColor: string;
}[] = [
  { id: 'standard', badgeColor: '#193C34' },
  { id: 'light', badgeColor: '#EAE4D7' },
  { id: 'dark', badgeColor: '#192321' },
  { id: 'terrain', badgeColor: '#4A6E56' },
  { id: 'satellite', badgeColor: '#2E4A3E' },
  { id: 'administrative', badgeColor: '#608B9D' },
  { id: 'population', badgeColor: '#7F5F2F' },
  { id: 'heritage', badgeColor: '#8C6239' },
];
