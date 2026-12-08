# Asset Licenses & Attribution — Khmer Map Book

Khmer Map Book strictly enforces open-license verification across all geographic datasets, photographs, archival imagery, museum plates, 360° panoramas, 3D models, and basemap tiles.

## 1. Core Atlas Photography (`public/images/manifest.json`)

- **Total Verified Photographs:** **173 unique authentic photographs** (25/25 provinces and landmarks, including Angkor Wat sunrise reflection hero `File:Angkor Wat at sunrise 3.jpg`, CC BY-SA 4.0).
- **Source:** Wikimedia Commons (individually filtered by MediaWiki API `extmetadata` to allow ONLY `CC0`, `Public Domain`, `CC BY` 2.0–4.0, `CC BY-SA` 2.0–4.0, and `GFDL`).
- **Modifications:** Resized and transcoded to responsive WebP (`full` ≤ 1400px, `thumb` ≤ 640px) via Sharp while preserving natural colors and aspect ratios.
- **Attribution in UI:** Every gallery thumbnail, Map Book hero caption, and fullscreen lightbox displays the photographer credit, license identifier, and clickable link to the original Wikimedia Commons file page.

## 2. Digital Heritage Museum Exhibition Plates (`src/data/generated/museum-media.json`)

- **Total Verified Artifacts:** **9 curated Cambodian heritage items** (1 interactive CC0 3D scan + 8 museum photographs stored in `public/images/museum/`).
- **Open-Access Institutions:** Cleveland Museum of Art (CC0 Open Access), Walters Art Museum (Public Domain), Brooklyn Museum (CC BY), Minneapolis Institute of Art (CC0), National Museum of Cambodia & EFEO via Wikimedia Commons (CC BY-SA / Public Domain).

## 3. Historical Archival Photographs (`src/data/generated/historical-media.json`)

- **Total Verified Archival Prints:** **4 authentic 1866–1900 photographs** stored in `public/images/historical/` powering 3 interactive "Then & Now" sliders:
  - Angkor Wat Western Facade (Émile Gsell, 1866 — Metropolitan Museum of Art, **CC0**).
  - Terrace of the Elephants (John Thomson, 1866 — Wellcome Collection, **CC BY 4.0**).
  - Royal Palace Original Wooden Throne Hall (c. 1900 — **Public Domain**).

## 4. 360° Cubemap Panorama (`public/images/panoramas/manifest.json`)

- **Central Market (Phsar Thmei), Phnom Penh (2022):** 6 verified **CC0 1.0** cubemap faces (`front`, `back`, `left`, `right`, `up`, `down`, 1024×1024 WebP each) from Wikimedia Commons rendered in Three.js (`PanoramaViewer`).
- **Accuracy Pledge:** The `360°` viewer tab appears strictly on landmarks with a verified open-licensed panorama.

## 5. Interactive 3D Heritage Models (`public/models/manifest.json`)

| Model ID | Title | Source Institution | License | Modifications |
| --- | --- | --- | --- | --- |
| `khmer-garuda-finial-12c` | Cambodian Bronze Garuda Finial (12th–13th Century CE, Angkor/Bayon Period) | Minneapolis Institute of Art (Accession #1780) via Wikimedia Commons | **CC0 1.0 Universal (Public Domain)** | Converted binary STL to glTF 2.0 `.glb`, welded duplicate vertices, computed smooth normals, centered/normalized scale, applied aged bronze PBR material |

## 6. Geographic Boundaries (`public/geo/manifest.json`)

- ADM0 & ADM1: geoBoundaries (`ODbL 1.0`) — Attribution: *geoBoundaries (William & Mary geoLab)*.
- ADM2: geoBoundaries (`CC BY 4.0`) — Attribution: *geoBoundaries (William & Mary geoLab)*.

## 7. Typography & Icons

- **Inter**, **Newsreader**, and **Noto Sans Khmer**: SIL Open Font License 1.1 (via Google Fonts).
- **Lucide React Icons**: ISC License.
