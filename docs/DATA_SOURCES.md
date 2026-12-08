# Data Sources & Provenance — Khmer Map Book

Every geographic boundary, demographic figure, historical summary, photograph, and 3D heritage scan in Khmer Map Book is traceable to an authoritative, publicly verifiable source. Machine-readable provenance manifests are maintained at:

- `public/geo/manifest.json` (Geographic boundaries)
- `public/images/manifest.json` (137 authentic photographs)
- `public/models/manifest.json` (Licensed 3D heritage scans)
- `public/sources-manifest.json` (Content & statistical references)

## Geographic Boundaries

| Dataset | Scope | Feature Count | Organization | License | File |
| --- | --- | --- | --- | --- | --- |
| Cambodia ADM0 | National border | 1 | geoBoundaries (William & Mary geoLab) | ODbL 1.0 | `public/geo/country/cambodia-adm0.geojson` |
| Cambodia ADM1 | 24 Provinces + Phnom Penh | 25 | geoBoundaries (William & Mary geoLab) | ODbL 1.0 | `public/geo/provinces/cambodia-adm1.geojson` |
| Cambodia ADM2 | Districts, Municipalities & Khans | 197 | geoBoundaries (William & Mary geoLab) | CC BY 4.0 | `public/geo/districts/cambodia-adm2.geojson` |

All ADM2 districts were spatially assigned to their exact parent ADM1 province via point-in-polygon validation (`scripts/collect-data/process-geojson.py`, zero fallback mismatches).

## Demographic & Statistical Sources

1. **Cambodia Inter-Censal Population Survey (CIPS) 2024 Final Report** — National Institute of Statistics (NIS), Ministry of Planning, Kingdom of Cambodia (published March 2025 via UNFPA Cambodia). Used for 2024 provincial population totals and population density calculations.
2. **General Population Census of the Kingdom of Cambodia 2019 (Final Report)** — National Institute of Statistics (NIS), Ministry of Planning (October 2020; national de facto total: `15,552,211`). Recorded alongside 2024 survey figures so users can distinguish official census counts from inter-censal survey figures.
3. **District-level demographics:** Intentionally omitted where uniformly verified 2024 district statistics were not available; never fabricated.

## Historical, Temple & Cultural Sources

- **UNESCO World Heritage Centre:** Angkor (Ref. 668), Temple of Preah Vihear (Ref. 1224), Temple Zone of Sambor Prei Kuk (Ref. 1532), Koh Ker (Ref. 1667), and Cambodia Tentative Lists (Banteay Chhmar, Phnom Kulen, Beng Mealea, Angkor Borei & Phnom Da, Oudong, Phnom Chisor).
- **APSARA National Authority:** Conservation, architecture, and temple management records across the Angkor Archaeological Park.
- **Ministry of Environment (Cambodia) & Open Development Cambodia (ODC):** Protected areas, national parks, wildlife sanctuaries, Ramsar wetlands, and provincial geographic profiles.
