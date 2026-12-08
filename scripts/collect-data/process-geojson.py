#!/usr/bin/env python3
"""
Normalize and enrich geoBoundaries ADM0, ADM1 (25 administrative divisions),
and ADM2 (197 districts/municipalities/khans) for Khmer Map Book.

- Assigns canonical stable IDs, official Khmer names, ISO 3166-2:KH codes,
  NIS Cambodia 2024 Inter-Censal Population Survey Final Report figures, and areas.
- Spatially assigns every ADM2 district polygon to its parent ADM1 province
  using ray-casting point-in-polygon with fallback to nearest polygon boundary.
- Outputs lightweight metadata indices in src/data/generated/ for search & UI.
"""
import json
import math
import os
import re
import shutil

os.makedirs("scripts/collect-data/raw", exist_ok=True)
os.makedirs("src/data/generated", exist_ok=True)

# Move full high-res ADM0 out of public/ so it's only used for brand logo generation
full_adm0_pub = "public/geo/country/cambodia-adm0-full.geojson"
full_adm0_raw = "scripts/collect-data/raw/cambodia-adm0-full.geojson"
if os.path.exists(full_adm0_pub):
    shutil.move(full_adm0_pub, full_adm0_raw)

# Canonical 25 administrative divisions (24 provinces + Phnom Penh capital)
# Population: Cambodia Inter-Censal Population Survey (CIPS) 2024 Final Report,
# National Institute of Statistics (NIS), Ministry of Planning (published March 2025).
PROVINCE_META = {
    "banteay-meanchey": {
        "rawNames": ["Bantey Meanchey", "Banteay Meanchey"],
        "nameEn": "Banteay Meanchey",
        "nameKm": "បន្ទាយមានជ័យ",
        "isoCode": "KH-1",
        "capitalEn": "Serei Saophoan",
        "capitalKm": "សិរីសោភ័ណ",
        "region": "tonle-sap",
        "population2024": 898484,
        "population2019": 861883,
        "areaKm2": 6679,
    },
    "battambang": {
        "rawNames": ["Battambang"],
        "nameEn": "Battambang",
        "nameKm": "បាត់ដំបង",
        "isoCode": "KH-2",
        "capitalEn": "Battambang",
        "capitalKm": "បាត់ដំបង",
        "region": "tonle-sap",
        "population2024": 1132017,
        "population2019": 997169,
        "areaKm2": 11702,
    },
    "kampong-cham": {
        "rawNames": ["Kampong Cham"],
        "nameEn": "Kampong Cham",
        "nameKm": "កំពង់ចាម",
        "isoCode": "KH-3",
        "capitalEn": "Kampong Cham",
        "capitalKm": "កំពង់ចាម",
        "region": "plains",
        "population2024": 1062914,
        "population2019": 899791,
        "areaKm2": 4549,
    },
    "kampong-chhnang": {
        "rawNames": ["Kampong Chhnang"],
        "nameEn": "Kampong Chhnang",
        "nameKm": "កំពង់ឆ្នាំង",
        "isoCode": "KH-4",
        "capitalEn": "Kampong Chhnang",
        "capitalKm": "កំពង់ឆ្នាំង",
        "region": "tonle-sap",
        "population2024": 604895,
        "population2019": 527027,
        "areaKm2": 5521,
    },
    "kampong-speu": {
        "rawNames": ["Kampong Speu"],
        "nameEn": "Kampong Speu",
        "nameKm": "កំពង់ស្ពឺ",
        "isoCode": "KH-5",
        "capitalEn": "Chbar Mon",
        "capitalKm": "ច្បារមន",
        "region": "plateau-mountain",
        "population2024": 924175,
        "population2019": 877523,
        "areaKm2": 7017,
    },
    "kampong-thom": {
        "rawNames": ["Kampong Thom"],
        "nameEn": "Kampong Thom",
        "nameKm": "កំពង់ធំ",
        "isoCode": "KH-6",
        "capitalEn": "Stung Saen",
        "capitalKm": "ស្ទឹងសែន",
        "region": "tonle-sap",
        "population2024": 807254,
        "population2019": 681549,
        "areaKm2": 13814,
    },
    "kampot": {
        "rawNames": ["Kampot"],
        "nameEn": "Kampot",
        "nameKm": "កំពត",
        "isoCode": "KH-7",
        "capitalEn": "Kampot",
        "capitalKm": "កំពត",
        "region": "coastal",
        "population2024": 682987,
        "population2019": 593829,
        "areaKm2": 4873,
    },
    "kandal": {
        "rawNames": ["Kandal"],
        "nameEn": "Kandal",
        "nameKm": "កណ្តាល",
        "isoCode": "KH-8",
        "capitalEn": "Ta Khmau",
        "capitalKm": "តាខ្មៅ",
        "region": "plains",
        "population2024": 1352198,
        "population2019": 1201581,
        "areaKm2": 3179,
    },
    "kep": {
        "rawNames": ["Kep"],
        "nameEn": "Kep",
        "nameKm": "កែប",
        "isoCode": "KH-23",
        "capitalEn": "Kep",
        "capitalKm": "កែប",
        "region": "coastal",
        "population2024": 48772,
        "population2019": 42665,
        "areaKm2": 336,
    },
    "koh-kong": {
        "rawNames": ["Koh Kong"],
        "nameEn": "Koh Kong",
        "nameKm": "កោះកុង",
        "isoCode": "KH-9",
        "capitalEn": "Khemarak Phoumin",
        "capitalKm": "ខេមរភូមិន្ទ",
        "region": "coastal",
        "population2024": 140962,
        "population2019": 125902,
        "areaKm2": 10090,
    },
    "kratie": {
        "rawNames": ["Kratie", "Kratié"],
        "nameEn": "Kratie",
        "nameKm": "ក្រចេះ",
        "isoCode": "KH-10",
        "capitalEn": "Kratie",
        "capitalKm": "ក្រចេះ",
        "region": "plateau-mountain",
        "population2024": 441078,
        "population2019": 374755,
        "areaKm2": 11094,
    },
    "mondulkiri": {
        "rawNames": ["Mondulkiri"],
        "nameEn": "Mondulkiri",
        "nameKm": "មណ្ឌលគិរី",
        "isoCode": "KH-11",
        "capitalEn": "Senmonorom",
        "capitalKm": "សែនមនោរម្យ",
        "region": "plateau-mountain",
        "population2024": 93657,
        "population2019": 92213,
        "areaKm2": 14288,
    },
    "oddar-meanchey": {
        "rawNames": ["Oddar Meanchey"],
        "nameEn": "Oddar Meanchey",
        "nameKm": "ឧត្តរមានជ័យ",
        "isoCode": "KH-22",
        "capitalEn": "Samraong",
        "capitalKm": "សំរោង",
        "region": "tonle-sap",
        "population2024": 267703,
        "population2019": 261252,
        "areaKm2": 6158,
    },
    "pailin": {
        "rawNames": ["Pailin"],
        "nameEn": "Pailin",
        "nameKm": "ប៉ៃលិន",
        "isoCode": "KH-24",
        "capitalEn": "Pailin",
        "capitalKm": "ប៉ៃលិន",
        "region": "tonle-sap",
        "population2024": 79445,
        "population2019": 75112,
        "areaKm2": 803,
    },
    "phnom-penh": {
        "rawNames": ["Phnom Penh"],
        "nameEn": "Phnom Penh",
        "nameKm": "ភ្នំពេញ",
        "isoCode": "KH-12",
        "capitalEn": "Phnom Penh",
        "capitalKm": "ភ្នំពេញ",
        "region": "plains",
        "population2024": 2352851,
        "population2019": 2281951,
        "areaKm2": 679,
    },
    "preah-sihanouk": {
        "rawNames": ["Preah Sihanouk"],
        "nameEn": "Preah Sihanouk",
        "nameKm": "ព្រះសីហនុ",
        "isoCode": "KH-18",
        "capitalEn": "Sihanoukville",
        "capitalKm": "ក្រុងព្រះសីហនុ",
        "region": "coastal",
        "population2024": 234702,
        "population2019": 310072,
        "areaKm2": 1938,
    },
    "preah-vihear": {
        "rawNames": ["Preah Vihear"],
        "nameEn": "Preah Vihear",
        "nameKm": "ព្រះវិហារ",
        "isoCode": "KH-13",
        "capitalEn": "Preah Vihear",
        "capitalKm": "ព្រះវិហារ",
        "region": "plateau-mountain",
        "population2024": 249973,
        "population2019": 254827,
        "areaKm2": 13788,
    },
    "prey-veng": {
        "rawNames": ["Prey Veng"],
        "nameEn": "Prey Veng",
        "nameKm": "ព្រៃវែង",
        "isoCode": "KH-14",
        "capitalEn": "Prey Veng",
        "capitalKm": "ព្រៃវែង",
        "region": "plains",
        "population2024": 1277867,
        "population2019": 1057720,
        "areaKm2": 4883,
    },
    "pursat": {
        "rawNames": ["Pursat"],
        "nameEn": "Pursat",
        "nameKm": "ពោធិ៍សាត់",
        "isoCode": "KH-15",
        "capitalEn": "Pursat",
        "capitalKm": "ពោធិ៍សាត់",
        "region": "tonle-sap",
        "population2024": 516072,
        "population2019": 419952,
        "areaKm2": 12692,
    },
    "ratanakiri": {
        "rawNames": ["Ratanakiri Province", "Ratanakiri"],
        "nameEn": "Ratanakiri",
        "nameKm": "រតនគិរី",
        "isoCode": "KH-16",
        "capitalEn": "Banlung",
        "capitalKm": "បានលុង",
        "region": "plateau-mountain",
        "population2024": 235852,
        "population2019": 217453,
        "areaKm2": 10782,
    },
    "siem-reap": {
        "rawNames": ["Siem Reap"],
        "nameEn": "Siem Reap",
        "nameKm": "សៀមរាប",
        "isoCode": "KH-17",
        "capitalEn": "Siem Reap",
        "capitalKm": "សៀមរាប",
        "region": "tonle-sap",
        "population2024": 1099825,
        "population2019": 1014234,
        "areaKm2": 10299,
    },
    "stung-treng": {
        "rawNames": ["Stung Treng"],
        "nameEn": "Stung Treng",
        "nameKm": "ស្ទឹងត្រែង",
        "isoCode": "KH-19",
        "capitalEn": "Stung Treng",
        "capitalKm": "ស្ទឹងត្រែង",
        "region": "plateau-mountain",
        "population2024": 176488,
        "population2019": 165710,
        "areaKm2": 11092,
    },
    "svay-rieng": {
        "rawNames": ["Svay Rieng"],
        "nameEn": "Svay Rieng",
        "nameKm": "ស្វាយរៀង",
        "isoCode": "KH-20",
        "capitalEn": "Svay Rieng",
        "capitalKm": "ស្វាយរៀង",
        "region": "plains",
        "population2024": 613159,
        "population2019": 525632,
        "areaKm2": 2966,
    },
    "takeo": {
        "rawNames": ["Takeo", "Takéo"],
        "nameEn": "Takeo",
        "nameKm": "តាកែវ",
        "isoCode": "KH-21",
        "capitalEn": "Doun Kaev",
        "capitalKm": "ដូនកែវ",
        "region": "plains",
        "population2024": 1097243,
        "population2019": 900914,
        "areaKm2": 3563,
    },
    "tboung-khmum": {
        "rawNames": ["Tbong Khmum", "Tboung Khmum"],
        "nameEn": "Tboung Khmum",
        "nameKm": "ត្បូងឃ្មុំ",
        "isoCode": "KH-25",
        "capitalEn": "Suong",
        "capitalKm": "សួង",
        "region": "plains",
        "population2024": 889970,
        "population2019": 763735,
        "areaKm2": 5250,
    },
}

