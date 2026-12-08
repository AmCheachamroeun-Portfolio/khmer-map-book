# Asset Licenses & Attribution — Khmer Map Book

Khmer Map Book strictly enforces open-license verification across all geographic datasets, photographs, 3D models, and basemap tiles.

## 1. Photography (`public/images/manifest.json`)

- **Total Verified Photographs:** 137 unique authentic photographs (25/25 provinces; 55/65 landmarks).
- **Source:** Wikimedia Commons (individually filtered by MediaWiki API `extmetadata` to allow ONLY `CC0`, `Public Domain`, `CC BY` 2.0–4.0, `CC BY-SA` 2.0–4.0, and `GFDL`).
- **Modifications:** Resized and transcoded to responsive WebP (`full` ≤ 1400px, `thumb` ≤ 640px) via Sharp while preserving aspect ratios and natural colors.
- **Attribution in UI:** Every gallery thumbnail, Map Book hero caption, and fullscreen lightbox displays the photographer credit, license identifier, and clickable link to the original Wikimedia Commons file page.
- **Missing Photography Policy:** The 10 regional landmarks without a verified open-licensed Wikimedia Commons photograph display a transparent notice rather than reusing unrelated or AI-generated images.

## 2. Interactive 3D Heritage Models (`public/models/manifest.json`)

| Model ID | Title | Source Institution | License | Modifications |
| --- | --- | --- | --- | --- |
| `khmer-garuda-finial-12c` | Cambodian Bronze Garuda Finial (12th–13th Century CE, Angkor/Bayon Period) | Minneapolis Institute of Art (Accession #1780) via Wikimedia Commons | **CC0 1.0 Universal (Public Domain)** | Converted binary STL to glTF 2.0 `.glb`, welded duplicate vertices, computed smooth normals, centered/normalized scale, applied aged bronze PBR material |

**Accuracy Pledge:** No synthetic or AI-generated temple buildings are presented as authentic scans. Landmarks without a verified licensed 3D scan omit the 3D Viewer tab and present their authentic photography gallery instead.

## 3. Geographic Boundaries (`public/geo/manifest.json`)

- ADM0 & ADM1: geoBoundaries (`ODbL 1.0`) — Attribution: *geoBoundaries (William & Mary geoLab)*.
- ADM2: geoBoundaries (`CC BY 4.0`) — Attribution: *geoBoundaries (William & Mary geoLab)*.

## 4. Typography & Icons

- **Inter**, **Newsreader**, and **Noto Sans Khmer**: SIL Open Font License 1.1 (via Google Fonts).
- **Lucide React Icons**: ISC License.
