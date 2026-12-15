# Khmer Map Book — Complete Media Asset Inventory & Cloudinary Mapping

Generated: **2026-12-15T06:21:46.195Z**  
Cloud Name: `df3cyznc`  
Application Namespace: `khmer-map-book/` (root-level sibling of `portfolio/`)  
Reserved Portfolio Showcase Namespace: `portfolio/khmer-map-book/`  
Folder Mode: `dynamic`  
Machine-Readable Inventory: [CLOUDINARY_ASSET_INVENTORY.json](./CLOUDINARY_ASSET_INVENTORY.json)  
Machine-Readable Migration Manifest: [cloudinary-manifest.json](../src/data/generated/cloudinary-manifest.json)

> No credentials are stored in this document or any generated JSON manifest.

## 1. Local Storage and Cloudinary Inventory

| Media Category | Files | Size | Decimal Size | Disposition |
| --- | ---: | ---: | ---: | --- |
| **Canonical Content Images (Cloudinary Manifest)** | **208** | **68.15 MiB** | **71.46 MB** | Includes uploaded images and any staged candidates |
| Pre-generated `-thumb.webp` Derivatives | 185 | 10.81 MiB | 11.33 MB | Historical local derivatives represented by Cloudinary transforms |
| Local Brand / Favicon / PWA / OG Assets (`public/brand/`) | 12 | 128.5 KiB | 0.13 MB | **Keep Local** |
| **Subtotal — All Local Images** | **29** | **9.16 MiB** | **9.60 MB** | Measured from disk |
| 3D Runtime Model (`public/models/*.glb`) | 1 | 1.47 MiB | 1.54 MB | Separate evaluation (recommend keep local) |
| 3D Raw Source Pipeline File (`scripts/collect-data/raw/*.stl`) | 1 | 3.05 MiB | 3.20 MB | Offline build source (not deployed to `dist/`) |
| Audio on Disk (`public/audio/**/*.mp3` gitignored) | 0 | 0 B | 0.00 MB | 236 tracks (59.74 MiB, 173.86 min) indexed in manifest — **Excluded (Edge TTS rights)** |
| Video Files | 0 | 0 B | 0.00 MB | None present |
| PDF Documents | 0 | 0 B | 0.00 MB | None present |
| **Grand Total (All Media Files on Disk)** | **31** | **13.67 MiB** | **14.34 MB** | Measured from disk |

## 2. Cloudinary Folder Breakdown (8 Active Folders, 0 Empty Folders)

| Cloudinary Folder (`asset_folder`) | Canonical Assets | Upload Size (MiB) | Upload Size (MB) | Naming Pattern |
| --- | ---: | ---: | ---: | --- |
| `khmer-map-book/geography/landscapes` | 42 | 12.78 MiB | 13.41 MB | `kmb-landscape-{landmark}-{nn}` |
| `khmer-map-book/geography/provinces` | 45 | 9.65 MiB | 10.12 MB | `kmb-province-{province}-{nn}` |
| `khmer-map-book/heritage/inscriptions` | 1 | 1.14 MiB | 1.19 MB | `kmb-inscription-{slug}` |
| `khmer-map-book/heritage/landmarks` | 36 | 11.36 MiB | 11.91 MB | `kmb-landmark-{landmark}-{nn}` |
| `khmer-map-book/heritage/temples` | 67 | 30.35 MiB | 31.82 MB | `kmb-temple-{temple}-{variant}` |
| `khmer-map-book/history/archive` | 4 | 831.9 KiB | 0.85 MB | `kmb-history-{slug}` |
| `khmer-map-book/museum/artifacts` | 7 | 1.02 MiB | 1.07 MB | `kmb-museum-{slug}` |
| `khmer-map-book/museum/panoramas` | 6 | 1.04 MiB | 1.09 MB | `kmb-panorama-{site}-{face}` |

## 3. Duplicates & Potentially Unused Assets

- **Exact SHA-256 Duplicate Groups:** `0` (0 duplicate files, 0 B).
- **Redundant Pre-generated Thumbnails (`*-thumb.webp`):** `185` files totaling **10.81 MiB** (11.33 MB). These are **not** uploaded to Cloudinary and will be replaced by Cloudinary width transformations (`w_480,c_limit,f_auto,q_auto` / `w_640,c_limit,f_auto,q_auto`).
- **Unreferenced Content Images in `public/images/`:** `0` (100% of files in `public/images/` are actively referenced by manifests and UI components).
- **Potentially Unused Non-Content Media on Disk:** `7` files totaling **3.07 MiB**:
  - `public/brand/logo-monochrome.svg` (2.6 KiB) — Application logos, favicons, PWA icons, and small critical brand assets must remain local (105.6 KiB total; precached by sw.js and required for instant shell/OG tags).
  - `public/brand/logo-primary-dark.svg` (3.0 KiB) — Application logos, favicons, PWA icons, and small critical brand assets must remain local (105.6 KiB total; precached by sw.js and required for instant shell/OG tags).
  - `public/brand/logo-primary-light.svg` (3.0 KiB) — Application logos, favicons, PWA icons, and small critical brand assets must remain local (105.6 KiB total; precached by sw.js and required for instant shell/OG tags).
  - `public/brand/logo-symbol-dark.svg` (2.5 KiB) — Application logos, favicons, PWA icons, and small critical brand assets must remain local (105.6 KiB total; precached by sw.js and required for instant shell/OG tags).
  - `public/brand/logo-symbol.svg` (2.5 KiB) — Application logos, favicons, PWA icons, and small critical brand assets must remain local (105.6 KiB total; precached by sw.js and required for instant shell/OG tags).
  - `public/brand/og-card.svg` (6.3 KiB) — Application logos, favicons, PWA icons, and small critical brand assets must remain local (105.6 KiB total; precached by sw.js and required for instant shell/OG tags).
  - `scripts/collect-data/raw/khmer-garuda-finial-12c.stl` (3.05 MiB) — Offline source pipeline artifact (not deployed to dist/); keep outside Cloudinary (consider git-ignoring or external archival separately).

