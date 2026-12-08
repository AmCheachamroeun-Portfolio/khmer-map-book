# Map Providers, Licensing & Fallback Architecture

Khmer Map Book uses zero-API-key, openly documented map and elevation providers by default, with clear attribution rendered continuously inside MapLibre's attribution control and automatic fallback if external hosts are unavailable.

## Active Map Tile & Elevation Providers

| Provider | Used In Styles | Cost / Key | Attribution Required | Production Notes |
| --- | --- | --- | --- | --- |
| **OpenFreeMap** (`tiles.openfreemap.org`) | Standard Atlas (`liberty`), Editorial Light (`positron`), Nocturne Dark (`dark`), 3D Relief Terrain (`bright`), Administrative (`positron`), Population (`positron` / `dark`), Cultural Heritage (`fiord` / `liberty`) | Free, no API key | © OpenStreetMap contributors, OpenMapTiles, Tiles by OpenFreeMap | All CARTO basemaps were removed after CARTO began serving `API KEY REQUIRED` watermarks on dark styles. All 5 OpenFreeMap styles were verified HTTP 200 without credentials. |
| **Esri World Imagery** (`server.arcgisonline.com`) | Satellite Imagery | Free for non-commercial / attribution use under Esri Terms | Imagery © Esri, Maxar, Earthstar Geographics, USDA FSA, USGS | Attribution strictly displayed; commercial enterprise deployments should obtain an ArcGIS Location Platform key. |
| **AWS Open Data Mapzen Terrarium** (`s3.amazonaws.com/elevation-tiles-prod/terrarium`) | Real 3D Terrain, Elevation Hillshade, and Client-Side Elevation Profile Explorer | Free public AWS Open Data | Elevation data courtesy of AWS Open Data / Mapzen Terrarium | Encoded in RGB `terrarium` format (`(R*256 + G + B/256) - 32768`, `tileSize: 256`, `maxzoom: 15`). |

## Offline / Provider-Outage Resilience

If external vector/raster tiles fail to load (offline mode, DNS block, or provider outage):
1. `CambodiaMap` detects the style load failure and automatically switches to `createOfflineFallbackStyle()`.
2. A non-intrusive status banner informs the user that external basemap tiles are unreachable.
3. Local verified Cambodia ADM0, ADM1 (25 provinces), ADM2 (197 districts), and all **95 clustered landmarks** remain 100% interactive.
4. Saved Map Book chapters, Story Maps, and cached local WebP photography remain readable offline via the Cache API (`public/sw.js`). External third-party map tiles are **never** bulk-downloaded in violation of provider terms.
5. On devices without WebGL, an accessible fallback panel directs users to the full list-based province, district, landmark, museum, glossary, and Map Book exploration experience.