RAW_TO_ID = {}
for pid, meta in PROVINCE_META.items():
    for rn in meta["rawNames"]:
        RAW_TO_ID[rn.lower()] = pid


def iter_rings(geom):
    if geom["type"] == "Polygon":
        yield geom["coordinates"][0]
    elif geom["type"] == "MultiPolygon":
        for poly in geom["coordinates"]:
            yield poly[0]


def ring_area_and_centroid(ring):
    area = 0.0
    cx = 0.0
    cy = 0.0
    n = len(ring)
    if n < 3:
        return 0.0, ring[0][0], ring[0][1]
    for i in range(n - 1):
        x0, y0 = ring[i][0], ring[i][1]
        x1, y1 = ring[i + 1][0], ring[i + 1][1]
        cross = x0 * y1 - x1 * y0
        area += cross
        cx += (x0 + x1) * cross
        cy += (y0 + y1) * cross
    area *= 0.5
    if abs(area) < 1e-12:
        xs = [p[0] for p in ring]
        ys = [p[1] for p in ring]
        return 0.0, sum(xs) / len(xs), sum(ys) / len(ys)
    return abs(area), cx / (6.0 * area), cy / (6.0 * area)


def compute_geom_stats(geom):
    min_x, min_y, max_x, max_y = 999, 999, -999, -999
    best_area = -1.0
    best_centroid = (104.9, 12.5)
    for ring in iter_rings(geom):
        for pt in ring:
            x, y = pt[0], pt[1]
            if x < min_x: min_x = x
            if x > max_x: max_x = x
            if y < min_y: min_y = y
            if y > max_y: max_y = y
        a, cx, cy = ring_area_and_centroid(ring)
        if a > best_area:
            best_area = a
            best_centroid = (cx, cy)
    # Verify centroid is inside polygon; if not, sample interior point
    if not point_in_geom(best_centroid[0], best_centroid[1], geom):
        best_centroid = ((min_x + max_x) / 2.0, (min_y + max_y) / 2.0)
    return (
        [round(best_centroid[0], 5), round(best_centroid[1], 5)],
        [round(min_x, 5), round(min_y, 5), round(max_x, 5), round(max_y, 5)],
    )


