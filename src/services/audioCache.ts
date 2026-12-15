export const AUDIO_OFFLINE_CACHE = 'khmer-map-book-audio-v1';

export async function cacheAudioForOffline(url: string) {
  const response = await fetch(url);
  if (response.status !== 200 || !response.headers.get('content-type')?.startsWith('audio/')) {
    throw new Error('A complete audio file is required for offline playback');
  }
  const cache = await caches.open(AUDIO_OFFLINE_CACHE);
  await cache.put(url, response);
}
