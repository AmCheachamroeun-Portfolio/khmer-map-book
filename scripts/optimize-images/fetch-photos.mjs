#!/usr/bin/env node
/**
 * Authentic Photography Acquisition & Optimization Pipeline for Khmer Map Book.
 *
 * - Resolves authentic, real-world photographs from Wikipedia & Wikimedia Commons
 *   for all 25 Cambodian provinces and 65 verified landmarks.
 * - Strictly enforces permissive Creative Commons / Public Domain licenses.
 * - Filters out maps, flags, diagrams, SVGs, icons, and low-resolution images.
 * - Deduplicates images by SHA-256 hash.
 * - Uses Sharp to generate responsive WebP full (max 1400px) & thumb (max 640px)
 *   variants while preserving aspect ratio and natural color.
 * - Emits machine-readable manifests with full photographer & license attribution.
 */

import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const UA = 'KhmerMapBook/1.0 (https://github.com/khmer-map-book; educational digital atlas of Cambodia)';
const ALLOWED_LICENSES = [
  'cc0',
  'public domain',
  'pd',
  'cc by 2.0',
  'cc by 2.5',
  'cc by 3.0',
  'cc by 4.0',
  'cc-by-2.0',
  'cc-by-2.5',
  'cc-by-3.0',
  'cc-by-4.0',
  'cc by-sa 2.0',
  'cc by-sa 2.5',
  'cc by-sa 3.0',
  'cc by-sa 4.0',
  'cc-by-sa-2.0',
  'cc-by-sa-2.5',
  'cc-by-sa-3.0',
  'cc-by-sa-4.0',
  'gfdl',
];

const BAD_TITLE_RE =
  /(\.svg|\.tif|\.gif|\.pdf|\.webm|\.ogv|flag_of|coat_of_arms|seal_of|locator|map|location|blank|diagram|plan|logo|icon|symbol|emblem|chart|graph|stamp|banknote|coin|portrait_of|wikivoyage|banner)/i;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchJson(url, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.status === 429 || res.status >= 500) {
      await sleep(1500 * attempt);
      continue;
    }
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} for ${url}`);
    }
    return res.json();
  }
  throw new Error(`Failed after ${retries} retries: ${url}`);
}

async function fetchBuffer(url, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.status === 429 || res.status >= 500) {
      await sleep(1800 * attempt);
      continue;
    }
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} downloading ${url}`);
    }
    return Buffer.from(await res.arrayBuffer());
  }
  throw new Error(`Failed download after ${retries} retries: ${url}`);
}

