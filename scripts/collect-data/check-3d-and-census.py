#!/usr/bin/env python3
"""
1. Parse the exact 2019 Census table from Wikipedia 'Provinces of Cambodia'.
2. Search Wikimedia Commons for authentic CC0/CC-BY 3D scans of Khmer/Cambodian heritage.
"""
import json
import re
import urllib.parse
import urllib.request

UA = {"User-Agent": "KhmerMapBook/1.0 (https://github.com/khmer-map-book)"}

def fetch_json(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.loads(r.read().decode("utf-8"))

print("=== 1. Wikimedia Commons 3D models (Khmer / Cambodia / Angkor / Bayon) ===")
seen = set()
for q in ["Khmer", "Cambodia", "Angkor", "Bayon", "Cambodian"]:
    params = urllib.parse.urlencode({
        "action": "query",
        "list": "search",
        "srsearch": f"{q} filetype:3d",
        "srnamespace": 6,
        "srlimit": 20,
        "format": "json",
    })
    res = fetch_json(f"https://commons.wikimedia.org/w/api.php?{params}")
    for h in res.get("query", {}).get("search", []):
        title = h["title"]
        if title not in seen:
            seen.add(title)
            # Fetch imageinfo + extmetadata for license & download URL
            p2 = urllib.parse.urlencode({
                "action": "query",
                "titles": title,
                "prop": "imageinfo",
                "iiprop": "url|size|extmetadata",
                "format": "json",
            })
            info = fetch_json(f"https://commons.wikimedia.org/w/api.php?{p2}")
            pages = info.get("query", {}).get("pages", {})
            for page in pages.values():
                ii = (page.get("imageinfo") or [{}])[0]
                meta = ii.get("extmetadata", {})
                lic = meta.get("LicenseShortName", {}).get("value", "unknown")
                artist = re.sub(r"<[^>]+>", "", meta.get("Artist", {}).get("value", "unknown")).strip()
                print(f"  * {title}")
                print(f"    size={ii.get('size',0)/1024:.1f}KB | license={lic} | artist={artist[:80]}")
                print(f"    url={ii.get('url')}")

print("\n=== 2. Wikipedia Provinces of Cambodia Table ===")
wp_url = "https://en.wikipedia.org/w/api.php?action=parse&page=Provinces_of_Cambodia&prop=wikitext&format=json"
wp = fetch_json(wp_url)
wt = wp["parse"]["wikitext"]["*"]
# Find the wikitable
m = re.search(r"\{\|\s*class=\"wikitable[^\n]*\n(.*?)\n\|\}", wt, re.S)
if m:
    rows = m.group(1).split("|-")
    for row in rows:
        cells = [c.strip() for c in row.split("\n|") if c.strip()]
        if any("KH-" in c for c in cells):
            cleaned = [re.sub(r"\[\[[^\]|]+\|([^\]]+)\]\]|\[\[([^\]]+)\]\]|\{\{[^}]+\}\}|<ref[^>]*>.*?</ref>|<ref[^/]*/>|style=\"[^\"]+\"\s*\|", r"\1\2", c).strip() for c in cells]
            print("  ROW:", " | ".join(cleaned[:9]))