def point_in_ring(x, y, ring):
    inside = False
    n = len(ring)
    j = n - 1
    for i in range(n):
        xi, yi = ring[i][0], ring[i][1]
        xj, yj = ring[j][0], ring[j][1]
        if ((yi > y) != (yj > y)) and (x < (xj - xi) * (y - yi) / (yj - yi + 1e-15) + xi):
            inside = not inside
        j = i
    return inside


def point_in_geom(x, y, geom):
    if geom["type"] == "Polygon":
        if not point_in_ring(x, y, geom["coordinates"][0]):
            return False
        for hole in geom["coordinates"][1:]:
            if point_in_ring(x, y, hole):
                return False
        return True
    elif geom["type"] == "MultiPolygon":
        for poly in geom["coordinates"]:
            if point_in_ring(x, y, poly[0]):
                in_hole = any(point_in_ring(x, y, h) for h in poly[1:])
                if not in_hole:
                    return True
        return False
    return False


def slugify(text):
    s = text.lower().strip()
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return s.strip("-")


def round_coords(coords, decimals=5):
    if isinstance(coords[0], (int, float)):
        return [round(coords[0], decimals), round(coords[1], decimals)]
    return [round_coords(c, decimals) for c in coords]


# 1. Process ADM1 (25 administrative areas)
adm1_path = "public/geo/provinces/cambodia-adm1.geojson"
with open(adm1_path, "r", encoding="utf-8") as f:
    adm1 = json.load(f)

