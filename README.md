# Khmer Map Book — សៀវភៅផែនទីខ្មែរ

**Every Place. Every Story.**

Khmer Map Book is a production-quality, frontend-first interactive 3D digital atlas, cultural storytelling platform, and digital heritage museum of the Kingdom of Cambodia. It combines verified administrative boundaries (national, 25 provincial-level divisions, and 197 districts), real digital elevation 3D terrain & elevation profiling, authentic Wikimedia Commons & museum photography, Three.js interactive 3D & 360° heritage viewers, scroll-driven Story Maps, Guided Geographic Tours, bilingual English and Khmer interfaces, educational quizzes, and an offline-capable Map Book reading edition.

---

## Key Capabilities

- **Map-First Interactive Atlas (MapLibre GL JS):** Immediate exploration of Cambodia across all 24 provinces and Phnom Penh, 197 ADM2 districts, and **95 verified landmarks** (including **37 detailed temple & archaeological profiles**) with mobile-aware camera framing and shareable URL map view state (`?style=&lat=&lng=&z=&pitch=&bearing=&3d=`).
- **Real 3D Geographic Terrain & Elevation Profile Explorer:** Genuine digital elevation terrain powered by MapLibre GL JS and AWS Open Data Mapzen Terrarium RGB tiles — with adjustable relief exaggeration, hillshade, 3D highland fly-to presets, and client-side RGB tile decoding to chart real terrain elevation profiles (min/max/ascent/descent) synchronized with a live map hover marker.
- **8 OpenFreeMap & Esri Map Styles:** Standard Atlas, Editorial Light, Nocturne Dark, 3D Relief Terrain, Satellite Imagery, Administrative Boundaries, Population Choropleth, and Cultural Heritage — completely API-key-free (zero CARTO watermarks) with automatic offline local-vector fallback.
- **Interactive Story Maps & Guided Geographic Tours:** 5 bilingual scroll-synchronized Story Maps (22 chapters) that choreograph the live 3D map as you read, plus 4 Guided Geographic Tours (18 stops) with auto-advance playback, speed controls, and reduced-motion support.
- **Temple Architecture Explorer & Historical "Then & Now" Comparisons:** Normalized photographic hotspot diagrams for Angkor Wat, Bayon, Banteay Srei, and Sambor Prei Kuk linked to the Cultural Glossary, paired with interactive 1866–1900 archival vs. contemporary comparison sliders (Angkor Wat, Terrace of the Elephants, Royal Palace Throne Hall).
- **Digital Heritage Museum & Interactive 3D / 360° Viewers:** Dedicated exhibition gallery (`/museum`) featuring 9 authentic open-licensed Cambodian artifacts (Cleveland Museum of Art, Walters Art Museum, Brooklyn Museum, Minneapolis Institute of Art, National Museum of Cambodia), including a lazy-loaded Three.js CC0 3D bronze Garuda scan and a verified CC0 6-face 360° cubemap panorama of Phnom Penh's Central Market (Phsar Thmei).
- **Authentic Photography Pipeline:** **173 unique, license-verified Wikimedia Commons photographs** (25/25 provinces and landmarks) plus **8 museum exhibition plates**, **4 archival historical photographs**, and **6 cubemap panorama faces**, all optimized with Sharp into responsive WebP variants with full attribution.
- **Editorial Map Book Reader & Offline Reading Cache:** Calm chapter-style reading edition (`/book/province/:id` and `/book/landmark/:id`) with scroll progress bar, bilingual Web Speech Synthesis audio narration, glossary links, and explicit Cache API offline reading storage.
- **GIS Route Planner, Quiz, Portable Backups & Local-First Storage:** Multi-stop straight-line Exploration Route Planner with numbered map overlays, 12-question interactive Cambodia Knowledge Quiz (including click-a-province map challenges), versioned JSON v1 backup export/import (Merge or Replace), Fuse.js bilingual search with thumbnails, Recharts provincial comparisons, and Local Storage + Dexie IndexedDB persistence.

