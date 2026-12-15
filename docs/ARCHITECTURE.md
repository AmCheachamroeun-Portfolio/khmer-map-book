# Architecture — Khmer Map Book

## Architectural Principles

Khmer Map Book is built as a **frontend-first, local-data-driven Single Page Application (SPA)** deployable on static hosting (Vercel) without authentication, backend servers, or managed databases.

1. **Single Persistent Map Instance:** `CambodiaMap` mounts MapLibre GL JS once and synchronizes styles, GeoJSON layers, filters, choropleth paint expressions, 3D terrain, route planner overlays, elevation hover markers, quiz province-click mode, and camera flights imperatively via React effects without ever destroying or recreating the WebGL map instance on normal UI interactions.
2. **Modular Feature-Based Structure:** Each domain (`map`, `provinces`, `landmarks`, `stories`, `tours`, `discover`, `temples`, `museum`, `panorama`, `quiz`, `glossary`, `model-viewer`, `map-book`, `search`, `comparison`, `history`, `tools`, `collections`) encapsulates its own UI and logic while reading shared normalized datasets from `src/data/` and state from `src/stores/useAtlasStore.ts`.
3. **Strict Schema Integrity:** Every domain entity—province, district, landmark, temple/nature metadata, historical period, photograph, 3D model, Story Map, Guided Tour, Architecture Guide, Museum Artifact, Historical Comparison, Panorama, Curated Collection, Glossary Term, Quiz Question, Route Plan, and v1 JSON Backup—is defined and validated via Zod (`src/schemas/atlas.schema.ts` & `src/schemas/experiences.schema.ts`).
4. **Progressive Lazy Loading (Verified in Stage H1):**
   - Route-level and panel-level code splitting (`React.lazy`) isolates `AtlasLayout` (`CambodiaMap` + `maplibre-gl`, `285.15 kB` gz) away from standalone pages (`/library`, `/listen`, `/museum`, `/glossary`, `/book/*`), and isolates Three.js (`HeritageModelViewer` / `PanoramaViewer`), Recharts (`ProvinceComparisonPanel` / `ElevationProfileChart`), `Dexie`, the Global Search Fuse corpus (`src/services/search.ts`), non-default Atlas sidebar panels, and non-default Digital Library tabs (`HistoricalGraphExplorer`, `InscriptionsExplorer`, `ResearchSourceExplorer`) out of initial startup.
   - `vite.config.ts` uses function-based `manualChunks` restricted to `vendor-react`, `vendor-i18n`, and `vendor-map` so Rollup never hoists shared helpers into async Three.js or Recharts chunks.
   - ADM2 district polygons (`624 KB`) are fetched on demand only when the user enables the District layer or inspects a district.
5. **Local-First Persistence, Portable Backups & Offline Reading:** User preferences, favorites, collections, saved exploration plans, saved tours, and quiz history persist in `localStorage` (Zod-validated on read with corruption recovery) and mirror collections & route plans into IndexedDB via Dexie.js v2. Explicit Cache API offline reading (`src/services/offline.ts` + `public/sw.js`) caches saved Map Book chapters & verified photography without bulk-downloading third-party map tiles.

## Routing & Exploration Hierarchy

| Level / Module | Route(s) | Experience |
| --- | --- | --- |
| Level 1 — National | `/` | Cambodia overview ledger, 25 administrative divisions, 117-landmark filterable explorer |
| Level 2 — Province | `/province/:id` | Province profile, verified NIS stats, audio narration, offline save, photography, landmarks |
| Level 3 — District | `/province/:id?district=:districtId` | ADM2 profiles for 210 units, highlighting for the 197 historical polygons, and labelled map anchors for documented additions |
| Level 4 — Landmark | `/landmark/:id` | Landmark/temple profile, Architecture Explorer, Then & Now slider, optional 3D / 360° viewer, Route Plan add |
| Story Maps | `/stories`, `/stories/:id` | 9 scroll-synchronized geographic narratives (36 chapters) with live 3D camera choreography |
| Guided Tours | `/tours` | 8 curated multi-stop map flyover tours (37 stops) with speed & reduced-motion controls |
| Discover | `/discover` | 6 curated thematic collections + "Discover a Random Verified Place" |
| Digital Heritage Museum | `/museum`, `/museum/:id` | Full-page exhibition gallery of 9 open-licensed Cambodian artifacts + interactive 3D Garuda |
| Cultural Glossary | `/glossary` | Searchable bilingual encyclopedia of 44 geographic & architectural terms with `#term` anchors |
| Knowledge Quiz | `/quiz` | 60 bilingual questions across multiple-choice, photo-ID, period-match, and click-a-province map challenges |
| Virtual Journeys | `/journeys` | 4 narrated journeys with 17 chapters, saved progress and camera flights |
| Digital Library | `/library`, `/library/:bookId/:chapterId` | 16 bilingual books, 40 chapters, saved reading state and book downloads |
| Map Book Reader | `/book/province/:id`, `/book/landmark/:id` | Editorial chapter publication with scroll progress bar, audio narration, offline save, and bibliography |
| GIS & Analytical Tools | `/compare`, `/timeline`, `/layers`, `/tools`, `/collections` | Recharts comparisons, 7-era timeline, Turf.js measure + Terrarium Elevation Profile, Route Planner, JSON v1 Backup & Offline Manager |

## Digital Library offline files

A user can download a complete book from its shelf card or reader. Both languages are in the same lazy book module. The download saves the matching app shell, the Vite import graph for the Library and selected book, and available verified cover imagery in a dedicated cache limited to 160 resources. On a disconnected direct chapter visit, the service worker serves the saved shell for that book and its fingerprinted modules. Removing a book discards its unshared offline resources while preserving bookmarks, notes and reading progress in the Library’s existing local storage. Map Book and audio downloads retain their separate existing caches.

## Metadata and static build

The production build regenerates the sitemap from route and content datasets. React updates English or Khmer route metadata and structured data as the visitor navigates. Canonical URLs represent the path without reader settings and transient filters. The homepage supplies the default social card in the initial HTML. Static per-route HTML metadata is evaluated in the master plan.
