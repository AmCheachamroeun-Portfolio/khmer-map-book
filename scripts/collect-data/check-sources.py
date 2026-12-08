#!/usr/bin/env python3
"""
Inspect Wikipedia's 2019 Cambodia Census table (NIS Final Results) and check
open-licensed 3D models on Wikimedia Commons and Sketchfab.
"""
import json
import urllib.parse
import urllib.request

UA = {"User-Agent": "KhmerMapBook/1.0 (https://github.com/khmer-map-book)"}

def fetch_json(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.loads(r.read().decode("utf-8"))

# 1. Check Wikipedia Provinces of Cambodia wikitext for 2019 census table
print("=== 1. Wikipedia Provinces of Cambodia (2019 Census) ===")
wp_url = "https://en.wikipedia.org/w/api.php?action=parse&page=Provinces_of_Cambodia&prop=wikitext&format=json"
try:
    wp = fetch_json(wp_url)
    wt = wp["parse"]["wikitext"]["*"]
    # Extract the table lines containing KH-
    for line in wt.splitlines():
        if "KH-" in line or "Total" in line or "15,552,211" in line or "Banteay Meanchey" in line or "Siem Reap" in line or "Phnom Penh" in line:
            if len(line) < 250:
                print(" ", line)
except Exception as e:
    print("Wikipedia error:", e)

# 2. Check Wikimedia Commons for 3D models of Cambodia / Angkor / Khmer
print("\n=== 2. Wikimedia Commons 3D models (.stl / .glb / .gltf) ===")
for q in ["Angkor", "Khmer", "Cambodia", "Bayon"]:
    params = urllib.parse.urlencode({
        "action": "query",
        "list": "search",
        "srsearch": f"{q} filetype:3d",
        "srnamespace": 6,
        "srlimit": 10,
        "format": "json",
    })
    try:
        res = fetch_json(f"https://commons.wikimedia.org/w/api.php?{params}")
        hits = res.get("query", {}).get("search", [])
        if hits:
            print(f"  Query '{q}': {[h['title'] for h in hits]}")
    except Exception as e:
        print(f"  Wikimedia error ({q}):", e)

# 3. Check Sketchfab public search API for downloadable CC models of Angkor/Cambodia
print("\n=== 3. Sketchfab Public Search (downloadable CC models) ===")
for q in ["Angkor Wat", "Bayon temple", "Banteay Srei", "Khmer temple"]:
    params = urllib.parse.urlencode({
        "type": "models",
        "q": q,
        "downloadable": "true",
        "count": 5,
    })
    try:
        res = fetch_json(f"https://api.sketchfab.com/v3/search?{params}")
        for m in res.get("results", []):
            lic = (m.get("license") or {}).get("slug", "unknown")
            print(f"  [{q}] {m.get('name')} | uid={m.get('uid')} | license={lic} | faces={m.get('faceCount')} | user={m.get('user',{}).get('displayName')}")
    except Exception as e:
        print(f"  Sketchfab error ({q}):", e)
