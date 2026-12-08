# Map Providers, Licensing & Fallback Architecture

Khmer Map Book uses zero-API-key, openly documented map and elevation providers by default, with clear attribution rendered continuously inside MapLibre's attribution control and automatic fallback if external hosts are unavailable.

## Active Map Tile & Elevation Providers

| Provider | Used In Styles | Cost / Key | Attribution Required | Production Notes |
| --- | --- | --- | --- | --- |
| **OpenFreeMap** (`tiles.openfreemap.org`) | Standard Atlas (Liberty), Editorial Light (Positron), 3D Relief Terrain (Bright), Administrative, Population | Free, no API key | © OpenStreetMap contributors, Tiles by OpenFreeMap | High-performance public OpenMapTiles vector server; consider self-hosting or MapTiler for very high enterprise traffic |
| **CARTO Basemaps** (`basemaps.cartocdn.com`) | Nocturne Dark, Cultural Heritage (Voyager), Analytical Dark | Free for non-commercial / low-volume attribution use | © OpenStreetMap contributors, © CARTO | Subject to CARTO Basemap Terms of Service; switch to self-hosted/commercial tier for commercial high-volume traffic |
| **Esri World Imagery** (`server.arcgisonline.com`) | Satellite Imagery | Free for non-commercial / attribution use under Esri Terms | Imagery © Esri, Maxar, Earthstar Geographics, USDA FSA, USGS | Attribution strictly displayed; commercial enterprise deployments should obtain an ArcGIS Location Platform key |
| **AWS Open Data Mapzen Terrarium** (`s3.amazonaws.com/elevation-tiles-prod/terrarium`) | Real 3D Terrain & Elevation Hillshade | Free public AWS Open Data | Elevation data courtesy of AWS Open Data / Mapzen Terrarium | Encoded in RGB `terrarium` format (`tileSize: 256`, `maxzoom: 15`) |

## Offline / Provider-Outage Resilience

If external vector/raster tiles fail to load (offline mode, DNS block, or provider outage):
1. `CambodiaMap` detects the style load failure and automatically switches to `createOfflineFallbackStyle()`.
2. A non-intrusive status banner informs the user that external basemap tiles are unreachable.
3. Local verified Cambodia ADM0, ADM1 (25 provinces), ADM2 (197 districts), and all 65 clustered landmarks remain 100% interactive.
4. On devices without WebGL, an accessible fallback panel directs users to the full list-based province, district, landmark, and Map Book exploration experience.