## 4. Licensing Summary (208 Canonical Images)

| License | Canonical Images | Approved for Automated Upload |
| --- | ---: | --- |
| CC BY-SA 4.0 | 83 | Yes |
| CC BY-SA 3.0 | 45 | Yes |
| CC BY 2.0 | 19 | Yes |
| Public domain | 13 | Yes |
| CC BY-SA 2.0 | 12 | Yes |
| CC0 | 11 | Yes |
| CC BY 3.0 | 7 | Yes |
| CC BY 4.0 | 6 | Yes |
| CC0 1.0 Universal (Public Domain) | 6 | Yes |
| CC BY 3.0 Poland | 4 | Yes |
| CC BY 2.5 | 1 | Yes |
| CC BY-SA 2.5 | 1 | Yes |

### Licensing & Attribution Review Notes

- src/data/heritage-expansion.ts#doc-stele-k449-palhal lists rightsStatus "CC BY-SA (see museum manifest)" while src/data/generated/museum-media.json & src/data/museum-artifacts.ts record "Public domain" (1926 EFEO plate).
- The app photo datasets contain the current display credits and license links. Historical Cloudinary records retain the attribution captured at upload time.
- All 236 neural MP3 narration/audiobook tracks indexed in public/audio/manifest.json are tagged distributionRightsStatus: "dev-evaluation-only-review-before-redistribution" (Edge TTS) and are strictly excluded from automatic Cloudinary uploads.

## 5. Complete Local-to-Cloudinary Public ID Mapping (208 Canonical Assets)