function stripHtml(str = '') {
  return str
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function isAllowedLicense(licShort = '') {
  const norm = licShort.toLowerCase().trim();
  if (!norm) return false;
  if (norm.includes('fair use') || norm.includes('non-free') || norm.includes('copyrighted')) {
    return false;
  }
  return ALLOWED_LICENSES.some((a) => norm.includes(a));
}

// Target definitions: { scope, entityId, wikiPage, commonsQuery, maxPhotos, labelEn, labelKm }
const TARGETS = [
  // === 25 PROVINCES ===
  { scope: 'provinces', entityId: 'phnom-penh', wikiPage: 'Phnom_Penh', commonsQuery: 'Phnom Penh skyline riverfront', maxPhotos: 2, labelEn: 'Phnom Penh', labelKm: 'ភ្នំពេញ' },
  { scope: 'provinces', entityId: 'siem-reap', wikiPage: 'Siem_Reap', commonsQuery: 'Siem Reap Cambodia landscape', maxPhotos: 2, labelEn: 'Siem Reap', labelKm: 'សៀមរាប' },
  { scope: 'provinces', entityId: 'battambang', wikiPage: 'Battambang', commonsQuery: 'Battambang Sangkae river Cambodia', maxPhotos: 2, labelEn: 'Battambang', labelKm: 'បាត់ដំបង' },
  { scope: 'provinces', entityId: 'banteay-meanchey', wikiPage: 'Banteay_Meanchey_province', commonsQuery: 'Serei Saophoan Banteay Meanchey Cambodia', maxPhotos: 2, labelEn: 'Banteay Meanchey', labelKm: 'បន្ទាយមានជ័យ' },
  { scope: 'provinces', entityId: 'kampong-cham', wikiPage: 'Kampong_Cham_province', commonsQuery: 'Kampong Cham Mekong bridge Cambodia', maxPhotos: 2, labelEn: 'Kampong Cham', labelKm: 'កំពង់ចាម' },
  { scope: 'provinces', entityId: 'kampong-chhnang', wikiPage: 'Kampong_Chhnang_province', commonsQuery: 'Kampong Chhnang Tonle Sap Cambodia', maxPhotos: 2, labelEn: 'Kampong Chhnang', labelKm: 'កំពង់ឆ្នាំង' },
  { scope: 'provinces', entityId: 'kampong-speu', wikiPage: 'Kampong_Speu_province', commonsQuery: 'Kampong Speu landscape Cambodia', maxPhotos: 2, labelEn: 'Kampong Speu', labelKm: 'កំពង់ស្ពឺ' },
  { scope: 'provinces', entityId: 'kampong-thom', wikiPage: 'Kampong_Thom_province', commonsQuery: 'Kampong Thom Stung Sen Cambodia', maxPhotos: 2, labelEn: 'Kampong Thom', labelKm: 'កំពង់ធំ' },
  { scope: 'provinces', entityId: 'kampot', wikiPage: 'Kampot', commonsQuery: 'Kampot river mountain Cambodia', maxPhotos: 2, labelEn: 'Kampot', labelKm: 'កំពត' },
  { scope: 'provinces', entityId: 'kandal', wikiPage: 'Kandal_province', commonsQuery: 'Kandal province Mekong Cambodia', maxPhotos: 2, labelEn: 'Kandal', labelKm: 'កណ្តាល' },
  { scope: 'provinces', entityId: 'kep', wikiPage: 'Kep_province', commonsQuery: 'Kep beach coast Cambodia', maxPhotos: 2, labelEn: 'Kep', labelKm: 'កែប' },
  { scope: 'provinces', entityId: 'koh-kong', wikiPage: 'Koh_Kong_province', commonsQuery: 'Koh Kong mangrove river Cambodia', maxPhotos: 2, labelEn: 'Koh Kong', labelKm: 'កោះកុង' },
  { scope: 'provinces', entityId: 'kratie', wikiPage: 'Kratié_province', commonsQuery: 'Kratie Mekong river sunset Cambodia', maxPhotos: 2, labelEn: 'Kratie', labelKm: 'ក្រចេះ' },
  { scope: 'provinces', entityId: 'mondulkiri', wikiPage: 'Mondulkiri_province', commonsQuery: 'Mondulkiri hills highland Cambodia', maxPhotos: 2, labelEn: 'Mondulkiri', labelKm: 'មណ្ឌលគិរី' },
  { scope: 'provinces', entityId: 'oddar-meanchey', wikiPage: 'Oddar_Meanchey_province', commonsQuery: 'Oddar Meanchey Cambodia', maxPhotos: 1, labelEn: 'Oddar Meanchey', labelKm: 'ឧត្តរមានជ័យ' },
  { scope: 'provinces', entityId: 'pailin', wikiPage: 'Pailin_province', commonsQuery: 'Pailin Cambodia', maxPhotos: 1, labelEn: 'Pailin', labelKm: 'ប៉ៃលិន' },
  { scope: 'provinces', entityId: 'preah-sihanouk', wikiPage: 'Sihanoukville', commonsQuery: 'Sihanoukville beach Cambodia', maxPhotos: 2, labelEn: 'Preah Sihanouk', labelKm: 'ព្រះសីហនុ' },
  { scope: 'provinces', entityId: 'preah-vihear', wikiPage: 'Preah_Vihear_province', commonsQuery: 'Preah Vihear Dangrek mountain Cambodia', maxPhotos: 2, labelEn: 'Preah Vihear', labelKm: 'ព្រះវិហារ' },
  { scope: 'provinces', entityId: 'prey-veng', wikiPage: 'Prey_Veng_province', commonsQuery: 'Prey Veng Neak Loeung bridge Cambodia', maxPhotos: 2, labelEn: 'Prey Veng', labelKm: 'ព្រៃវែង' },
  { scope: 'provinces', entityId: 'pursat', wikiPage: 'Pursat_province', commonsQuery: 'Pursat Cambodia', maxPhotos: 2, labelEn: 'Pursat', labelKm: 'ពោធិ៍សាត់' },
  { scope: 'provinces', entityId: 'ratanakiri', wikiPage: 'Ratanakiri_province', commonsQuery: 'Ratanakiri Banlung waterfall Cambodia', maxPhotos: 2, labelEn: 'Ratanakiri', labelKm: 'រតនគិរី' },
  { scope: 'provinces', entityId: 'stung-treng', wikiPage: 'Stung_Treng_province', commonsQuery: 'Stung Treng Mekong river Cambodia', maxPhotos: 2, labelEn: 'Stung Treng', labelKm: 'ស្ទឹងត្រែង' },
  { scope: 'provinces', entityId: 'svay-rieng', wikiPage: 'Svay_Rieng_province', commonsQuery: 'Svay Rieng Cambodia', maxPhotos: 1, labelEn: 'Svay Rieng', labelKm: 'ស្វាយរៀង' },
  { scope: 'provinces', entityId: 'takeo', wikiPage: 'Takéo_province', commonsQuery: 'Takeo province Cambodia', maxPhotos: 2, labelEn: 'Takeo', labelKm: 'តាកែវ' },
  { scope: 'provinces', entityId: 'tboung-khmum', wikiPage: 'Tboung_Khmum_province', commonsQuery: 'Tboung Khmum Cambodia', maxPhotos: 1, labelEn: 'Tboung Khmum', labelKm: 'ត្បូងឃ្មុំ' },

  // === 20 NAMED TEMPLES ===
  { scope: 'landmarks', entityId: 'angkor-wat', wikiPage: 'Angkor_Wat', commonsQuery: 'Angkor Wat temple reflection', maxPhotos: 3, labelEn: 'Angkor Wat', labelKm: 'ប្រាសាទអង្គរវត្ត' },
  { scope: 'landmarks', entityId: 'bayon', wikiPage: 'Bayon', commonsQuery: 'Bayon temple faces Angkor', maxPhotos: 3, labelEn: 'Bayon', labelKm: 'ប្រាសាទបាយ័ន' },
  { scope: 'landmarks', entityId: 'ta-prohm', wikiPage: 'Ta_Prohm', commonsQuery: 'Ta Prohm temple tree roots Angkor', maxPhotos: 2, labelEn: 'Ta Prohm', labelKm: 'ប្រាសាទតាព្រហ្ម' },
  { scope: 'landmarks', entityId: 'banteay-srei', wikiPage: 'Banteay_Srei', commonsQuery: 'Banteay Srei sandstone carving', maxPhotos: 2, labelEn: 'Banteay Srei', labelKm: 'ប្រាសាទបន្ទាយស្រី' },
  { scope: 'landmarks', entityId: 'beng-mealea', wikiPage: 'Beng_Mealea', commonsQuery: 'Beng Mealea temple ruins', maxPhotos: 2, labelEn: 'Beng Mealea', labelKm: 'ប្រាសាទបឹងមាលា' },
  { scope: 'landmarks', entityId: 'preah-khan', wikiPage: 'Preah_Khan', commonsQuery: 'Preah Khan Angkor temple', maxPhotos: 2, labelEn: 'Preah Khan', labelKm: 'ប្រាសាទព្រះខ័ន' },
  { scope: 'landmarks', entityId: 'baphuon', wikiPage: 'Baphuon', commonsQuery: 'Baphuon temple Angkor Thom', maxPhotos: 2, labelEn: 'Baphuon', labelKm: 'ប្រាសាទបាពួន' },
  { scope: 'landmarks', entityId: 'bakong', wikiPage: 'Bakong', commonsQuery: 'Bakong temple Roluos', maxPhotos: 2, labelEn: 'Bakong', labelKm: 'ប្រាសាទបាគង' },
  { scope: 'landmarks', entityId: 'phnom-bakheng', wikiPage: 'Phnom_Bakheng', commonsQuery: 'Phnom Bakheng temple Angkor', maxPhotos: 2, labelEn: 'Phnom Bakheng', labelKm: 'ប្រាសាទភ្នំបាខែង' },
  { scope: 'landmarks', entityId: 'banteay-kdei', wikiPage: 'Banteay_Kdei', commonsQuery: 'Banteay Kdei Angkor temple', maxPhotos: 2, labelEn: 'Banteay Kdei', labelKm: 'ប្រាសាទបន្ទាយក្តី' },
  { scope: 'landmarks', entityId: 'east-mebon', wikiPage: 'East_Mebon', commonsQuery: 'East Mebon temple Angkor', maxPhotos: 2, labelEn: 'East Mebon', labelKm: 'ប្រាសាទមេបុណ្យខាងកើត' },
  { scope: 'landmarks', entityId: 'pre-rup', wikiPage: 'Pre_Rup', commonsQuery: 'Pre Rup temple Angkor', maxPhotos: 2, labelEn: 'Pre Rup', labelKm: 'ប្រាសាទប្រែរូប' },
  { scope: 'landmarks', entityId: 'ta-keo', wikiPage: 'Ta_Keo', commonsQuery: 'Ta Keo temple Angkor', maxPhotos: 2, labelEn: 'Ta Keo', labelKm: 'ប្រាសាទតាកែវ' },
  { scope: 'landmarks', entityId: 'preah-vihear-temple', wikiPage: 'Preah_Vihear_Temple', commonsQuery: 'Preah Vihear Temple Cambodia', maxPhotos: 2, labelEn: 'Preah Vihear Temple', labelKm: 'ប្រាសាទព្រះវិហារ' },
  { scope: 'landmarks', entityId: 'koh-ker', wikiPage: 'Koh_Ker', commonsQuery: 'Koh Ker Prasat Thom pyramid Cambodia', maxPhotos: 2, labelEn: 'Koh Ker', labelKm: 'ប្រាសាទកោះកេរ' },
  { scope: 'landmarks', entityId: 'sambor-prei-kuk', wikiPage: 'Sambor_Prei_Kuk', commonsQuery: 'Sambor Prei Kuk temple Cambodia', maxPhotos: 2, labelEn: 'Sambor Prei Kuk', labelKm: 'ប្រាសាទសំបូរព្រៃគុក' },
  { scope: 'landmarks', entityId: 'banteay-chhmar', wikiPage: 'Banteay_Chhmar', commonsQuery: 'Banteay Chhmar temple Cambodia', maxPhotos: 2, labelEn: 'Banteay Chhmar', labelKm: 'ប្រាសាទបន្ទាយឆ្មារ' },
  { scope: 'landmarks', entityId: 'phnom-chisor', wikiPage: 'Phnom_Chisor', commonsQuery: 'Phnom Chisor temple Takeo', maxPhotos: 2, labelEn: 'Phnom Chisor', labelKm: 'ប្រាសាទភ្នំជីសូរ' },
  { scope: 'landmarks', entityId: 'phnom-da', wikiPage: 'Angkor_Borei_and_Phnom_Da', commonsQuery: 'Phnom Da temple Takeo Cambodia', maxPhotos: 2, labelEn: 'Phnom Da', labelKm: 'ប្រាសាទភ្នំដា' },
  { scope: 'landmarks', entityId: 'wat-nokor', wikiPage: 'Wat_Nokor', commonsQuery: 'Wat Nokor Kampong Cham temple', maxPhotos: 2, labelEn: 'Wat Nokor', labelKm: 'ប្រាសាទវត្តនគរបាជ័យ' },

  // === MAJOR NATURAL, CULTURAL & REGIONAL LANDMARKS ===
  { scope: 'landmarks', entityId: 'terrace-of-the-elephants', wikiPage: 'Terrace_of_the_Elephants', commonsQuery: 'Terrace of the Elephants Angkor Thom', maxPhotos: 2, labelEn: 'Terrace of the Elephants', labelKm: 'ព្រះលានជល់ដំរី' },
  { scope: 'landmarks', entityId: 'phnom-kulen', wikiPage: 'Phnom_Kulen', commonsQuery: 'Phnom Kulen waterfall Kbal Spean Cambodia', maxPhotos: 2, labelEn: 'Phnom Kulen', labelKm: 'ភ្នំគូលែន' },
  { scope: 'landmarks', entityId: 'bokor-mountain', wikiPage: 'Bokor_Hill_Station', commonsQuery: 'Bokor Hill Station Kampot Cambodia', maxPhotos: 2, labelEn: 'Bokor Mountain', labelKm: 'ភ្នំបូកគោ' },
  { scope: 'landmarks', entityId: 'kirirom-national-park', wikiPage: 'Kirirom_National_Park', commonsQuery: 'Kirirom National Park pine forest Cambodia', maxPhotos: 2, labelEn: 'Kirirom National Park', labelKm: 'ឧទ្យានជាតិគិរីរម្យ' },
  { scope: 'landmarks', entityId: 'bou-sra-waterfall', wikiPage: 'Bousra_Waterfall', commonsQuery: 'Bou Sra Waterfall Mondulkiri Cambodia', maxPhotos: 2, labelEn: 'Bou Sra Waterfall', labelKm: 'ទឹកជ្រោះប៊ូស្រា' },
  { scope: 'landmarks', entityId: 'yeak-laom-lake', wikiPage: 'Yeak_Laom', commonsQuery: 'Yeak Laom volcanic crater lake Ratanakiri', maxPhotos: 2, labelEn: 'Yeak Laom Lake', labelKm: 'បឹងយក្សឡោម' },
  { scope: 'landmarks', entityId: 'virachey-national-park', wikiPage: 'Virachey_National_Park', commonsQuery: 'Virachey National Park Ratanakiri', maxPhotos: 1, labelEn: 'Virachey National Park', labelKm: 'ឧទ្យានជាតិវីរៈជ័យ' },
  { scope: 'landmarks', entityId: 'cardamom-mountains', wikiPage: 'Cardamom_Mountains', commonsQuery: 'Cardamom Mountains Cambodia forest', maxPhotos: 2, labelEn: 'Cardamom Mountains', labelKm: 'ជួរភ្នំក្រវាញ' },
  { scope: 'landmarks', entityId: 'koh-rong', wikiPage: 'Koh_Rong', commonsQuery: 'Koh Rong island beach Cambodia', maxPhotos: 2, labelEn: 'Koh Rong', labelKm: 'កោះរ៉ុង' },
  { scope: 'landmarks', entityId: 'koh-rong-samloem', wikiPage: 'Koh_Rong_Sanloem', commonsQuery: 'Koh Rong Sanloem Saracen Bay Cambodia', maxPhotos: 2, labelEn: 'Koh Rong Samloem', labelKm: 'កោះរ៉ុងសន្លឹម' },
  { scope: 'landmarks', entityId: 'kep-national-park', wikiPage: 'Kep_National_Park', commonsQuery: 'Kep National Park Cambodia', maxPhotos: 2, labelEn: 'Kep National Park', labelKm: 'ឧទ្យានជាតិកែប' },
  { scope: 'landmarks', entityId: 'tonle-sap', wikiPage: 'Tonlé_Sap', commonsQuery: 'Tonle Sap lake floating village Cambodia', maxPhotos: 2, labelEn: 'Tonle Sap', labelKm: 'បឹងទន្លេសាប' },
  { scope: 'landmarks', entityId: 'mekong-stung-treng', wikiPage: 'Mekong', commonsQuery: 'Mekong River Stung Treng Cambodia', maxPhotos: 2, labelEn: 'Mekong River (Stung Treng)', labelKm: 'ទន្លេមេគង្គ (ស្ទឹងត្រែង)' },
  { scope: 'landmarks', entityId: 'kampi-mekong-dolphins', wikiPage: 'Irrawaddy_dolphin', commonsQuery: 'Irrawaddy dolphin Mekong Kratie Cambodia', maxPhotos: 2, labelEn: 'Kampi Mekong Dolphin Habitat', labelKm: 'អន្លង់ផ្សោតកាំពី' },
  { scope: 'landmarks', entityId: 'royal-palace', wikiPage: 'Royal_Palace,_Phnom_Penh', commonsQuery: 'Royal Palace Phnom Penh Cambodia', maxPhotos: 2, labelEn: 'Royal Palace of Cambodia', labelKm: 'ព្រះបរមរាជវាំង' },
  { scope: 'landmarks', entityId: 'national-museum-of-cambodia', wikiPage: 'National_Museum_of_Cambodia', commonsQuery: 'National Museum of Cambodia Phnom Penh', maxPhotos: 2, labelEn: 'National Museum of Cambodia', labelKm: 'សារមន្ទីរជាតិកម្ពុជា' },
  { scope: 'landmarks', entityId: 'independence-monument', wikiPage: 'Independence_Monument,_Phnom_Penh', commonsQuery: 'Independence Monument Phnom Penh', maxPhotos: 2, labelEn: 'Independence Monument', labelKm: 'វិមានឯករាជ្យ' },
  { scope: 'landmarks', entityId: 'wat-phnom', wikiPage: 'Wat_Phnom', commonsQuery: 'Wat Phnom temple Phnom Penh', maxPhotos: 2, labelEn: 'Wat Phnom', labelKm: 'វត្តភ្នំ' },
  { scope: 'landmarks', entityId: 'oudong', wikiPage: 'Oudong', commonsQuery: 'Oudong stupa mountain Cambodia', maxPhotos: 2, labelEn: 'Oudong', labelKm: 'ភ្នំឧត្តុង្គ' },
  { scope: 'landmarks', entityId: 'silver-pagoda', wikiPage: 'Silver_Pagoda,_Phnom_Penh', commonsQuery: 'Silver Pagoda Wat Preah Keo Phnom Penh', maxPhotos: 2, labelEn: 'Silver Pagoda', labelKm: 'វត្តព្រះកែវមរកត' },
  { scope: 'landmarks', entityId: 'tuol-sleng-museum', wikiPage: 'Tuol_Sleng_Genocide_Museum', commonsQuery: 'Tuol Sleng Genocide Museum Phnom Penh', maxPhotos: 1, labelEn: 'Tuol Sleng Genocide Museum', labelKm: 'សារមន្ទីរទួលស្លែង' },
  { scope: 'landmarks', entityId: 'phnom-banan', wikiPage: 'Wat_Banan', commonsQuery: 'Phnom Banan temple Battambang', maxPhotos: 2, labelEn: 'Phnom Banan', labelKm: 'ប្រាសាទភ្នំបាណន់' },
  { scope: 'landmarks', entityId: 'wat-ek-phnom', wikiPage: 'Wat_Ek_Phnom', commonsQuery: 'Wat Ek Phnom Battambang temple', maxPhotos: 2, labelEn: 'Wat Ek Phnom', labelKm: 'ប្រាសាទវត្តឯកភ្នំ' },
  { scope: 'landmarks', entityId: 'phnom-sampeau', wikiPage: 'Phnom_Sampeau', commonsQuery: 'Phnom Sampeau Battambang Cambodia', maxPhotos: 1, labelEn: 'Phnom Sampeau', labelKm: 'ភ្នំសំពៅ' },
  { scope: 'landmarks', entityId: 'phnom-aural', wikiPage: 'Phnom_Aural', commonsQuery: 'Phnom Aural Cambodia mountain', maxPhotos: 1, labelEn: 'Phnom Aural', labelKm: 'ភ្នំឱរ៉ាល់' },
  { scope: 'landmarks', entityId: 'phnom-santuk', wikiPage: 'Phnom_Santuk', commonsQuery: 'Phnom Santuk Kampong Thom Cambodia', maxPhotos: 1, labelEn: 'Phnom Santuk', labelKm: 'ភ្នំសន្ទុក' },
  { scope: 'landmarks', entityId: 'phnom-chhngok', wikiPage: 'Phnom_Chhngok', commonsQuery: 'Phnom Chhngok cave temple Kampot', maxPhotos: 1, labelEn: 'Phnom Chhngok Cave Temple', labelKm: 'ប្រាសាទភ្នំឈ្ងោក' },
  { scope: 'landmarks', entityId: 'koh-tonsay', wikiPage: 'Koh_Tonsay', commonsQuery: 'Koh Tonsay Rabbit Island Kep Cambodia', maxPhotos: 1, labelEn: 'Koh Tonsay (Rabbit Island)', labelKm: 'កោះទន្សាយ' },
  { scope: 'landmarks', entityId: 'ream-national-park', wikiPage: 'Ream_National_Park', commonsQuery: 'Ream National Park Sihanoukville Cambodia', maxPhotos: 1, labelEn: 'Ream National Park', labelKm: 'ឧទ្យានជាតិរាម' },
  { scope: 'landmarks', entityId: 'tatai-waterfall', wikiPage: 'Tatai_Waterfall', commonsQuery: 'Tatai waterfall Koh Kong Cambodia', maxPhotos: 1, labelEn: 'Tatai Waterfall', labelKm: 'ទឹកជ្រោះតាតៃ' },
  { scope: 'landmarks', entityId: 'phnom-sambok', wikiPage: 'Phnom_Sambok', commonsQuery: 'Phnom Sambok Kratie Cambodia', maxPhotos: 1, labelEn: 'Phnom Sambok', labelKm: 'ភ្នំសំបុក' },
  { scope: 'landmarks', entityId: 'koh-dach', wikiPage: 'Koh_Dach', commonsQuery: 'Koh Dach Silk Island Mekong Cambodia', maxPhotos: 1, labelEn: 'Koh Dach (Silk Island)', labelKm: 'កោះដាច់' },
  { scope: 'landmarks', entityId: 'kampong-luong', wikiPage: 'Kampong_Luong', commonsQuery: 'Kampong Luong floating village Pursat', maxPhotos: 1, labelEn: 'Kampong Luong', labelKm: 'កំពង់ហ្លួង' },
  { scope: 'landmarks', entityId: 'phnom-yat', wikiPage: 'Phnom_Yat', commonsQuery: 'Wat Phnom Yat Pailin Cambodia', maxPhotos: 1, labelEn: 'Phnom Yat', labelKm: 'ភ្នំយ៉ាត' },
  { scope: 'landmarks', entityId: 'ba-phnom', wikiPage: 'Ba_Phnom', commonsQuery: 'Ba Phnom Prey Veng Cambodia', maxPhotos: 1, labelEn: 'Ba Phnom', labelKm: 'បាភ្នំ' },
  { scope: 'landmarks', entityId: 'preah-nimith-waterfall', wikiPage: 'Preah_Nimith_Waterfall', commonsQuery: 'Preah Nimith Sopheakmit waterfall Stung Treng', maxPhotos: 1, labelEn: 'Preah Nimith Waterfall', labelKm: 'ទឹកជ្រោះព្រះនិមិត្ត' },
  { scope: 'landmarks', entityId: 'phnom-pros-phnom-srei', wikiPage: 'Phnom_Pros', commonsQuery: 'Phnom Pros Kampong Cham Cambodia', maxPhotos: 1, labelEn: 'Phnom Pros & Phnom Srei', labelKm: 'ភ្នំប្រុសភ្នំស្រី' },
  { scope: 'landmarks', entityId: 'kampong-chhnang-villages', wikiPage: 'Kampong_Chhnang', commonsQuery: 'Kampong Chhnang pottery village Cambodia', maxPhotos: 1, labelEn: 'Kampong Chhnang Pottery & River Villages', labelKm: 'ភូមិស្មូនឆ្នាំងកំពង់ឆ្នាំង' },
  { scope: 'landmarks', entityId: 'dangrek-escarpment', wikiPage: 'Dângrêk_Mountains', commonsQuery: 'Dangrek Mountains Cambodia', maxPhotos: 1, labelEn: 'Dangrek Mountains Escarpment', labelKm: 'ជួរភ្នំដងរែក' },
  { scope: 'landmarks', entityId: 'banteay-top', wikiPage: 'Banteay_Top', commonsQuery: 'Banteay Top temple Banteay Meanchey', maxPhotos: 1, labelEn: 'Banteay Top', labelKm: 'ប្រាសាទបន្ទាយទ័ព' },
  { scope: 'landmarks', entityId: 'kampot-riverfront', wikiPage: 'Kampot_pepper', commonsQuery: 'Kampot pepper farm salt field Cambodia', maxPhotos: 1, labelEn: 'Kampot Pepper & Salt Fields', labelKm: 'ចម្ការម្រេច និងស្រែអំបិលកំពត' },
  { scope: 'landmarks', entityId: 'mondulkiri-highlands', wikiPage: 'Senmonorom', commonsQuery: 'Senmonorom Mondulkiri rolling hills Cambodia', maxPhotos: 1, labelEn: 'Senmonorom Highlands', labelKm: 'ខ្ពង់រាបសែនមនោរម្យ' },
  { scope: 'landmarks', entityId: 'phnom-1500', wikiPage: 'Veal_Veng_district', commonsQuery: 'Veal Veng Pursat Cardamom mountains Cambodia', maxPhotos: 1, labelEn: 'Veal Veng & Cardamom Pass', labelKm: 'វាលវែង និងជួរភ្នំក្រវាញ' },
  { scope: 'landmarks', entityId: 'prey-bassac', wikiPage: 'Svay_Rieng', commonsQuery: 'Svay Rieng temple landscape Cambodia', maxPhotos: 1, labelEn: 'Prey Bassac & Svay Rieng Plains', labelKm: 'ព្រៃបាសាក់ និងវាលទំនាបស្វាយរៀង' },
  { scope: 'landmarks', entityId: 'memot-earthworks', wikiPage: 'Memot_district', commonsQuery: 'Memot Tboung Khmum Cambodia', maxPhotos: 1, labelEn: 'Memot Archaeological District', labelKm: 'តំបន់បុរាណវិទ្យាមេមត់' },
];

async function getWikiPageImageTitles(wikiPages) {
  const map = new Map();
  // Batch 20 pages per call
  for (let i = 0; i < wikiPages.length; i += 20) {
    const batch = wikiPages.slice(i, i + 20);
    const params = new URLSearchParams({
      action: 'query',
      titles: batch.join('|'),
      prop: 'pageimages|images',
      piprop: 'name',
      imlimit: '15',
      redirects: '1',
      format: 'json',
    });
    const data = await fetchJson(`https://en.wikipedia.org/w/api.php?${params}`);
    const normMap = new Map();
    for (const n of data.query?.normalized ?? []) normMap.set(n.to, n.from);
    const redirMap = new Map();
    for (const r of data.query?.redirects ?? []) redirMap.set(r.to, r.from);

    for (const page of Object.values(data.query?.pages ?? {})) {
      if (page.missing !== undefined) continue;
      let key = page.title;
      // Map back to requested page title
      const candidates = [];
      if (page.pageimage && !BAD_TITLE_RE.test(page.pageimage)) {
        candidates.push(`File:${page.pageimage}`);
      }
      for (const img of page.images ?? []) {
        if (img.title && !BAD_TITLE_RE.test(img.title) && !candidates.includes(img.title)) {
          candidates.push(img.title);
        }
      }
      const orig =
        batch.find((b) => b.replace(/_/g, ' ').toLowerCase() === key.toLowerCase()) ||
        batch.find((b) => b.replace(/_/g, ' ').toLowerCase() === (redirMap.get(key) || '').toLowerCase()) ||
        batch.find((b) => b.replace(/_/g, ' ').toLowerCase() === (normMap.get(key) || '').toLowerCase()) ||
        key;
      map.set(orig, candidates.slice(0, 6));
    }
    await sleep(300);
  }
  return map;
}

async function searchCommonsFiles(query, limit = 5) {
  const params = new URLSearchParams({
    action: 'query',
    list: 'search',
    srsearch: `${query} filetype:bitmap`,
    srnamespace: '6',
    srlimit: String(limit),
    format: 'json',
  });
  const data = await fetchJson(`https://commons.wikimedia.org/w/api.php?${params}`);
  return (data.query?.search ?? [])
    .map((h) => h.title)
    .filter((t) => !BAD_TITLE_RE.test(t));
}

async function fetchCommonsMetadataBatch(titles) {
  const result = new Map();
  const unique = [...new Set(titles)];
  for (let i = 0; i < unique.length; i += 25) {
    const batch = unique.slice(i, i + 25);
    const params = new URLSearchParams({
      action: 'query',
      titles: batch.join('|'),
      prop: 'imageinfo',
      iiprop: 'url|size|mime|extmetadata',
      iiurlwidth: '1400',
      format: 'json',
    });
    const data = await fetchJson(`https://commons.wikimedia.org/w/api.php?${params}`);
    for (const page of Object.values(data.query?.pages ?? {})) {
      const ii = page.imageinfo?.[0];
      if (!ii || !ii.url) continue;
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(ii.mime)) continue;
      if ((ii.width || 0) < 800 || (ii.height || 0) < 450) continue;
      const aspect = ii.width / ii.height;
      if (aspect < 0.55 || aspect > 2.6) continue;

      const meta = ii.extmetadata ?? {};
      const license = stripHtml(meta.LicenseShortName?.value || '');
      if (!isAllowedLicense(license)) continue;

      result.set(page.title, {
        title: page.title,
        downloadUrl: ii.thumburl || ii.url,
        originalUrl: ii.url,
        descriptionUrl: ii.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title)}`,
        originalWidth: ii.width,
        originalHeight: ii.height,
        photographer: stripHtml(meta.Artist?.value || meta.Credit?.value || 'Wikimedia Commons Contributor').slice(0, 120),
        license,
        licenseUrl: stripHtml(meta.LicenseUrl?.value || ''),
        description: stripHtml(meta.ImageDescription?.value || '').slice(0, 240),
      });
    }
    await sleep(300);
  }
  return result;
}

async function main() {
  console.log(`Resolving Wikimedia Commons photography for ${TARGETS.length} targets...`);
  const wikiMap = await getWikiPageImageTitles(TARGETS.map((t) => t.wikiPage));

  // Build candidate titles per target; query Commons search if Wikipedia gave < maxPhotos + 1
  const targetCandidates = new Map();
  const allTitles = [];
  for (const t of TARGETS) {
    let cands = [...(wikiMap.get(t.wikiPage) ?? [])];
    if (cands.length < t.maxPhotos + 1) {
      try {
        const extra = await searchCommonsFiles(t.commonsQuery, 6);
        for (const e of extra) {
          if (!cands.includes(e)) cands.push(e);
        }
        await sleep(250);
      } catch (err) {
        console.warn(`  Commons search warn for ${t.entityId}: ${err.message}`);
      }
    }
    targetCandidates.set(t.entityId, cands);
    allTitles.push(...cands);
  }

  console.log(`Fetching metadata for ${new Set(allTitles).size} candidate Wikimedia files...`);
  const metaMap = await fetchCommonsMetadataBatch(allTitles);
  console.log(`Verified ${metaMap.size} high-res, properly licensed candidates.`);

  // For any target with 0 verified candidates, do one broader Commons search
  for (const t of TARGETS) {
    const cands = targetCandidates.get(t.entityId) ?? [];
    const valid = cands.filter((c) => metaMap.has(c));
    if (valid.length === 0) {
      try {
        const fallback = await searchCommonsFiles(`${t.labelEn} Cambodia`, 6);
        await sleep(250);
        const fbMeta = await fetchCommonsMetadataBatch(fallback);
        for (const [k, v] of fbMeta.entries()) metaMap.set(k, v);
        targetCandidates.set(t.entityId, [...cands, ...fallback]);
      } catch (err) {
        console.warn(`  Fallback search warn for ${t.entityId}: ${err.message}`);
      }
    }
  }

  const usedHashes = new Set();
  const usedTitles = new Set();
  const manifest = {
    generatedAt: new Date().toISOString().slice(0, 10),
    totalPhotos: 0,
    photos: [],
  };

  let downloaded = 0;
  for (const t of TARGETS) {
    const cands = (targetCandidates.get(t.entityId) ?? []).filter(
      (c) => metaMap.has(c) && !usedTitles.has(c),
    );
    let savedForTarget = 0;
    const outDir = path.join('public', 'images', t.scope, t.entityId);
    await fs.mkdir(outDir, { recursive: true });

    for (const title of cands) {
      if (savedForTarget >= t.maxPhotos) break;
      const info = metaMap.get(title);
      try {
        const buf = await fetchBuffer(info.downloadUrl);
        await sleep(220);

        const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
        if (usedHashes.has(sha256)) continue;

        // Validate & optimize with Sharp
        const img = sharp(buf, { failOn: 'error' }).rotate();
        const imgMeta = await img.metadata();
        if (!imgMeta.width || !imgMeta.height || imgMeta.width < 600) continue;

        const idx = savedForTarget + 1;
        const baseName = `${t.entityId}-${idx}`;
        const fullRel = `/images/${t.scope}/${t.entityId}/${baseName}.webp`;
        const thumbRel = `/images/${t.scope}/${t.entityId}/${baseName}-thumb.webp`;
        const fullPath = path.join('public', fullRel);
        const thumbPath = path.join('public', thumbRel);

        const fullOut = await sharp(buf)
          .rotate()
          .resize({ width: 1400, withoutEnlargement: true })
          .webp({ quality: 82 })
          .toFile(fullPath);

        const thumbOut = await sharp(buf)
          .rotate()
          .resize({ width: 640, withoutEnlargement: true })
          .webp({ quality: 76 })
          .toFile(thumbPath);

        usedHashes.add(sha256);
        usedTitles.add(title);
        savedForTarget++;
        downloaded++;

        manifest.photos.push({
          id: `${t.scope}-${t.entityId}-${idx}`,
          scope: t.scope,
          entityId: t.entityId,
          src: fullRel,
          thumbSrc: thumbRel,
          width: fullOut.width,
          height: fullOut.height,
          thumbWidth: thumbOut.width,
          thumbHeight: thumbOut.height,
          fileSizeBytes: fullOut.size,
          originalWidth: info.originalWidth,
          originalHeight: info.originalHeight,
          captionEn: info.description && info.description.length > 12 ? info.description : `${t.labelEn}, Cambodia`,
          captionKm: `${t.labelKm} ប្រទេសកម្ពុជា`,
          altEn: `Photograph of ${t.labelEn}, Cambodia`,
          altKm: `រូបភាពនៃ ${t.labelKm} ប្រទេសកម្ពុជា`,
          photographer: info.photographer || 'Wikimedia Commons Contributor',
          license: info.license,
          licenseUrl: info.licenseUrl,
          sourceOrganization: 'Wikimedia Commons',
          sourceUrl: info.descriptionUrl,
          wikimediaFile: title,
          modifications: 'Resized and transcoded to responsive WebP variants with Sharp; original aspect ratio and colors preserved.',
          sha256,
          retrievedAt: new Date().toISOString().slice(0, 10),
        });
      } catch (err) {
        console.warn(`  Skip ${title} (${t.entityId}): ${err.message}`);
      }
    }
    if (savedForTarget === 0) {
      console.warn(`  [MISSING PHOTO] ${t.scope}/${t.entityId}`);
    } else if (downloaded % 15 === 0) {
      console.log(`  Progress: ${downloaded} verified photos optimized...`);
    }
  }

  manifest.totalPhotos = manifest.photos.length;
  await fs.writeFile('public/images/manifest.json', JSON.stringify(manifest, null, 2), 'utf-8');
  await fs.mkdir('src/data/generated', { recursive: true });
  await fs.writeFile('src/data/generated/photo-manifest.json', JSON.stringify(manifest, null, 2), 'utf-8');

  const coveredProvinces = new Set(manifest.photos.filter((p) => p.scope === 'provinces').map((p) => p.entityId));
  const coveredLandmarks = new Set(manifest.photos.filter((p) => p.scope === 'landmarks').map((p) => p.entityId));
  console.log(`\nDONE! Optimized ${manifest.totalPhotos} unique authentic WebP photos.`);
  console.log(`  Provinces with photos: ${coveredProvinces.size}/25`);
  console.log(`  Landmarks with photos: ${coveredLandmarks.size}/65`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
