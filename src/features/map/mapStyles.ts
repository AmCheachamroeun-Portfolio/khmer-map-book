import type { StyleSpecification } from 'maplibre-gl';
import type { MapStyleId } from '@/stores/useAtlasStore';

/**
 * Map style definitions for Khmer Map Book.
 *
 * Uses zero-API-key, openly documented tile sources:
 * - OpenFreeMap vector tiles (https://openfreemap.org — OpenMapTiles / © OpenStreetMap contributors)
 * - CARTO Basemaps raster fallback (© OpenStreetMap contributors, © CARTO)
 * - Esri World Imagery satellite tiles (© Esri, Maxar, Earthstar Geographics)
 * - AWS Open Data Mapzen Terrarium RGB elevation tiles for real 3D terrain & hillshade
 *
 * Also provides a pure local fallback style if external networks are unreachable.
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
        ? createRasterStyle(
            'Nocturne Atlas',
            ['https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png'],
            '© OpenStreetMap contributors, © CARTO',
            '#111917',
          )
        : 'https://tiles.openfreemap.org/styles/liberty';
    case 'light':
      return 'https://tiles.openfreemap.org/styles/positron';
    case 'dark':
      return createRasterStyle(
        'Nocturne Dark',
        ['https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png'],
        '© OpenStreetMap contributors, © CARTO',
        '#0f1715',
      );
    case 'terrain':
      return 'https://tiles.openfreemap.org/styles/bright';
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
        ? createRasterStyle(
            'Analytical Dark',
            ['https://a.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}@2x.png'],
            '© OpenStreetMap contributors, © CARTO',
            '#111917',
          )
        : 'https://tiles.openfreemap.org/styles/positron';
    case 'heritage':
      return resolvedTheme === 'dark'
        ? createRasterStyle(
            'Heritage Nocturne',
            ['https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png'],
            '© OpenStreetMap contributors, © CARTO',
            '#131b19',
          )
        : createRasterStyle(
            'Heritage Parchment',
            ['https://a.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}@2x.png'],
            '© OpenStreetMap contributors, © CARTO',
            '#F4EFE6',
          );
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
  { id: 'population', badgeColor: '#A5824E' },
  { id: 'heritage', badgeColor: '#8C6239' },
];
