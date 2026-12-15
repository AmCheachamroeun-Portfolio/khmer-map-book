import type { LocalizedText } from '@/schemas/atlas.schema';

export function tText(value: LocalizedText, lang: 'en' | 'km'): string {
  return lang === 'km' ? value.km : value.en;
}

export function formatNumber(n: number, lang: 'en' | 'km' = 'en'): string {
  return new Intl.NumberFormat(lang === 'km' ? 'km-KH' : 'en-US').format(Math.round(n));
}

export function formatDecimal(n: number, digits = 1): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(n);
}

export function formatCoords(coords: [number, number]): string {
  const [lng, lat] = coords;
  const latDir = lat >= 0 ? 'N' : 'S';
  const lngDir = lng >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(4)}°${latDir}, ${Math.abs(lng).toFixed(4)}°${lngDir}`;
}

export function formatAudioDuration(seconds?: number, empty = '—'): string {
  if (seconds === undefined || !Number.isFinite(seconds) || seconds <= 0) return empty;
  const rounded = Math.round(seconds);
  const minutes = Math.floor(rounded / 60);
  return `${minutes}:${String(rounded % 60).padStart(2, '0')}`;
}