province_geo_meta = {}
adm1_lookup = []

for feat in adm1["features"]:
    raw_name = feat["properties"].get("shapeName", "").strip()
    pid = RAW_TO_ID.get(raw_name.lower())
    if not pid:
        raise ValueError(f"Unmapped ADM1 shapeName: {raw_name}")
    meta = PROVINCE_META[pid]
    feat["geometry"]["coordinates"] = round_coords(feat["geometry"]["coordinates"], 5)
    centroid, bbox = compute_geom_stats(feat["geometry"])
    density = round(meta["population2024"] / meta["areaKm2"], 1)

    feat["id"] = pid
    feat["properties"] = {
        "provinceId": pid,
        "nameEn": meta["nameEn"],
        "nameKm": meta["nameKm"],
        "isoCode": meta["isoCode"],
        "capitalEn": meta["capitalEn"],
        "capitalKm": meta["capitalKm"],
        "region": meta["region"],
        "population": meta["population2024"],
        "population2019": meta["population2019"],
        "populationYear": 2024,
        "areaKm2": meta["areaKm2"],
        "populationDensity": density,
        "shapeID": feat["properties"].get("shapeID", ""),
    }
    province_geo_meta[pid] = {
        "provinceId": pid,
        "centroid": centroid,
        "bbox": bbox,
        "districtCount": 0,
    }
    adm1_lookup.append((pid, feat["geometry"], centroid, bbox))

assert len(province_geo_meta) == 25, f"Expected 25 provinces, got {len(province_geo_meta)}"

with open(adm1_path, "w", encoding="utf-8") as f:
    json.dump(adm1, f, separators=(",", ":"), ensure_ascii=False)
print(f"Normalized ADM1: 25 provinces ({os.path.getsize(adm1_path)/1024:.1f} KB)")

# 2. Process ADM0
adm0_path = "public/geo/country/cambodia-adm0.geojson"
with open(adm0_path, "r", encoding="utf-8") as f:
    adm0 = json.load(f)
for feat in adm0["features"]:
    feat["geometry"]["coordinates"] = round_coords(feat["geometry"]["coordinates"], 5)
    feat["properties"]["nameEn"] = "Cambodia"
    feat["properties"]["nameKm"] = "ព្រះរាជាណាចក្រកម្ពុជា"