| # | Original Local Path | Cloudinary Public ID | Dimensions | Size | License | Status |
| ---: | --- | --- | --- | ---: | --- | --- |
| 1 | `public/images/historical/angkor-wat-1866-gsell.webp` | `khmer-map-book/history/archive/kmb-history-angkor-wat-1866-gsell` | 1400×1273 | 326.8 KiB | CC0 | `skipped-existing` |
| 2 | `public/images/historical/angkor-wat-1866-thomson.webp` | `khmer-map-book/history/archive/kmb-history-angkor-wat-1866-thomson` | 1400×833 | 117.9 KiB | CC BY 4.0 | `skipped-existing` |
| 3 | `public/images/historical/royal-palace-1900-throne-hall.webp` | `khmer-map-book/history/archive/kmb-history-royal-palace-1900-throne-hall` | 800×490 | 119.2 KiB | Public domain | `skipped-existing` |
| 4 | `public/images/historical/terrace-elephants-1866-thomson.webp` | `khmer-map-book/history/archive/kmb-history-terrace-elephants-1866-thomson` | 1400×1183 | 268.0 KiB | CC BY 4.0 | `skipped-existing` |
| 5 | `public/images/landmarks/angkor-wat/angkor-wat-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-angkor-wat-01` | 1400×933 | 328.6 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 6 | `public/images/landmarks/angkor-wat/angkor-wat-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-angkor-wat-02` | 1366×2048 | 540.1 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 7 | `public/images/landmarks/angkor-wat/angkor-wat-3.webp` | `khmer-map-book/heritage/temples/kmb-temple-angkor-wat-03` | 1400×1050 | 255.1 KiB | CC BY 2.5 | `skipped-existing` |
| 8 | `public/images/landmarks/angkor-wat/angkor-wat-hero.webp` | `khmer-map-book/heritage/temples/kmb-temple-angkor-wat-hero` | 1400×1050 | 104.5 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 9 | `public/images/landmarks/bakong/bakong-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-bakong-01` | 800×490 | 52.3 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 10 | `public/images/landmarks/bakong/bakong-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-bakong-02` | 1400×1050 | 394.0 KiB | CC BY 2.0 | `skipped-existing` |
| 11 | `public/images/landmarks/banteay-chhmar/banteay-chhmar-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-banteay-chhmar-01` | 1024×683 | 208.6 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 12 | `public/images/landmarks/banteay-chhmar/banteay-chhmar-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-banteay-chhmar-02` | 1024×683 | 210.5 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 13 | `public/images/landmarks/banteay-kdei/banteay-kdei-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-banteay-kdei-01` | 1400×2111 | 731.6 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 14 | `public/images/landmarks/banteay-kdei/banteay-kdei-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-banteay-kdei-02` | 1400×2286 | 1.01 MiB | CC BY-SA 4.0 | `skipped-existing` |
| 15 | `public/images/landmarks/banteay-samre/banteay-samre-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-banteay-samre-01` | 1400×879 | 314.2 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 16 | `public/images/landmarks/banteay-samre/banteay-samre-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-banteay-samre-02` | 1400×870 | 418.3 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 17 | `public/images/landmarks/banteay-srei/banteay-srei-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-banteay-srei-01` | 960×640 | 151.3 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 18 | `public/images/landmarks/banteay-srei/banteay-srei-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-banteay-srei-02` | 1400×2142 | 847.7 KiB | CC BY 2.0 | `skipped-existing` |
| 19 | `public/images/landmarks/banteay-top/banteay-top-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-banteay-top-01` | 1400×1050 | 447.5 KiB | CC BY 2.0 | `skipped-existing` |
| 20 | `public/images/landmarks/baphuon/baphuon-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-baphuon-01` | 1400×933 | 464.4 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 21 | `public/images/landmarks/baphuon/baphuon-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-baphuon-02` | 1400×2114 | 780.9 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 22 | `public/images/landmarks/bayon/bayon-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-bayon-01` | 1400×2113 | 674.6 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 23 | `public/images/landmarks/bayon/bayon-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-bayon-02` | 1400×2114 | 905.7 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 24 | `public/images/landmarks/bayon/bayon-3.webp` | `khmer-map-book/heritage/temples/kmb-temple-bayon-03` | 1400×2115 | 834.4 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 25 | `public/images/landmarks/beng-mealea/beng-mealea-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-beng-mealea-01` | 1400×1048 | 533.9 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 26 | `public/images/landmarks/bokor-mountain/bokor-mountain-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-bokor-mountain-01` | 1400×1050 | 310.7 KiB | CC BY-SA 2.0 | `skipped-existing` |
| 27 | `public/images/landmarks/bokor-mountain/bokor-mountain-2.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-bokor-mountain-02` | 1400×789 | 184.9 KiB | CC BY-SA 2.0 | `skipped-existing` |
| 28 | `public/images/landmarks/botum-sakor/botum-sakor-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-botum-sakor-01` | 1400×946 | 432.0 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 29 | `public/images/landmarks/bou-sra-waterfall/bou-sra-waterfall-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-bou-sra-waterfall-01` | 1400×1050 | 577.7 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 30 | `public/images/landmarks/bou-sra-waterfall/bou-sra-waterfall-2.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-bou-sra-waterfall-02` | 1400×1050 | 484.5 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 31 | `public/images/landmarks/cardamom-mountains/cardamom-mountains-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-cardamom-mountains-01` | 1400×933 | 384.3 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 32 | `public/images/landmarks/cardamom-mountains/cardamom-mountains-2.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-cardamom-mountains-02` | 1400×752 | 222.2 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 33 | `public/images/landmarks/central-market/central-market-1.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-central-market-01` | 1400×928 | 248.8 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 34 | `public/images/landmarks/central-market/central-market-2.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-central-market-02` | 1400×931 | 245.3 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 35 | `public/images/landmarks/choeung-ek/choeung-ek-1.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-choeung-ek-01` | 1400×933 | 198.4 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 36 | `public/images/landmarks/dangrek-escarpment/dangrek-escarpment-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-dangrek-escarpment-01` | 1400×782 | 220.5 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 37 | `public/images/landmarks/east-mebon/east-mebon-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-east-mebon-01` | 1400×1050 | 257.5 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 38 | `public/images/landmarks/east-mebon/east-mebon-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-east-mebon-02` | 1400×933 | 89.9 KiB | CC0 | `skipped-existing` |
| 39 | `public/images/landmarks/independence-monument/independence-monument-1.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-independence-monument-01` | 1400×933 | 222.7 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 40 | `public/images/landmarks/independence-monument/independence-monument-2.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-independence-monument-02` | 1400×933 | 319.5 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 41 | `public/images/landmarks/kampi-mekong-dolphins/kampi-mekong-dolphins-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-kampi-mekong-dolphins-01` | 800×536 | 32.6 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 42 | `public/images/landmarks/kampong-luong/kampong-luong-1.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-kampong-luong-01` | 1400×1050 | 121.7 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 43 | `public/images/landmarks/kampot-riverfront/kampot-riverfront-1.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-kampot-riverfront-01` | 1400×1867 | 138.3 KiB | CC BY 3.0 | `skipped-existing` |
| 44 | `public/images/landmarks/kbal-chhay/kbal-chhay-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-kbal-chhay-01` | 1400×1046 | 430.1 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 45 | `public/images/landmarks/kbal-spean/kbal-spean-1.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-kbal-spean-01` | 1400×976 | 458.1 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 46 | `public/images/landmarks/kbal-spean/kbal-spean-2.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-kbal-spean-02` | 1400×946 | 664.2 KiB | CC BY-SA 2.0 | `skipped-existing` |
| 47 | `public/images/landmarks/kep-national-park/kep-national-park-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-kep-national-park-01` | 1400×1050 | 80.1 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 48 | `public/images/landmarks/kep-national-park/kep-national-park-2.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-kep-national-park-02` | 1400×1050 | 481.5 KiB | CC0 | `skipped-existing` |
| 49 | `public/images/landmarks/kirirom-national-park/kirirom-national-park-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-kirirom-national-park-01` | 1400×933 | 472.9 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 50 | `public/images/landmarks/kirirom-national-park/kirirom-national-park-2.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-kirirom-national-park-02` | 1400×1050 | 307.5 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 51 | `public/images/landmarks/koh-dach/koh-dach-1.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-koh-dach-01` | 1400×2280 | 224.7 KiB | CC BY 4.0 | `skipped-existing` |
| 52 | `public/images/landmarks/koh-ker/koh-ker-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-koh-ker-01` | 1280×960 | 206.1 KiB | CC BY-SA 2.0 | `skipped-existing` |
| 53 | `public/images/landmarks/koh-pen-bridge/koh-pen-bridge-1.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-koh-pen-bridge-01` | 1400×933 | 251.7 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 54 | `public/images/landmarks/koh-pen-bridge/koh-pen-bridge-2.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-koh-pen-bridge-02` | 800×600 | 84.8 KiB | CC BY-SA 2.0 | `skipped-existing` |
| 55 | `public/images/landmarks/koh-rong-samloem/koh-rong-samloem-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-koh-rong-samloem-01` | 1400×882 | 191.2 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 56 | `public/images/landmarks/koh-rong-samloem/koh-rong-samloem-2.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-koh-rong-samloem-02` | 1400×542 | 167.7 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 57 | `public/images/landmarks/koh-rong/koh-rong-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-koh-rong-01` | 1400×838 | 270.2 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 58 | `public/images/landmarks/koh-rong/koh-rong-2.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-koh-rong-02` | 1400×919 | 112.4 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 59 | `public/images/landmarks/koh-tonsay/koh-tonsay-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-koh-tonsay-01` | 1400×1050 | 302.1 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 60 | `public/images/landmarks/koh-trong/koh-trong-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-koh-trong-01` | 1400×1026 | 221.6 KiB | CC BY-SA 2.0 | `skipped-existing` |
| 61 | `public/images/landmarks/lolei/lolei-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-lolei-01` | 1400×2085 | 442.8 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 62 | `public/images/landmarks/mekong-stung-treng/mekong-stung-treng-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-mekong-stung-treng-01` | 1400×965 | 158.4 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 63 | `public/images/landmarks/mekong-stung-treng/mekong-stung-treng-2.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-mekong-stung-treng-02` | 1400×932 | 373.7 KiB | CC BY 2.0 | `skipped-existing` |
| 64 | `public/images/landmarks/memot-earthworks/memot-earthworks-1.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-memot-earthworks-01` | 1400×2489 | 392.1 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 65 | `public/images/landmarks/mondulkiri-highlands/mondulkiri-highlands-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-mondulkiri-highlands-01` | 1344×1008 | 78.0 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 66 | `public/images/landmarks/national-museum-of-cambodia/national-museum-of-cambodia-1.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-national-museum-of-cambodia-01` | 1400×978 | 301.0 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 67 | `public/images/landmarks/national-museum-of-cambodia/national-museum-of-cambodia-2.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-national-museum-of-cambodia-02` | 1400×1062 | 308.3 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 68 | `public/images/landmarks/neak-pean/neak-pean-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-neak-pean-01` | 1400×1401 | 516.7 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 69 | `public/images/landmarks/neak-pean/neak-pean-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-neak-pean-02` | 1400×933 | 583.0 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 70 | `public/images/landmarks/oudong/oudong-1.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-oudong-01` | 1400×2116 | 213.4 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 71 | `public/images/landmarks/oudong/oudong-2.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-oudong-02` | 1400×926 | 298.4 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 72 | `public/images/landmarks/phnom-aural/phnom-aural-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-phnom-aural-01` | 1400×933 | 143.3 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 73 | `public/images/landmarks/phnom-bakheng/phnom-bakheng-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-phnom-bakheng-01` | 1400×935 | 286.6 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 74 | `public/images/landmarks/phnom-bakheng/phnom-bakheng-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-phnom-bakheng-02` | 1400×1751 | 868.7 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 75 | `public/images/landmarks/phnom-banan/phnom-banan-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-phnom-banan-01` | 1400×1867 | 784.9 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 76 | `public/images/landmarks/phnom-banan/phnom-banan-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-phnom-banan-02` | 1400×1050 | 416.9 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 77 | `public/images/landmarks/phnom-chisor/phnom-chisor-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-phnom-chisor-01` | 900×602 | 166.2 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 78 | `public/images/landmarks/phnom-chisor/phnom-chisor-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-phnom-chisor-02` | 1400×937 | 321.5 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 79 | `public/images/landmarks/phnom-da/phnom-da-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-phnom-da-01` | 1200×806 | 182.6 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 80 | `public/images/landmarks/phnom-da/phnom-da-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-phnom-da-02` | 1400×946 | 70.0 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 81 | `public/images/landmarks/phnom-kulen/phnom-kulen-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-phnom-kulen-01` | 1400×1883 | 427.3 KiB | CC BY 2.0 | `skipped-existing` |
| 82 | `public/images/landmarks/phnom-kulen/phnom-kulen-2.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-phnom-kulen-02` | 1400×1867 | 774.3 KiB | CC BY 2.0 | `skipped-existing` |
| 83 | `public/images/landmarks/phnom-pros-phnom-srei/phnom-pros-phnom-srei-1.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-phnom-pros-phnom-srei-01` | 1400×1927 | 330.3 KiB | CC BY-SA 2.0 | `skipped-existing` |
| 84 | `public/images/landmarks/phnom-sambok/phnom-sambok-1.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-phnom-sambok-01` | 1400×1050 | 464.8 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 85 | `public/images/landmarks/phnom-sampeau/phnom-sampeau-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-phnom-sampeau-01` | 1024×768 | 161.1 KiB | CC BY 2.0 | `skipped-existing` |
| 86 | `public/images/landmarks/phnom-santuk/phnom-santuk-1.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-phnom-santuk-01` | 1400×1050 | 389.5 KiB | CC0 | `skipped-existing` |
| 87 | `public/images/landmarks/phnom-tamao/phnom-tamao-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-phnom-tamao-01` | 1400×933 | 349.7 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 88 | `public/images/landmarks/phnom-yat/phnom-yat-1.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-phnom-yat-01` | 1400×1867 | 545.0 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 89 | `public/images/landmarks/prasat-kravan/prasat-kravan-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-prasat-kravan-01` | 1400×957 | 380.5 KiB | CC BY-SA 2.0 | `skipped-existing` |
| 90 | `public/images/landmarks/prasat-kravan/prasat-kravan-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-prasat-kravan-02` | 1400×2077 | 958.3 KiB | CC BY-SA 2.0 | `skipped-existing` |
| 91 | `public/images/landmarks/pre-rup/pre-rup-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-pre-rup-01` | 1400×1765 | 574.1 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 92 | `public/images/landmarks/pre-rup/pre-rup-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-pre-rup-02` | 1400×2114 | 765.6 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 93 | `public/images/landmarks/preah-khan-kompong-svay/preah-khan-kompong-svay-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-preah-khan-kompong-svay-01` | 1200×800 | 342.6 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 94 | `public/images/landmarks/preah-khan-kompong-svay/preah-khan-kompong-svay-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-preah-khan-kompong-svay-02` | 1200×800 | 284.4 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 95 | `public/images/landmarks/preah-khan/preah-khan-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-preah-khan-01` | 1400×935 | 438.2 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 96 | `public/images/landmarks/preah-khan/preah-khan-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-preah-khan-02` | 1400×788 | 416.8 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 97 | `public/images/landmarks/preah-ko/preah-ko-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-preah-ko-01` | 1400×1050 | 632.4 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 98 | `public/images/landmarks/preah-vihear-temple/preah-vihear-temple-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-preah-vihear-temple-01` | 1004×565 | 104.4 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 99 | `public/images/landmarks/preah-vihear-temple/preah-vihear-temple-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-preah-vihear-temple-02` | 1400×933 | 492.6 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 100 | `public/images/landmarks/prek-toal/prek-toal-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-prek-toal-01` | 1400×930 | 263.4 KiB | CC BY 2.0 | `skipped-existing` |
| 101 | `public/images/landmarks/prek-toal/prek-toal-2.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-prek-toal-02` | 1400×930 | 144.7 KiB | CC BY 2.0 | `skipped-existing` |
| 102 | `public/images/landmarks/prey-bassac/prey-bassac-1.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-prey-bassac-01` | 1400×1050 | 215.8 KiB | CC BY 3.0 | `skipped-existing` |
| 103 | `public/images/landmarks/ream-national-park/ream-national-park-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-ream-national-park-01` | 1400×1400 | 618.7 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 104 | `public/images/landmarks/royal-palace/royal-palace-1.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-royal-palace-01` | 1400×1046 | 235.0 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 105 | `public/images/landmarks/royal-palace/royal-palace-2.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-royal-palace-02` | 1400×1021 | 165.9 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 106 | `public/images/landmarks/sambor-prei-kuk/sambor-prei-kuk-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-sambor-prei-kuk-01` | 1400×1005 | 554.4 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 107 | `public/images/landmarks/sambor-prei-kuk/sambor-prei-kuk-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-sambor-prei-kuk-02` | 1400×930 | 526.9 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 108 | `public/images/landmarks/silver-pagoda/silver-pagoda-1.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-silver-pagoda-01` | 1400×933 | 304.8 KiB | CC BY 2.0 | `skipped-existing` |
| 109 | `public/images/landmarks/silver-pagoda/silver-pagoda-2.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-silver-pagoda-02` | 1400×1567 | 219.4 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 110 | `public/images/landmarks/srah-srang/srah-srang-1.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-srah-srang-01` | 1400×903 | 297.3 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 111 | `public/images/landmarks/srah-srang/srah-srang-2.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-srah-srang-02` | 1400×896 | 233.3 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 112 | `public/images/landmarks/ta-keo/ta-keo-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-ta-keo-01` | 1400×790 | 388.6 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 113 | `public/images/landmarks/ta-keo/ta-keo-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-ta-keo-02` | 1400×2079 | 513.3 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 114 | `public/images/landmarks/ta-prohm/ta-prohm-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-ta-prohm-01` | 1400×1867 | 1000.8 KiB | CC BY 2.0 | `skipped-existing` |
| 115 | `public/images/landmarks/ta-prohm/ta-prohm-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-ta-prohm-02` | 1400×928 | 433.5 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 116 | `public/images/landmarks/ta-som/ta-som-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-ta-som-01` | 1400×1050 | 399.0 KiB | Public domain | `skipped-existing` |
| 117 | `public/images/landmarks/ta-som/ta-som-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-ta-som-02` | 1400×1050 | 344.8 KiB | Public domain | `skipped-existing` |
| 118 | `public/images/landmarks/tatai-waterfall/tatai-waterfall-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-tatai-waterfall-01` | 1400×788 | 99.2 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 119 | `public/images/landmarks/terrace-of-the-elephants/terrace-of-the-elephants-1.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-terrace-of-the-elephants-01` | 1400×890 | 501.1 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 120 | `public/images/landmarks/terrace-of-the-elephants/terrace-of-the-elephants-2.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-terrace-of-the-elephants-02` | 1400×839 | 513.0 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 121 | `public/images/landmarks/tonle-bati/tonle-bati-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-tonle-bati-01` | 1400×933 | 231.5 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 122 | `public/images/landmarks/tonle-bati/tonle-bati-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-tonle-bati-02` | 1400×1867 | 1004.9 KiB | CC BY 2.0 | `skipped-existing` |
| 123 | `public/images/landmarks/tonle-sap/tonle-sap-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-tonle-sap-01` | 1400×788 | 178.0 KiB | CC BY 2.0 | `skipped-existing` |
| 124 | `public/images/landmarks/tonle-sap/tonle-sap-2.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-tonle-sap-02` | 1400×1050 | 147.4 KiB | CC BY 2.0 | `skipped-existing` |
| 125 | `public/images/landmarks/tuol-sleng-museum/tuol-sleng-museum-1.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-tuol-sleng-museum-01` | 1400×1867 | 241.7 KiB | Public domain | `skipped-existing` |
| 126 | `public/images/landmarks/virachey-national-park/virachey-national-park-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-virachey-national-park-01` | 1400×1050 | 383.2 KiB | Public domain | `skipped-existing` |
| 127 | `public/images/landmarks/wat-ek-phnom/wat-ek-phnom-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-wat-ek-phnom-01` | 1024×683 | 256.4 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 128 | `public/images/landmarks/wat-ek-phnom/wat-ek-phnom-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-wat-ek-phnom-02` | 1400×890 | 311.6 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 129 | `public/images/landmarks/wat-nokor/wat-nokor-1.webp` | `khmer-map-book/heritage/temples/kmb-temple-wat-nokor-01` | 1400×1050 | 267.5 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 130 | `public/images/landmarks/wat-nokor/wat-nokor-2.webp` | `khmer-map-book/heritage/temples/kmb-temple-wat-nokor-02` | 1400×933 | 337.8 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 131 | `public/images/landmarks/wat-ounalom/wat-ounalom-1.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-wat-ounalom-01` | 1400×1400 | 486.2 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 132 | `public/images/landmarks/wat-phnom/wat-phnom-1.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-wat-phnom-01` | 1400×1022 | 241.8 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 133 | `public/images/landmarks/wat-phnom/wat-phnom-2.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-wat-phnom-02` | 1400×1056 | 307.0 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 134 | `public/images/landmarks/yeak-laom-lake/yeak-laom-lake-1.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-yeak-laom-lake-01` | 1395×1011 | 212.0 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 135 | `public/images/landmarks/yeak-laom-lake/yeak-laom-lake-2.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-yeak-laom-lake-02` | 1000×750 | 128.0 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 136 | `public/images/museum/bhaisajyaguru-buddha-of-healing.webp` | `khmer-map-book/museum/artifacts/kmb-museum-bhaisajyaguru-buddha-of-healing` | 800×1200 | 33.6 KiB | CC BY-SA 2.5 | `skipped-existing` |
| 137 | `public/images/museum/eight-armed-avalokiteshvara-bayon.webp` | `khmer-map-book/museum/artifacts/kmb-museum-eight-armed-avalokiteshvara-bayon` | 1240×1800 | 109.7 KiB | Public domain | `skipped-existing` |
| 138 | `public/images/museum/naga-enthroned-buddha-12c.webp` | `khmer-map-book/museum/artifacts/kmb-museum-naga-enthroned-buddha-12c` | 1280×1956 | 284.6 KiB | CC0 | `skipped-existing` |
| 139 | `public/images/museum/palhal-old-khmer-stele-k449.webp` | `khmer-map-book/heritage/inscriptions/kmb-inscription-palhal-old-khmer-stele-k449` | 1280×2149 | 1.14 MiB | Public domain | `skipped-existing` |
| 140 | `public/images/museum/shiva-linga-pedestal.webp` | `khmer-map-book/museum/artifacts/kmb-museum-shiva-linga-pedestal` | 1280×1088 | 60.3 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 141 | `public/images/museum/standing-bronze-buddha-12c.webp` | `khmer-map-book/museum/artifacts/kmb-museum-standing-bronze-buddha-12c` | 768×1991 | 137.1 KiB | Public domain | `skipped-existing` |
| 142 | `public/images/museum/trimurti-angkor-relief.webp` | `khmer-map-book/museum/artifacts/kmb-museum-trimurti-angkor-relief` | 1280×1668 | 386.7 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 143 | `public/images/museum/west-mebon-reclining-vishnu.webp` | `khmer-map-book/museum/artifacts/kmb-museum-west-mebon-reclining-vishnu` | 624×460 | 30.6 KiB | Public domain | `skipped-existing` |
| 144 | `public/images/panoramas/central-market-phnom-penh/back.webp` | `khmer-map-book/museum/panoramas/kmb-panorama-central-market-phnom-penh-back` | 1024×1024 | 178.0 KiB | CC0 1.0 Universal (Public Domain) | `skipped-existing` |
| 145 | `public/images/panoramas/central-market-phnom-penh/down.webp` | `khmer-map-book/museum/panoramas/kmb-panorama-central-market-phnom-penh-down` | 1024×1024 | 318.0 KiB | CC0 1.0 Universal (Public Domain) | `skipped-existing` |
| 146 | `public/images/panoramas/central-market-phnom-penh/front.webp` | `khmer-map-book/museum/panoramas/kmb-panorama-central-market-phnom-penh-front` | 1024×1024 | 200.7 KiB | CC0 1.0 Universal (Public Domain) | `skipped-existing` |
| 147 | `public/images/panoramas/central-market-phnom-penh/left.webp` | `khmer-map-book/museum/panoramas/kmb-panorama-central-market-phnom-penh-left` | 1024×1024 | 190.5 KiB | CC0 1.0 Universal (Public Domain) | `skipped-existing` |
| 148 | `public/images/panoramas/central-market-phnom-penh/right.webp` | `khmer-map-book/museum/panoramas/kmb-panorama-central-market-phnom-penh-right` | 1024×1024 | 171.0 KiB | CC0 1.0 Universal (Public Domain) | `skipped-existing` |
| 149 | `public/images/panoramas/central-market-phnom-penh/up.webp` | `khmer-map-book/museum/panoramas/kmb-panorama-central-market-phnom-penh-up` | 1024×1024 | 6.2 KiB | CC0 1.0 Universal (Public Domain) | `skipped-existing` |
| 150 | `public/images/provinces/banteay-meanchey/banteay-meanchey-1.webp` | `khmer-map-book/geography/provinces/kmb-province-banteay-meanchey-01` | 1400×1050 | 172.9 KiB | Public domain | `skipped-existing` |
| 151 | `public/images/provinces/banteay-meanchey/banteay-meanchey-2.webp` | `khmer-map-book/geography/provinces/kmb-province-banteay-meanchey-02` | 1280×720 | 166.2 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 152 | `public/images/provinces/battambang/battambang-1.webp` | `khmer-map-book/geography/provinces/kmb-province-battambang-01` | 960×720 | 64.9 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 153 | `public/images/provinces/battambang/battambang-2.webp` | `khmer-map-book/geography/provinces/kmb-province-battambang-02` | 1400×1050 | 136.7 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 154 | `public/images/provinces/kampong-cham/kampong-cham-1.webp` | `khmer-map-book/geography/provinces/kmb-province-kampong-cham-01` | 1400×1871 | 288.7 KiB | CC BY-SA 2.0 | `skipped-existing` |
| 155 | `public/images/provinces/kampong-cham/kampong-cham-2.webp` | `khmer-map-book/geography/provinces/kmb-province-kampong-cham-02` | 1400×1050 | 138.2 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 156 | `public/images/provinces/kampong-chhnang/kampong-chhnang-1.webp` | `khmer-map-book/geography/provinces/kmb-province-kampong-chhnang-01` | 1400×933 | 149.2 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 157 | `public/images/provinces/kampong-speu/kampong-speu-1.webp` | `khmer-map-book/geography/provinces/kmb-province-kampong-speu-01` | 1400×1398 | 342.4 KiB | CC BY 3.0 | `skipped-existing` |
| 158 | `public/images/provinces/kampong-speu/kampong-speu-2.webp` | `khmer-map-book/geography/provinces/kmb-province-kampong-speu-02` | 1400×1399 | 179.0 KiB | CC BY 3.0 | `skipped-existing` |
| 159 | `public/images/provinces/kampong-thom/kampong-thom-1.webp` | `khmer-map-book/geography/provinces/kmb-province-kampong-thom-01` | 1400×1050 | 227.8 KiB | CC0 | `skipped-existing` |
| 160 | `public/images/provinces/kampong-thom/kampong-thom-2.webp` | `khmer-map-book/geography/provinces/kmb-province-kampong-thom-02` | 1400×1050 | 229.5 KiB | CC0 | `skipped-existing` |
| 161 | `public/images/provinces/kampot/kampot-1.webp` | `khmer-map-book/geography/provinces/kmb-province-kampot-01` | 1400×1050 | 209.0 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 162 | `public/images/provinces/kampot/kampot-2.webp` | `khmer-map-book/geography/provinces/kmb-province-kampot-02` | 1400×1050 | 142.7 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 163 | `public/images/provinces/kandal/kandal-1.webp` | `khmer-map-book/geography/provinces/kmb-province-kandal-01` | 1400×1050 | 61.7 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 164 | `public/images/provinces/kandal/kandal-2.webp` | `khmer-map-book/geography/provinces/kmb-province-kandal-02` | 1400×1050 | 215.4 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 165 | `public/images/provinces/kep/kep-1.webp` | `khmer-map-book/geography/provinces/kmb-province-kep-01` | 1400×933 | 216.8 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 166 | `public/images/provinces/kep/kep-2.webp` | `khmer-map-book/geography/provinces/kmb-province-kep-02` | 1400×849 | 211.4 KiB | CC BY 2.0 | `skipped-existing` |
| 167 | `public/images/provinces/koh-kong/koh-kong-1.webp` | `khmer-map-book/geography/provinces/kmb-province-koh-kong-01` | 800×600 | 125.3 KiB | CC BY 2.0 | `skipped-existing` |
| 168 | `public/images/provinces/koh-kong/koh-kong-2.webp` | `khmer-map-book/geography/provinces/kmb-province-koh-kong-02` | 1400×933 | 337.3 KiB | CC BY 2.0 | `skipped-existing` |
| 169 | `public/images/provinces/kratie/kratie-1.webp` | `khmer-map-book/geography/provinces/kmb-province-kratie-01` | 1400×940 | 228.5 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 170 | `public/images/provinces/mondulkiri/mondulkiri-1.webp` | `khmer-map-book/geography/provinces/kmb-province-mondulkiri-01` | 1400×1050 | 564.7 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 171 | `public/images/provinces/mondulkiri/mondulkiri-2.webp` | `khmer-map-book/geography/provinces/kmb-province-mondulkiri-02` | 1400×1050 | 339.4 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 172 | `public/images/provinces/oddar-meanchey/oddar-meanchey-1.webp` | `khmer-map-book/geography/provinces/kmb-province-oddar-meanchey-01` | 1094×473 | 71.2 KiB | CC BY 4.0 | `skipped-existing` |
| 173 | `public/images/provinces/pailin/pailin-1.webp` | `khmer-map-book/geography/provinces/kmb-province-pailin-01` | 1400×1050 | 247.1 KiB | CC BY 3.0 | `skipped-existing` |
| 174 | `public/images/provinces/phnom-penh/phnom-penh-1.webp` | `khmer-map-book/geography/provinces/kmb-province-phnom-penh-01` | 1400×953 | 191.7 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 175 | `public/images/provinces/phnom-penh/phnom-penh-2.webp` | `khmer-map-book/geography/provinces/kmb-province-phnom-penh-02` | 1400×1020 | 282.0 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 176 | `public/images/provinces/preah-sihanouk/preah-sihanouk-1.webp` | `khmer-map-book/geography/provinces/kmb-province-preah-sihanouk-01` | 1400×933 | 121.8 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 177 | `public/images/provinces/preah-sihanouk/preah-sihanouk-2.webp` | `khmer-map-book/geography/provinces/kmb-province-preah-sihanouk-02` | 1400×933 | 322.4 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 178 | `public/images/provinces/preah-vihear/preah-vihear-1.webp` | `khmer-map-book/geography/provinces/kmb-province-preah-vihear-01` | 1400×1050 | 147.4 KiB | CC BY 2.0 | `skipped-existing` |
| 179 | `public/images/provinces/preah-vihear/preah-vihear-2.webp` | `khmer-map-book/geography/provinces/kmb-province-preah-vihear-02` | 1400×977 | 121.6 KiB | Public domain | `skipped-existing` |
| 180 | `public/images/provinces/prey-veng/prey-veng-1.webp` | `khmer-map-book/geography/provinces/kmb-province-prey-veng-01` | 963×642 | 112.7 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 181 | `public/images/provinces/prey-veng/prey-veng-2.webp` | `khmer-map-book/geography/provinces/kmb-province-prey-veng-02` | 963×642 | 131.3 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 182 | `public/images/provinces/pursat/pursat-1.webp` | `khmer-map-book/geography/provinces/kmb-province-pursat-01` | 960×717 | 58.3 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 183 | `public/images/provinces/pursat/pursat-2.webp` | `khmer-map-book/geography/provinces/kmb-province-pursat-02` | 883×650 | 64.8 KiB | Public domain | `skipped-existing` |
| 184 | `public/images/provinces/ratanakiri/ratanakiri-1.webp` | `khmer-map-book/geography/provinces/kmb-province-ratanakiri-01` | 1400×920 | 237.4 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 185 | `public/images/provinces/siem-reap/siem-reap-1.webp` | `khmer-map-book/geography/provinces/kmb-province-siem-reap-01` | 1400×933 | 57.8 KiB | CC BY 3.0 | `skipped-existing` |
| 186 | `public/images/provinces/stung-treng/stung-treng-1.webp` | `khmer-map-book/geography/provinces/kmb-province-stung-treng-01` | 1400×1050 | 206.7 KiB | CC BY-SA 2.0 | `skipped-existing` |
| 187 | `public/images/provinces/stung-treng/stung-treng-2.webp` | `khmer-map-book/geography/provinces/kmb-province-stung-treng-02` | 1400×724 | 250.9 KiB | CC BY-SA 4.0 | `skipped-existing` |
| 188 | `public/images/provinces/svay-rieng/svay-rieng-1.webp` | `khmer-map-book/geography/provinces/kmb-province-svay-rieng-01` | 1400×933 | 140.2 KiB | CC BY 3.0 | `skipped-existing` |
| 189 | `public/images/provinces/takeo/takeo-1.webp` | `khmer-map-book/geography/provinces/kmb-province-takeo-01` | 1369×1054 | 42.4 KiB | Public domain | `skipped-existing` |
| 190 | `public/images/provinces/takeo/takeo-2.webp` | `khmer-map-book/geography/provinces/kmb-province-takeo-02` | 1400×1050 | 276.6 KiB | CC BY-SA 3.0 | `skipped-existing` |
| 191 | `public/images/provinces/tboung-khmum/tboung-khmum-1.webp` | `khmer-map-book/geography/provinces/kmb-province-tboung-khmum-01` | 1400×1050 | 302.6 KiB | CC BY-SA 2.0 | `skipped-existing` |
| 192 | `public/images/landmarks/chambok-waterfalls/chambok-waterfalls-20101121.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-chambok-waterfalls-20101121` | 1920×1440 | 842.7 KiB | CC BY-SA 3.0 | `uploaded` |
| 193 | `public/images/landmarks/chau-say-tevoda/chau-say-tevoda-20250721.webp` | `khmer-map-book/heritage/temples/kmb-temple-chau-say-tevoda-20250721` | 1920×1440 | 897.0 KiB | CC BY 3.0 Poland | `uploaded` |
| 194 | `public/images/landmarks/keo-seima/keo-seima-20181128.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-keo-seima-20181128` | 1920×933 | 463.1 KiB | CC BY-SA 4.0 | `uploaded` |
| 195 | `public/images/landmarks/peam-krasaop/peam-krasaop-20110327.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-peam-krasaop-20110327` | 1920×1440 | 164.8 KiB | CC BY-SA 3.0 | `uploaded` |
| 196 | `public/images/landmarks/phimeanakas/phimeanakas-20120928.webp` | `khmer-map-book/heritage/temples/kmb-temple-phimeanakas-20120928` | 1280×1920 | 462.4 KiB | CC0 | `uploaded` |
| 197 | `public/images/landmarks/phnom-chhngok/phnom-chhngok-20120104.webp` | `khmer-map-book/heritage/temples/kmb-temple-phnom-chhngok-20120104` | 640×480 | 55.6 KiB | CC BY 2.0 | `uploaded` |
| 198 | `public/images/landmarks/phnom-hanchey/phnom-hanchey-20250328.webp` | `khmer-map-book/heritage/temples/kmb-temple-phnom-hanchey-20250328` | 1920×1362 | 626.0 KiB | CC BY 4.0 | `uploaded` |
| 199 | `public/images/landmarks/phnom-sorsia/phnom-sorsia-20191203.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-phnom-sorsia-20191203` | 1920×1280 | 715.3 KiB | CC BY-SA 4.0 | `uploaded` |
| 200 | `public/images/landmarks/preah-nimith-waterfall/preah-nimith-waterfall-20140107.webp` | `khmer-map-book/geography/landscapes/kmb-landscape-preah-nimith-waterfall-20140107` | 1920×1280 | 378.0 KiB | CC BY-SA 4.0 | `uploaded` |
| 201 | `public/images/landmarks/spean-praptos/spean-praptos-20231109.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-spean-praptos-20231109` | 1920×1440 | 662.8 KiB | CC0 | `uploaded` |
| 202 | `public/images/landmarks/ta-nei/ta-nei-20230811.webp` | `khmer-map-book/heritage/temples/kmb-temple-ta-nei-20230811` | 1200×675 | 421.3 KiB | CC0 | `uploaded` |
| 203 | `public/images/landmarks/ta-prohm/ta-prohm-20240721.webp` | `khmer-map-book/heritage/temples/kmb-temple-ta-prohm-20240721` | 1920×1280 | 796.5 KiB | CC BY-SA 4.0 | `uploaded` |
| 204 | `public/images/landmarks/thommanon/thommanon-20120930.webp` | `khmer-map-book/heritage/temples/kmb-temple-thommanon-20120930` | 1920×1280 | 430.4 KiB | CC0 | `uploaded` |
| 205 | `public/images/landmarks/wat-phnom/wat-phnom-20250719.webp` | `khmer-map-book/heritage/landmarks/kmb-landmark-wat-phnom-20250719` | 1920×1424 | 587.1 KiB | CC BY 3.0 Poland | `uploaded` |
| 206 | `public/images/provinces/battambang/battambang-20250418.webp` | `khmer-map-book/geography/provinces/kmb-province-battambang-20250418` | 1290×1060 | 248.6 KiB | CC BY 4.0 | `uploaded` |
| 207 | `public/images/provinces/phnom-penh/phnom-penh-20250719.webp` | `khmer-map-book/geography/provinces/kmb-province-phnom-penh-20250719` | 1920×1440 | 828.9 KiB | CC BY 3.0 Poland | `uploaded` |
| 208 | `public/images/provinces/siem-reap/siem-reap-20250721.webp` | `khmer-map-book/geography/provinces/kmb-province-siem-reap-20250721` | 1920×1440 | 668.0 KiB | CC BY 3.0 Poland | `uploaded` |
