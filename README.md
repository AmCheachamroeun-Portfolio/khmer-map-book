# Khmer Map Book — សៀវភៅផែនទីខ្មែរ

**Every Place. Every Story.**

Khmer Map Book is a production-quality, frontend-first interactive 3D digital atlas and cultural explorer of the Kingdom of Cambodia. It combines verified administrative boundaries (national, 25 provincial-level divisions, and 197 districts), real digital elevation 3D terrain, authentic Wikimedia Commons photography, a Three.js interactive 3D heritage viewer, bilingual English and Khmer interfaces, statistical comparisons, historical timelines, and an editorial Map Book reading edition.

---

## Key Capabilities

- **Map-First Interactive Atlas (MapLibre GL JS):** Immediate interactive exploration of Cambodia across all 24 provinces and Phnom Penh, 197 ADM2 districts, and 65 verified landmarks (including 26 detailed temple & archaeological profiles).
- **Real 3D Geographic Terrain:** Genuine digital elevation terrain powered by MapLibre GL JS and AWS Open Data Mapzen Terrarium RGB elevation tiles with adjustable relief exaggeration, hillshade, and one-click 3D fly-to exploration of the Cardamom, Dangrek, Elephant Mountains, Mondulkiri Highlands, Ratanakiri Volcanic Plateau, Tonle Sap, Mekong Corridor, and Gulf Coast.
- **8 Licensed Map Styles & Analytical Layers:** Standard Atlas, Editorial Light, Nocturne Dark, 3D Relief Terrain, Satellite Imagery, Administrative Boundaries, Population Choropleth, and Cultural Heritage — plus optional 3D population extrusions and automatic offline local-vector fallback.
- **Interactive 3D Heritage Viewer (Three.js / React Three Fiber):** Genuine lazy-loaded `.glb` viewer featuring a CC0 museum 3D surface scan of a 12th–13th century Cambodian bronze Garuda finial (Minneapolis Institute of Art via Wikimedia Commons), complete with orbit/pan/zoom controls, predefined viewpoints, interactive architectural annotations, auto-rotate, fullscreen, and GPU cleanup.
- **Authentic Photography Pipeline:** 137 unique, license-verified Wikimedia Commons photographs (25/25 provinces and 55/65 landmarks) optimized with Sharp into responsive WebP full and thumbnail variants, accompanied by photographer credits, licenses, fullscreen keyboard/touch lightbox, and a machine-readable manifest (`public/images/manifest.json`).
- **Editorial Map Book Reader:** Calm, chapter-style digital publication view (`/book/province/:id` and `/book/landmark/:id`) pairing full-width cover photography, geographic ledgers, history, architecture, and verified source bibliographies.
- **Discovery & GIS Tools:** Instant Fuse.js bilingual English & Khmer search, Turf.js straight-line distance & polygon area measurement, nearby landmark discovery, 7-era interactive historical timeline, side-by-side province comparison with Recharts, and local-first favorites & custom collections (Local Storage + Dexie IndexedDB).
- **Bilingual & Theme-Coherent:** Complete English and Khmer (`Noto Sans Khmer`) localization and purposefully designed Light (Warm Ivory & Forest Green) and Dark (Forest-Charcoal & Sandstone) themes.

---

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Core UI | React 19, TypeScript (strict), Vite 6, React Router 7, Tailwind CSS 4, Lucide React |
| State & Persistence | Zustand, Dexie.js (IndexedDB), Zod runtime schema validation |
| Mapping & GIS | MapLibre GL JS 5, Turf.js (`@turf/distance`, `@turf/length`, `@turf/area`), geoBoundaries GeoJSON, AWS Terrarium DEM |
| Interactive 3D | Three.js, React Three Fiber, Drei, glTF 2.0 binary (`.glb`) |
| Search, Charts & i18n | Fuse.js, Recharts, i18next, react-i18next |
| Media Pipeline | Sharp (WebP responsive optimization & brand PNG generation) |
| Testing & Quality | Vitest, React Testing Library, Playwright, axe-core, ESLint, Prettier |

---

## Quick Start

```bash
# 1. Install dependencies
pnpm install

# 2. Start local development server
pnpm dev

# 3. Validate all schemas, GeoJSON files, photographs, and 3D models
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
│   ├── images/           # 137 Sharp-optimized WebP photos (full + thumb) + manifest
│   ├── models/           # Licensed CC0 .glb heritage model + manifest
│   ├── robots.txt
│   ├── sitemap.xml
│   └── sources-manifest.json
├── src/
│   ├── app/              # Router, theme & locale synchronization
│   ├── components/       # BrandLogo, PhotoGallery lightbox, ErrorBoundary
│   ├── data/             # Verified 25 provinces, 65 landmarks, 7 periods, sources, generated indices
│   ├── features/         # Feature modules (map, provinces, landmarks, model-viewer, map-book, search, comparison, history, tools, collections)
│   ├── layouts/          # Responsive desktop sidebar + mobile draggable bottom sheet
│   ├── locales/          # Complete English (en) and Khmer (km) translations
│   ├── schemas/          # Strict Zod runtime schemas
│   ├── services/         # Fuse.js search & resilient localStorage/Dexie persistence
│   ├── stores/           # Zustand atlas state store
│   ├── styles/           # Editorial Warm Ivory & Forest-Charcoal design tokens
│   └── utils/            # Turf.js GIS helpers, formatters, class utilities
├── scripts/              # Data collection, GeoJSON normalization, photo optimization, 3D conversion, brand generation, validation
├── tests/                # Vitest unit/integration tests + Playwright E2E & axe-core tests
└── docs/                 # Comprehensive architecture, branding, licensing, data provenance, and verification docs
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
