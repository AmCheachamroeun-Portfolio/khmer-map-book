# Manual Tasks & Optional Enhancements — Khmer Map Book

The core Khmer Map Book application works completely out of the box with **zero API keys, zero accounts, and zero paid infrastructure**. The optional tasks below document how to expand external media or upgrade commercial map tile tiers in the future.

## 1. Adding Additional Licensed 3D Temple Laser Scans (Optional)

High-resolution architectural laser scans of Angkorian monuments (e.g., **Angkor Wat Western Causeway** and **Banteay Kdei** on [OpenHeritage3D](https://openheritage3d.org/) by CyArk under CC BY-NC-SA, and downloadable CC-BY models on [Sketchfab](https://sketchfab.com/)) require a free user account login to download, so they could not be fetched automatically without authentication.

To add a downloaded `.glb` scan with zero code changes:
1. Convert/compress to `.glb` (ideally < 5 MB using `gltf-transform` or Blender) and place in `public/models/<model-id>.glb`.
2. Add its entry (provenance, license, camera `viewpoints`, and `annotations`) to `public/models/manifest.json`.
3. Set `modelId: '<model-id>'` on the matching landmark in `src/data/landmarks-temples.ts` and re-run `pnpm validate:data`.

## 2. Adding Verified Photography for the 10 Remaining Regional Landmarks (Optional)

All 25 provinces (`25/25`) and 55 of 65 landmarks currently have verified open-licensed Wikimedia Commons photography (`137` unique WebP images). The remaining 10 regional landmarks (`phnom-chhngok`, `tatai-waterfall`, `koh-dach`, `ba-phnom`, `preah-nimith-waterfall`, `kampong-chhnang-villages`, `kampot-riverfront`, `phnom-1500`, `prey-bassac`, `memot-earthworks`) display an honest empty-photo notice because no verified open-licensed Wikimedia Commons file matched their exact query. You can contribute CC-licensed photos to Wikimedia Commons and re-run `node scripts/optimize-images/fetch-photos.mjs`.

## 3. Commercial / High-Traffic Map Tile Upgrades (Optional)

OpenFreeMap, CARTO, Esri World Imagery, and AWS Terrarium are free for portfolio and educational usage with attribution. For high-traffic commercial deployments, register for a custom vector/satellite provider key (e.g. MapTiler or Stadia Maps) and configure `.env.local` using `.env.example`.

## 4. Optional Gemini AI Cultural Guide (Future Phase)

Not enabled in the core build to avoid exposing API keys or introducing unnecessary backend infrastructure. If desired later, deploy a thin Vercel Serverless Function using `@google/genai` grounded strictly on `src/data/` JSON exports while keeping all authoritative historical records immutable.
