# Khmer Map Book — សៀវភៅផែនទីខ្មែរ

**Every Place. Every Story.**

Khmer Map Book is a production-quality, frontend-first interactive 3D digital atlas, geographic encyclopedia, Cambodian historical & cultural archive, digital heritage museum, and bilingual audio guide for the Kingdom of Cambodia.

---

## Key Capabilities

- **Map-First Interactive Atlas with Browser-Shaped Khmer Labels (MapLibre GL JS):**
  - Renders all Khmer, English, and Bilingual (`EN` / `ខ្មែរ` / `EN+ខ្មែរ`) map labels via an on-demand HTML5 Canvas 2D HarfBuzz-shaped sprite renderer (`Noto Sans Khmer` + `Inter` at `2×` pixelRatio), completely eliminating MapLibre's complex-script SDF subscript corruption (`ត្បូងឃ្មុំ`, `កណ្ដាល`, `រាជធានីភ្នំពេញ`, `ព្រៃវែង`, etc.) and suppressing duplicate OpenFreeMap basemap labels.
  - Independent map-label language selector decoupled from UI language, switching live without recreating the map.
- **Central Geographic Naming & Administrative Hierarchy (ADM0 → ADM4):**
  - Verified authoritative naming registry covering all **25 provincial-level divisions** (24 provinces + Phnom Penh Capital), **209 official ADM2 units** reconciling the **197 geoBoundaries (2014)** polygon geometries with the **11 Oct 2023 Cambodia Gazetteer (→ 208)** and **Jan 2024 Sub-Decree No. 07 (→ 209)** additions without fabricating boundaries, plus curated verified **Communes/Sangkats (29 ADM3)** and **Villages (14 ADM4)**.
- **Physical Geography, Hydrology & Thematic Atlas (`/geography`, `/layers`):**
  - Dedicated explorer for **24 verified physical features** (Mekong River, Tonle Sap Lake & seasonal reversal, Bassac, 3S tributaries, Phnom Aural 1,813 m, Cardamom/Dângrêk/Elephant ranges, Gulf islands, Ramsar wetlands, National Parks & Wildlife Sanctuaries) synchronized with real 3D AWS Terrarium DEM terrain, elevation profiling, interactive waterway overlays, and thematic choropleths (2024 Population, Density, Area, and 2019–2024 Growth with opacity controls).
- **Cambodian History, Figures, Ancient Capitals, Culture & UNESCO Heritage (`/history`, `/timeline`):**
  - **7 Historical Periods**, **18 documented Historical Figures** (monarchs, queen-scholars, Venerable Chuon Nath, Kram Ngoy, Vann Molyvann), **10 chronological Ancient Capitals** (Angkor Borei → Phnom Penh), **10 Cultural Encyclopedia articles**, and a verified **UNESCO Heritage Explorer** strictly distinguishing Cambodia's **5 Inscribed World Heritage Sites** (including the July 2025 inscription of Cambodian Memorial Sites), **7 Intangible Cultural Heritage Elements** (including Dec 2024 Krama), and **6 Tentative List nominations**.
- **Expanded Temple Encyclopedia, Architecture Explorer & Digital Heritage Museum (`/museum`):**
  - **117 verified landmarks** across all 25 provinces, including **59 detailed temple & archaeological profiles**, 4 interactive temple architecture hotspot guides, 3 archival 1866–1900 "Then & Now" comparisons, **9 open-licensed museum artifacts**, a lazy-loaded Three.js CC0 3D bronze Garuda scan, and a 6-face 360° cubemap panorama of Phnom Penh's Central Market.
- **Global Shared Bilingual Audio Guide:**
  - Persistent mini & expanded audio player supporting **221 audio-enabled articles**, queue management, paragraph-chunked Web Speech Synthesis, optional prerecorded static audio manifest (`public/audio/manifest.json`), honest Khmer voice availability messaging, and an incremental SHA-256 generation pipeline (`scripts/generate-audio/generate-narration.ts`).
- **Expanded Story Maps, Guided Tours, Discovery Quiz & Glossary:**
  - **9 scroll-choreographed Story Maps (36 chapters)**, **8 Guided Geographic Tours (37 stops)**, **48 verified bilingual Discovery Quiz questions** (including click-a-province map challenges), **33 bilingual Glossary terms**, comprehensive Fuse.js bilingual search supporting alternative Romanizations, offline Cache API reading edition (`/book/province/:id`, `/book/landmark/:id`), and portable local-first backups.

---

## Quick Start

```bash
# 1. Install dependencies
pnpm install

# 2. Start local development server
pnpm dev

# 3. Validate schemas, Khmer Unicode NFC, GeoJSON, cross-references & generate coverage reports
pnpm validate:data

# 4. Run unit and component tests
pnpm test

# 5. Typecheck, lint, and build for production
pnpm typecheck
pnpm lint
pnpm build
```

No backend server, hosted database, authentication, or paid API keys are required.

---

## Documentation

- [Khmer Rendering Investigation & Expansion Notes](docs/KHMER_RENDERING_AND_EXPANSION.md)
- [Content Coverage & Geographic Validation Report](docs/CONTENT_COVERAGE_REPORT.md) ([JSON](docs/CONTENT_COVERAGE_REPORT.json))
- [Architecture](docs/ARCHITECTURE.md)
- [Data Sources](docs/DATA_SOURCES.md)
- [Asset Licenses](docs/ASSET_LICENSES.md)
- [Map Providers](docs/MAP_PROVIDERS.md)
- [Design System](docs/DESIGN_SYSTEM.md)
- [Performance](docs/PERFORMANCE.md)
- [Manual Tasks](docs/MANUAL_TASKS.md)
