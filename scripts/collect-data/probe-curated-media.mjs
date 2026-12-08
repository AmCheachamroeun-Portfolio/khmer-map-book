#!/usr/bin/env node
/**
 * Targeted Wikimedia Commons category & phrase search for:
 * 1. Historical Public Domain photos of Angkor / Phnom Penh (Then & Now)
 * 2. Authentic Khmer sculptures/bronzes/inscriptions (Digital Heritage Museum)
 * 3. True 2:1 equirectangular 360 panoramas of Cambodia
 * 4. Iconic Angkor Wat reflection & Siem Reap cover photos
 */

const UA = 'KhmerMapBook/1.0 (https://github.com/khmer-map-book; educational digital atlas)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) return {};
  return res.json();
}

async function search(srsearch, limit = 8) {
  const p = new URLSearchParams({
    action: 'query',
    list: 'search',
    srsearch: `${srsearch} filetype:bitmap`,
    srnamespace: '6',
    srlimit: String(limit),
    format: 'json',
  });
  const d = await fetchJson(`https://commons.wikimedia.org/w/api.php?${p}`);
  return (d.query?.search ?? []).map((x) => x.title);
}

async function catMembers(category, limit = 15) {
  const p = new URLSearchParams({
    action: 'query',
    list: 'categorymembers',
    cmtitle: `Category:${category}`,
    cmtype: 'file',
    cmlimit: String(limit),
    format: 'json',
  });
  const d = await fetchJson(`https://commons.wikimedia.org/w/api.php?${p}`);
  return (d.query?.categorymembers ?? []).map((x) => x.title);
}

async function inspect(label, titles) {
  if (!titles.length) {
    console.log(`\n[${label}] (0 results)`);
    return;
  }
  const p = new URLSearchParams({
    action: 'query',
    titles: titles.slice(0, 20).join('|'),
    prop: 'imageinfo',
    iiprop: 'url|size|mime|extmetadata',
    format: 'json',
  });
  const d = await fetchJson(`https://commons.wikimedia.org/w/api.php?${p}`);
  console.log(`\n[${label}]`);
  for (const pg of Object.values(d.query?.pages ?? {})) {
    const ii = pg.imageinfo?.[0];
    if (!ii || ii.width < 600) continue;
    const m = ii.extmetadata ?? {};
    const lic = (m.LicenseShortName?.value || '').replace(/<[^>]+>/g, '').trim();
    const dt = (m.DateTimeOriginal?.value || '').replace(/<[^>]+>/g, '').trim().slice(0, 28);
    const ratio = (ii.width / Math.max(1, ii.height)).toFixed(2);
    console.log(`  * ${pg.title} | ${ii.width}x${ii.height} (r=${ratio}) | ${lic} | ${dt}`);
  }
  await sleep(300);
}

// 1. Historical Archival Photos
await inspect('HIST: Angkor Wat Gsell/Thomson/Old', [
  ...(await search('"Angkor Wat" "Emile Gsell"', 5)),
  ...(await search('"Angkor Wat" "John Thomson"', 5)),
  ...(await catMembers('Old photographs of Angkor Wat', 8)),
]);
await inspect('HIST: Bayon Old', [
  ...(await search('"Bayon" "Emile Gsell"', 5)),
  ...(await search('"Bayon" 1900 Angkor', 5)),
  ...(await catMembers('Old photographs of Bayon', 6)),
]);
await inspect('HIST: Phnom Penh Old', [
  ...(await search('"Phnom Penh" "Royal Palace" 1900', 5)),
  ...(await search('"Wat Phnom" 1900', 5)),
  ...(await catMembers('Old photographs of Phnom Penh', 8)),
]);

// 2. Museum Artifacts (National Museum of Cambodia & Met/Guimet CC0/CC-BY)
await inspect('MUSEUM: National Museum of Cambodia', [
  ...(await catMembers('Sculptures in the National Museum of Cambodia', 15)),
  ...(await search('"National Museum of Cambodia" Vishnu OR Harihara OR Jayavarman OR Shiva', 10)),
]);
await inspect('MUSEUM: Khmer Bronzes & Inscriptions', [
  ...(await search('"Khmer" bronze statue museum Cambodia', 8)),
  ...(await search('"Old Khmer" inscription stele Cambodia', 6)),
]);

// 3. 360 Equirectangular Panoramas
await inspect('360 PANORAMA: Cambodia/Angkor', [
  ...(await catMembers('360° panoramas of Cambodia', 10)),
  ...(await search('"Angkor" "360" panorama', 8)),
  ...(await search('"Cambodia" equirectangular', 8)),
]);

// 4. Iconic Angkor Wat reflection & Siem Reap cover
await inspect('ICONIC: Angkor Wat Reflection', await search('"Angkor Wat" reflection pond sunrise', 6));
