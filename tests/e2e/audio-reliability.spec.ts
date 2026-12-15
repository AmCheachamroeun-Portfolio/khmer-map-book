import { expect, test } from '@playwright/test';

test('production uses browser narration, fetches one manifest, and returns 404 for missing audio', async ({ page, request }) => {
  const missing = await request.get('/audio/en/books/audiobook-book-angkor-wat-en.mp3', {
    headers: { Accept: 'text/html' },
  });
  expect(missing.status()).toBe(404);

  let manifestRequests = 0;
  const audioRequests: string[] = [];
  page.on('request', (req) => {
    if (req.url().endsWith('/audio/manifest.json')) manifestRequests++;
    if (req.url().endsWith('.mp3')) audioRequests.push(req.url());
  });
  await page.addInitScript(() => {
    Object.defineProperty(window, 'speechSynthesis', {
      value: {
        getVoices: () => [],
        addEventListener: () => {},
        cancel: () => {},
        speak: (utterance: SpeechSynthesisUtterance) => {
          document.documentElement.dataset.spokenLanguage = utterance.lang;
          utterance.dispatchEvent(new Event('start'));
        },
      },
    });
  });
  await page.goto('/listen');
  await page.getByRole('button', { name: 'English', exact: true }).click();
  await page.getByRole('button', { name: 'Listen', exact: true }).first().click();
  await expect(page.locator('html')).toHaveAttribute('data-spoken-language', 'en-US');
  await expect(page.getByText('Browser narration of summary').first()).toBeVisible();
  await page.getByRole('main').getByRole('button', { name: 'ខ្មែរ', exact: true }).click();
  await page.getByRole('button', { name: 'Listen', exact: true }).first().click();
  await expect(page.getByText(/Khmer narration requires a Khmer voice/)).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-spoken-language', 'en-US');
  expect(manifestRequests).toBe(1);
  expect(audioRequests).toEqual([]);
});

test('service worker keeps previously saved audio and serves a cached byte range offline', async ({ page, context }) => {
  await page.goto('/library');
  const ready = await page.evaluate(async () => {
    const cache = await caches.open('khmer-map-book-audio-v1');
    await cache.put('/audio/regression.mp3', new Response(new Uint8Array([1, 2, 3, 4]), {
      headers: { 'Content-Type': 'audio/mpeg' },
    }));
    await navigator.serviceWorker.ready;
    return Boolean(navigator.serviceWorker.controller);
  });
  if (!ready) await page.reload();
  await context.setOffline(true);
  const audio = await page.evaluate(async () => {
    const response = await fetch('/audio/regression.mp3', { headers: { Range: 'bytes=1-2' } });
    return {
      status: response.status,
      range: response.headers.get('Content-Range'),
      bytes: Array.from(new Uint8Array(await response.arrayBuffer())),
    };
  });
  expect(audio).toEqual({ status: 206, range: 'bytes 1-2/4', bytes: [2, 3] });
});
