#!/usr/bin/env python3
"""
Fetch authoritative Cambodia administrative boundary datasets (ADM0, ADM1, ADM2)
from geoBoundaries (https://www.geoboundaries.org/ - CC BY 4.0) and inspect them.
"""
import json
import os
import urllib.request
from datetime import date

OUT_DIR = "public/geo"
os.makedirs(f"{OUT_DIR}/country", exist_ok=True)
os.makedirs(f"{OUT_DIR}/provinces", exist_ok=True)
os.makedirs(f"{OUT_DIR}/districts", exist_ok=True)

ENDPOINTS = {
    "ADM0": ("https://www.geoboundaries.org/api/current/gbOpen/KHM/ADM0/", f"{OUT_DIR}/country/cambodia-adm0.geojson"),
    "ADM1": ("https://www.geoboundaries.org/api/current/gbOpen/KHM/ADM1/", f"{OUT_DIR}/provinces/cambodia-adm1.geojson"),
    "ADM2": ("https://www.geoboundaries.org/api/current/gbOpen/KHM/ADM2/", f"{OUT_DIR}/districts/cambodia-adm2.geojson"),
}

manifest = {
    "retrievedAt": str(date.today()),
    "datasets": [],
}

for level, (api_url, out_path) in ENDPOINTS.items():
    print(f"Fetching metadata for {level}: {api_url}")
    req = urllib.request.Request(api_url, headers={"User-Agent": "KhmerMapBook/1.0"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        meta = json.loads(resp.read().decode("utf-8"))

    # Prefer simplified geometry for web performance if available, otherwise standard
    gj_url = meta.get("simplifiedGeometryGeoJSON") or meta.get("gjDownloadURL")
    full_url = meta.get("gjDownloadURL")
    print(f"  boundaryID: {meta.get('boundaryID')}, license: {meta.get('boundaryLicense')}")
    print(f"  downloading: {gj_url}")

    req2 = urllib.request.Request(gj_url, headers={"User-Agent": "KhmerMapBook/1.0"})
    with urllib.request.urlopen(req2, timeout=60) as resp2:
        raw = resp2.read()

    data = json.loads(raw.decode("utf-8"))
    features = data.get("features", [])
    print(f"  features count: {len(features)}, size: {len(raw)/1024:.1f} KB")

    with open(out_path, "wb") as f:
        f.write(raw)

    # Also save full ADM0 separately for high-precision logo derivation
    if level == "ADM0" and full_url and full_url != gj_url:
        req3 = urllib.request.Request(full_url, headers={"User-Agent": "KhmerMapBook/1.0"})
        with urllib.request.urlopen(req3, timeout=60) as resp3:
            raw_full = resp3.read()
        with open(f"{OUT_DIR}/country/cambodia-adm0-full.geojson", "wb") as f:
            f.write(raw_full)
        print(f"  saved full ADM0: {len(raw_full)/1024:.1f} KB")

    sample_props = features[0]["properties"] if features else {}
    print(f"  sample properties: {sample_props}")
    if level == "ADM1":
        names = sorted([ft["properties"].get("shapeName", "") for ft in features])
        print(f"  ADM1 names ({len(names)}): {names}")

    manifest["datasets"].append({
        "id": f"cambodia-{level.lower()}",
        "level": level,
        "path": "/" + out_path.replace("public/", ""),
        "featureCount": len(features),
        "fileSizeBytes": len(raw),
        "sourceOrganization": "geoBoundaries (William & Mary geoLab)",
        "boundaryID": meta.get("boundaryID"),
        "boundaryCanonical": meta.get("boundaryCanonical"),
        "boundaryYear": meta.get("boundaryYearRepresented"),
        "sourceDataUpdateDate": meta.get("sourceDataUpdateDate"),
        "apiUrl": api_url,
        "downloadUrl": gj_url,
        "license": meta.get("boundaryLicense", "CC BY 4.0"),
        "licenseSource": meta.get("licenseSource"),
        "originalSource": meta.get("boundarySource"),
        "retrievedAt": str(date.today()),
    })

with open(f"{OUT_DIR}/manifest.json", "w", encoding="utf-8") as f:
    json.dump(manifest, f, indent=2, ensure_ascii=False)

print("Done! Saved geoBoundaries datasets and manifest.")