---

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Core UI | React 19, TypeScript (strict), Vite 6, React Router 7, Tailwind CSS 4, Lucide React |
| State & Persistence | Zustand, Dexie.js (IndexedDB), Zod runtime schema validation, Browser Cache API & Service Worker |
| Mapping & GIS | MapLibre GL JS 5, OpenFreeMap vector tiles, Turf.js, geoBoundaries GeoJSON, AWS Terrarium RGB DEM |
| Interactive 3D & 360° | Three.js, React Three Fiber, Drei, glTF 2.0 binary (`.glb`), 6-face CubeTexture panoramas |
| Search, Charts & i18n | Fuse.js, Recharts, i18next, react-i18next, Web Speech Synthesis API |
| Media Pipeline | Sharp (WebP responsive optimization & brand PNG generation) |
| Testing & Quality | Vitest, React Testing Library, Playwright, axe-core WCAG 2.1 AA, ESLint, Prettier |

---

## Quick Start

```bash
# 1. Install dependencies
pnpm install

# 2. Start local development server
pnpm dev

# 3. Validate all schemas, GeoJSON files, photographs, stories, museum & 3D assets
pnpm validate:data

# 4. Run unit and component tests
pnpm test

# 5. Typecheck, lint, and build for production
pnpm typecheck
pnpm lint
pnpm build

# 6. Run Playwright E2E and axe-core accessibility tests
pnpm test:e2e
```

No backend server, database, authentication, or paid API keys are required. See `.env.example` for optional overrides.

---

## Project Structure

```text
khmer-map-book/
├── public/
│   ├── brand/            # GeoJSON-derived SVG/PNG logos, favicons, OG card
│   ├── geo/              # Verified geoBoundaries ADM0, ADM1 (25), ADM2 (197) + manifest
│   ├── images/           # 173 WebP photos + museum/ (8) + historical/ (4) + panoramas/ (6 faces)
│   ├── models/           # Licensed CC0 .glb heritage model + manifest
│   ├── manifest.webmanifest
│   ├── sw.js             # Conservative PWA & offline reading cache Service Worker
│   ├── robots.txt
│   ├── sitemap.xml       # 266 generated routes
│   └── sources-manifest.json
├── src/
│   ├── app/              # Router, lazy pages, theme & locale synchronization
│   ├── components/       # BrandLogo, PhotoGallery lightbox, AudioNarrationBar, ErrorBoundary
│   ├── data/             # 25 provinces, 95 landmarks, 5 stories, 4 tours, 9 museum artifacts, 14 glossary terms, 12 quiz items
│   ├── features/         # map, provinces, landmarks, stories, tours, discover, temples, museum, panorama, quiz, glossary, model-viewer, map-book, search, comparison, history, tools, collections
│   ├── hooks/            # Web Speech Synthesis narration hook
│   ├── layouts/          # Responsive editorial desktop rail + sidebar + mobile draggable sheet
│   ├── locales/          # Complete English (en) and Khmer (km) translations
│   ├── schemas/          # Strict Zod runtime schemas (atlas & experiences)
│   ├── services/         # Fuse.js search, Terrarium elevation decoder, offline Cache API, resilient storage & backup v1
│   ├── stores/           # Zustand atlas state store
│   ├── styles/           # Editorial Warm Ivory & Forest-Charcoal design tokens
│   └── utils/            # Turf.js GIS helpers, formatters, class utilities
├── scripts/              # Data collection, GeoJSON normalization, Sharp photo optimization, 3D conversion, sitemap & Zod validation
├── tests/                # Vitest unit/integration tests + Playwright E2E & axe-core WCAG tests
└── docs/                 # Architecture, branding, licensing, data provenance, map providers, performance & verification docs
```

---

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Brand Identity](docs/BRAND_IDENTITY.md)
- [Design System](docs/DESIGN_SYSTEM.md)
- [Data Sources](docs/DATA_SOURCES.md)
- [Asset Licenses](docs/ASSET_LICENSES.md)
- [Map Providers](docs/MAP_PROVIDERS.md)
- [Content Guidelines](docs/CONTENT_GUIDELINES.md)
- [Implementation Plan](docs/IMPLEMENTATION_PLAN.md)
- [Performance](docs/PERFORMANCE.md)
- [Verification Report](docs/VERIFICATION_REPORT.md)
- [Manual Tasks](docs/MANUAL_TASKS.md)
