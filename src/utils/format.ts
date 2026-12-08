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
