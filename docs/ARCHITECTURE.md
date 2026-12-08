# Architecture — Khmer Map Book

## Architectural Principles

Khmer Map Book is built as a **frontend-first, local-data-driven Single Page Application (SPA)** deployable on static hosting (Vercel) without authentication, backend servers, or managed databases.

1. **Single Persistent Map Instance:** `CambodiaMap` mounts MapLibre GL JS once and synchronizes styles, GeoJSON layers, filters, choropleth paint expressions, 3D terrain, and camera flights imperatively via React effects without ever destroying or recreating the WebGL map instance on normal UI interactions.
2. **Modular Feature-Based Structure:** Each domain (`map`, `provinces`, `landmarks`, `model-viewer`, `map-book`, `search`, `comparison`, `history`, `tools`, `collections`) encapsulates its own UI and logic while reading shared normalized datasets from `src/data/` and state from `src/stores/useAtlasStore.ts`.
3. **Strict Schema Integrity:** Every domain entity—province, district, landmark, temple metadata, nature metadata, historical period, photograph, 3D model, and user collection—is defined and validated via Zod in `src/schemas/atlas.schema.ts`.
4. **Progressive Lazy Loading:**
   - Route-level and tab-level code splitting (`React.lazy`) isolates `HeritageModelViewer` (Three.js + R3F + Drei), `ProvinceComparisonPanel` (Recharts), and `MapBookReader` out of initial startup.
   - ADM2 district polygons (`624 KB`) are fetched on demand only when the user enables the District layer or inspects a district.
   - All 137 photographs are served as responsive WebP thumbnails in lists/cards and full-resolution WebP only inside the Map Book reader or fullscreen lightbox.
5. **Local-First Persistence with Corruption Recovery:** User preferences, favorites, recent searches, recently viewed places, and custom collections persist in `localStorage` (validated via Zod on read, automatically resetting corrupted payloads) with custom collections mirrored into IndexedDB via Dexie.js.

## Routing & Exploration Hierarchy

| Level | Route | Experience |
| --- | --- | --- |
| Level 1 — National | `/` | Cambodia national overview, 25 administrative divisions list, 65-landmark filterable explorer |
| Level 2 — Province | `/province/:id` | Full province profile, demographics, geography, history, economy, landmarks, photography |
| Level 3 — District | `/province/:id?district=:districtId` | ADM2 district boundary highlighting, administrative type, centroid coordinates |
| Level 4 — Landmark | `/landmark/:id` | Independent landmark/temple profile, category-specific metadata, photo gallery, optional 3D scan viewer |
| Map Book Reader | `/book/province/:id`, `/book/landmark/:id` | Calm editorial chapter view with full-bleed cover imagery and bibliography |
| Analytical Tools | `/compare`, `/timeline`, `/layers`, `/tools`, `/collections` | Deep-linkable discovery panels synchronized with the live map |

## Why Native MapLibre Layers Over deck.gl

MapLibre GL JS v5 natively renders clustered landmark GeoJSON layers, data-driven choropleths, ADM0/ADM1/ADM2 vector boundaries, hillshading, real 3D DEM terrain, and 3D `fill-extrusion` population columns within a single WebGL context. Using MapLibre's native rendering pipeline avoids dual-WebGL context memory overhead on laptops and mobile devices while keeping the production bundle smaller and smoother.