with open(adm0_path, "w", encoding="utf-8") as f:
    json.dump(adm0, f, separators=(",", ":"), ensure_ascii=False)
print(f"Normalized ADM0 ({os.path.getsize(adm0_path)/1024:.1f} KB)")

# 3. Process ADM2 (197 districts) and spatially match each to its parent province
adm2_path = "public/geo/districts/cambodia-adm2.geojson"
with open(adm2_path, "r", encoding="utf-8") as f:
    adm2 = json.load(f)

districts_index = []
used_ids = set()
unmatched = 0

for feat in adm2["features"]:
    raw_name = feat["properties"].get("shapeName", "").strip()
    feat["geometry"]["coordinates"] = round_coords(feat["geometry"]["coordinates"], 4)
    centroid, bbox = compute_geom_stats(feat["geometry"])
    cx, cy = centroid

    # Find parent province via point-in-polygon
    parent_pid = None
    for pid, pgeom, pcent, pbbox in adm1_lookup:
        if pbbox[0] <= cx <= pbbox[2] and pbbox[1] <= cy <= pbbox[3]:
            if point_in_geom(cx, cy, pgeom):
                parent_pid = pid
                break

    # Fallback: test ring vertices inside ADM1 polygons
    if not parent_pid:
        votes = {}
        for ring in iter_rings(feat["geometry"]):
            step = max(1, len(ring) // 12)
            for pt in ring[::step]:
                for pid, pgeom, _, pbbox in adm1_lookup:
                    if pbbox[0] <= pt[0] <= pbbox[2] and pbbox[1] <= pt[1] <= pbbox[3]:
                        if point_in_geom(pt[0], pt[1], pgeom):
                            votes[pid] = votes.get(pid, 0) + 1
                            break
        if votes:
            parent_pid = max(votes.items(), key=lambda kv: kv[1])[0]

    # Final fallback: nearest province centroid
    if not parent_pid:
        unmatched += 1
        parent_pid = min(
            adm1_lookup,
            key=lambda item: math.hypot(item[2][0] - cx, item[2][1] - cy),
        )[0]

    pmeta = PROVINCE_META[parent_pid]
    base_id = f"{parent_pid}--{slugify(raw_name)}"
    did = base_id
    suffix = 2
    while did in used_ids:
        did = f"{base_id}-{suffix}"
        suffix += 1
    used_ids.add(did)

    # Determine administrative type (Khan in Phnom Penh, Municipality/Krong, or District/Srok)
    if parent_pid == "phnom-penh":
        admin_type = "khan"
    elif "krong" in raw_name.lower() or raw_name.lower() == pmeta["capitalEn"].lower():
        admin_type = "municipality"
    else:
        admin_type = "district"

    feat["id"] = did
    feat["properties"] = {
        "districtId": did,
        "nameEn": raw_name,
        "provinceId": parent_pid,
        "provinceNameEn": pmeta["nameEn"],
        "provinceNameKm": pmeta["nameKm"],
        "adminType": admin_type,
        "shapeID": feat["properties"].get("shapeID", ""),
    }

    province_geo_meta[parent_pid]["districtCount"] += 1
    districts_index.append({
        "id": did,
        "nameEn": raw_name,
        "provinceId": parent_pid,
        "provinceNameEn": pmeta["nameEn"],
        "provinceNameKm": pmeta["nameKm"],
        "adminType": admin_type,
        "centroid": centroid,
        "bbox": bbox,
        "shapeId": feat["properties"]["shapeID"],
    })

districts_index.sort(key=lambda d: (d["provinceId"], d["nameEn"]))

with open(adm2_path, "w", encoding="utf-8") as f:
    json.dump(adm2, f, separators=(",", ":"), ensure_ascii=False)

with open("src/data/generated/province-geo-meta.json", "w", encoding="utf-8") as f:
    json.dump(province_geo_meta, f, indent=2, ensure_ascii=False)

with open("src/data/generated/districts.json", "w", encoding="utf-8") as f:
    json.dump(districts_index, f, indent=2, ensure_ascii=False)

print(f"Normalized ADM2: {len(districts_index)} districts (fallback nearest: {unmatched}, size: {os.path.getsize(adm2_path)/1024:.1f} KB)")
for pid, gm in sorted(province_geo_meta.items()):
    print(f"  {pid:20s}: {gm['districtCount']:2d} districts | centroid={gm['centroid']}")
