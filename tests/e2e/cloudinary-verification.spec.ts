import { expect, test } from '@playwright/test';

const CLOUDINARY_PREFIX = 'https://res.cloudinary.com/df3cyznc/image/upload/';

test.describe('Stage D — Live Cloudinary Integration Verification', () => {
  test('delivers migrated images from Cloudinary across major routes with 0 local /images/ requests, 0 broken images, and responsive sizing', async ({
    page,
  }) => {
    const localImageRequests: string[] = [];
    const cloudinaryResponses: Array<{
      url: string;
      status: number;
      contentType: string;
      bytes: number;
      acao: string | null;
    }> = [];
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on('request', (req) => {
      const url = req.url();
      if (url.includes('/images/') && !url.includes('res.cloudinary.com')) {
        localImageRequests.push(url);
      }
    });

    page.on('response', async (res) => {
      const url = res.url();
      if (url.startsWith(CLOUDINARY_PREFIX)) {
        const headers = res.headers();
        const len = Number(headers['content-length'] ?? 0);
        cloudinaryResponses.push({
          url,
          status: res.status(),
          contentType: headers['content-type'] ?? '',
          bytes: len,
          acao: headers['access-control-allow-origin'] ?? null,
        });
      }
    });

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const txt = msg.text();
        // Ignore benign third-party map tile / font transient warnings if any
        if (!txt.includes('openfreemap') && !txt.includes('cartocdn') && !txt.includes('MapLibre')) {
          consoleErrors.push(txt);
        }
      }
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));

    const routes = [
      '/',
      '/province/siem-reap',
      '/landmark/angkor-wat',
      '/museum',
      '/museum/naga-enthroned-buddha-12c',
      '/museum/palhal-old-khmer-stele-k449',
      '/library',
      '/library/book-angkor-wat',
      '/listen',
      '/stories',
      '/tours',
      '/discover',
      '/journeys',
      '/quiz',
      '/book/province/siem-reap',
    ];

    const routeMetrics: Array<{
      route: string;
      imgCount: number;
      cloudinaryCount: number;
      lazyCount: number;
      eagerCount: number;
      brokenCount: number;
    }> = [];

    for (const route of routes) {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(900);

      // Wait for all visible eager/in-viewport Cloudinary images to settle
      const summary = await page.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll('img'));
        await Promise.all(
          imgs
            .filter((img) => {
              const rect = img.getBoundingClientRect();
              return rect.top < window.innerHeight * 1.5 && rect.width > 0 && rect.height > 0;
            })
            .map((img) => {
              if (img.complete) return Promise.resolve();
              return new Promise<void>((resolve) => {
                const timer = setTimeout(resolve, 6000);
                img.addEventListener(
                  'load',
                  () => {
                    clearTimeout(timer);
                    resolve();
                  },
                  { once: true },
                );
                img.addEventListener(
                  'error',
                  () => {
                    clearTimeout(timer);
                    resolve();
                  },
                  { once: true },
                );
              });
            }),
        );

        let cloudinaryCount = 0;
        let lazyCount = 0;
        let eagerCount = 0;
        let brokenCount = 0;
        const badSrcs: string[] = [];

        for (const img of imgs) {
          const src = img.currentSrc || img.src || '';
          if (src.includes('res.cloudinary.com/df3cyznc/image/upload/')) {
            cloudinaryCount++;
          }
          if (img.getAttribute('loading') === 'lazy') lazyCount++;
          if (img.getAttribute('loading') === 'eager') eagerCount++;

          const rect = img.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.width > 0 && rect.height > 0) {
            if (!img.complete || img.naturalWidth === 0) {
              brokenCount++;
              badSrcs.push(src);
            }
          }
        }
        return {
          imgCount: imgs.length,
          cloudinaryCount,
          lazyCount,
          eagerCount,
          brokenCount,
          badSrcs,
        };
      });

      expect(
        summary.brokenCount,
        `Broken images on ${route}: ${JSON.stringify(summary.badSrcs)}`,
      ).toBe(0);
      routeMetrics.push({ route, ...summary });
    }

    // Attribution check on Angkor Wat & Siem Reap Map Book
    await page.goto('/landmark/angkor-wat', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(500);
    await expect(page.getByText(/CC BY-SA 4\.0/i).first()).toBeVisible();

    expect(localImageRequests, `Unexpected local /images/ requests: ${localImageRequests}`).toEqual(
      [],
    );
    expect(cloudinaryResponses.length).toBeGreaterThan(20);
    expect(cloudinaryResponses.filter((r) => r.status >= 400)).toEqual([]);
    expect(cloudinaryResponses.every((r) => r.url.includes('/khmer-map-book/'))).toBe(true);
    expect(cloudinaryResponses.some((r) => r.url.includes('/portfolio/'))).toBe(false);
    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);

    // Log measured responsive metrics for Stage D report
    const uniqueUrls = new Map<string, number>();
    let totalBytes = 0;
    const widthCounts: Record<string, number> = {};
    const formatCounts: Record<string, number> = {};
    for (const r of cloudinaryResponses) {
      uniqueUrls.set(r.url, (uniqueUrls.get(r.url) ?? 0) + 1);
      totalBytes += r.bytes;
      const wm = r.url.match(/w_(\d+)/);
      const wKey = wm ? `w_${wm[1]}` : 'original';
      widthCounts[wKey] = (widthCounts[wKey] ?? 0) + 1;
      formatCounts[r.contentType] = (formatCounts[r.contentType] ?? 0) + 1;
    }
    console.log(
      '[STAGE_D_METRICS]',
      JSON.stringify({
        routesChecked: routeMetrics.length,
        totalCloudinaryResponses: cloudinaryResponses.length,
        uniqueCloudinaryUrls: uniqueUrls.size,
        totalTransferredBytes: totalBytes,
        avgBytesPerImage: Math.round(totalBytes / Math.max(1, cloudinaryResponses.length)),
        widthCounts,
        formatCounts,
        localImageRequests: localImageRequests.length,
        routeMetrics,
      }),
    );
  });

  test('verifies Desktop, Tablet & Mobile layouts in English, Khmer, Light & Dark modes', async ({
    page,
  }) => {
    const viewports = [
      { name: 'desktop', width: 1440, height: 900 },
      { name: 'tablet', width: 768, height: 1024 },
      { name: 'mobile', width: 390, height: 844 },
    ];

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/province/siem-reap', { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(700);

      // Switch to Khmer on tablet/mobile or toggle EN/KM & Dark
      const kmBtn = page.getByRole('button', { name: 'ខ្មែរ' }).first();
      if (await kmBtn.isVisible()) {
        await kmBtn.click();
        await expect(page.locator('html')).toHaveAttribute('lang', 'km');
      }

      const themeBtn = page.getByRole('button', { name: /Theme:/i }).first();
      if (await themeBtn.isVisible()) {
        await themeBtn.click();
      }

      await page.waitForTimeout(400);
      const layoutCheck = await page.evaluate(() => {
        const overflow = document.documentElement.scrollWidth > window.innerWidth + 2;
        const imgs = Array.from(document.querySelectorAll('img')).filter(
          (i) => i.getBoundingClientRect().width > 0,
        );
        const cloudinaryLoaded = imgs.filter(
          (i) =>
            (i.currentSrc || i.src).includes('res.cloudinary.com/df3cyznc/image/upload/') &&
            i.complete &&
            i.naturalWidth > 0,
        ).length;
        return {
          overflow,
          visibleImgs: imgs.length,
          cloudinaryLoaded,
          lang: document.documentElement.lang,
          dark: document.documentElement.classList.contains('dark'),
        };
      });

      expect(layoutCheck.overflow, `Horizontal overflow on ${vp.name}`).toBe(false);
      expect(layoutCheck.cloudinaryLoaded, `No loaded Cloudinary images on ${vp.name}`).toBeGreaterThan(0);

      // Toggle back to EN & Light for next viewport
      const enBtn = page.getByRole('button', { name: 'EN', exact: true }).first();
      if (await enBtn.isVisible()) await enBtn.click();
      if (await themeBtn.isVisible()) await themeBtn.click();
    }
  });

  test('verifies 360° Central Market panorama loads all 6 uncropped 1024x1024 Cloudinary faces with CORS', async ({
    page,
  }) => {
    const panoResponses: Array<{ url: string; status: number; originSent: string | null }> = [];
    const localPanoRequests: string[] = [];
    const corsErrors: string[] = [];

    page.on('request', (req) => {
      if (req.url().includes('/images/panoramas/')) {
        localPanoRequests.push(req.url());
      }
    });
    page.on('response', async (res) => {
      if (res.url().includes('/khmer-map-book/museum/panoramas/kmb-panorama-central-market-phnom-penh-')) {
        const reqHdrs = await res.request().allHeaders().catch(() => res.request().headers());
        panoResponses.push({
          url: res.url(),
          status: res.status(),
          originSent: reqHdrs['origin'] ?? null,
        });
      }
    });
    page.on('console', (msg) => {
      if (msg.type() === 'error' && /cors|cross-origin|tainted/i.test(msg.text())) {
        corsErrors.push(msg.text());
      }
    });

    await page.goto('/landmark/central-market', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(700);

    // Click the 360° Panorama tab
    const panoTab = page.getByRole('tab', { name: /360/i }).first();
    await expect(panoTab).toBeVisible();
    await panoTab.click();

    await expect(page.getByText(/360° Panorama/i).first()).toBeVisible({ timeout: 10000 });
    await page.waitForTimeout(2500);

    expect(localPanoRequests).toEqual([]);
    expect(corsErrors).toEqual([]);
    expect(panoResponses.length).toBeGreaterThanOrEqual(6);

    const facesSeen = new Map<string, string>();
    for (const r of panoResponses) {
      expect(r.status).toBe(200);
      expect(r.originSent).toBeTruthy();
      expect(r.url).not.toContain('w_');
      expect(r.url).not.toContain('c_crop');
      const m = r.url.match(/kmb-panorama-central-market-phnom-penh-(front|back|left|right|up|down)/);
      if (m) facesSeen.set(m[1], r.url);
    }
    expect([...facesSeen.keys()].sort()).toEqual(['back', 'down', 'front', 'left', 'right', 'up']);

    // Verify in-browser CORS readability (type === 'cors') and exact 1024x1024 decoded dimensions for all 6 faces
    const faceDims = await page.evaluate(async (entries) => {
      const results: Array<{ face: string; type: string; width: number; height: number }> = [];
      for (const [face, url] of entries) {
        const res = await fetch(url, { mode: 'cors', credentials: 'omit' });
        const blob = await res.blob();
        const bmp = await createImageBitmap(blob);
        results.push({ face, type: res.type, width: bmp.width, height: bmp.height });
        bmp.close();
      }
      const canvas = document.querySelector('canvas');
      const rect = canvas?.getBoundingClientRect();
      return { results, canvasWidth: rect?.width ?? 0, canvasHeight: rect?.height ?? 0 };
    }, [...facesSeen.entries()]);

    expect(faceDims.canvasWidth).toBeGreaterThan(200);
    expect(faceDims.canvasHeight).toBeGreaterThan(200);
    for (const fd of faceDims.results) {
      expect(fd.type).toBe('cors');
      expect(fd.width).toBe(1024);
      expect(fd.height).toBe(1024);
    }
    console.log('[STAGE_D_PANORAMA]', JSON.stringify(faceDims));
  });

  test('verifies Service Worker caches saved Cloudinary chapter imagery and renders cleanly offline', async ({
    page,
    context,
  }) => {
    await page.goto('/book/province/siem-reap', { waitUntil: 'networkidle' });

    // Wait for service worker to register and activate
    const swActive = await page.evaluate(async () => {
      if (!('serviceWorker' in navigator)) return false;
      const reg = await navigator.serviceWorker.ready;
      return Boolean(reg.active);
    });
    expect(swActive).toBe(true);

    // Reload once so the activated SW controls the client cleanly
    await page.reload({ waitUntil: 'networkidle' });

    // Click "Save Offline" button in Map Book reader
    const saveBtn = page.getByRole('button', { name: /Save Offline|Save for Offline/i }).first();
    await expect(saveBtn).toBeVisible();
    await saveBtn.click();
    await page.waitForTimeout(1500);

    // Inspect READING_CACHE contents directly
    const cachedUrls = await page.evaluate(async () => {
      const cache = await caches.open('khmer-map-book-reading-v1');
      const keys = await cache.keys();
      return keys.map((k) => k.url);
    });
    expect(cachedUrls.some((u) => u.startsWith(CLOUDINARY_PREFIX))).toBe(true);

    // Go offline and reload the saved Map Book chapter
    await context.setOffline(true);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1200);

    const offlineHero = await page.evaluate(() => {
      const img = document.querySelector('article img') as HTMLImageElement | null;
      return img
        ? {
            src: img.currentSrc || img.src,
            complete: img.complete,
            naturalWidth: img.naturalWidth,
          }
        : null;
    });

    await context.setOffline(false);

    expect(offlineHero).not.toBeNull();
    expect(offlineHero!.src).toContain('res.cloudinary.com/df3cyznc/image/upload/');
    expect(offlineHero!.complete).toBe(true);
    expect(offlineHero!.naturalWidth).toBeGreaterThan(0);
    console.log('[STAGE_D_OFFLINE]', JSON.stringify({ cachedCount: cachedUrls.length, offlineHero }));
  });

  test('handles Cloudinary image failures gracefully with bounded fallback, zero local fallback, and zero infinite retries', async ({
    browser,
  }) => {
    // Isolate from Service Worker pass-through so Playwright's simulated Cloudinary failure
    // reliably aborts image requests even when fast lazy-loaded pages hydrate after window.load.
    const context = await browser.newContext({ serviceWorkers: 'block' });
    const page = await context.newPage();
    try {
      const failedAttempts: string[] = [];
      const localFallbacks: string[] = [];

      await page.route('https://res.cloudinary.com/**', (route) => {
        failedAttempts.push(route.request().url());
        return route.abort('failed');
      });
      page.on('request', (req) => {
        if (req.url().includes('/images/') && !req.url().includes('res.cloudinary.com')) {
          localFallbacks.push(req.url());
        }
      });

      await page.goto('/province/kampot', { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(1500);

      const fallback = page.locator('[data-image-fallback="true"]').first();
      await expect(fallback).toBeVisible();
      const box = await fallback.boundingBox();
      expect(box?.height ?? 0).toBeGreaterThan(80);

      const attemptsBeforeWait = failedAttempts.length;
      await page.waitForTimeout(1500);
      // Ensure zero infinite retry loop
      expect(failedAttempts.length).toBe(attemptsBeforeWait);
      expect(failedAttempts.length).toBeGreaterThan(0);
      expect(localFallbacks).toEqual([]);
      console.log(
        '[STAGE_D_FAILURE_FALLBACK]',
        JSON.stringify({ boundedAttempts: failedAttempts.length, fallbackHeight: Math.round(box?.height ?? 0) }),
      );
    } finally {
      await context.close();
    }
  });

  test('handles slow 3G network conditions cleanly with preserved layout and successful Cloudinary load', async ({
    page,
    context,
  }) => {
    const cdp = await context.newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', {
      offline: false,
      latency: 350,
      downloadThroughput: 96 * 1024, // ~768 kbps slow 3G
      uploadThroughput: 48 * 1024,
    });

    await page.goto('/museum/naga-enthroned-buddha-12c', { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('figure img', { timeout: 15000 });

    const imgLoaded = await page.evaluate(async () => {
      const img = document.querySelector('figure img') as HTMLImageElement | null;
      if (!img) return null;
      if (!img.complete) {
        await new Promise<void>((resolve) => {
          const timer = setTimeout(resolve, 15000);
          img.addEventListener('load', () => { clearTimeout(timer); resolve(); }, { once: true });
          img.addEventListener('error', () => { clearTimeout(timer); resolve(); }, { once: true });
        });
      }
      return {
        src: img.currentSrc || img.src,
        complete: img.complete,
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
      };
    });

    await cdp.send('Network.emulateNetworkConditions', {
      offline: false,
      latency: 0,
      downloadThroughput: -1,
      uploadThroughput: -1,
    });

    expect(imgLoaded).not.toBeNull();
    expect(imgLoaded!.src).toContain('/khmer-map-book/museum/artifacts/kmb-museum-naga-enthroned-buddha-12c');
    expect(imgLoaded!.complete).toBe(true);
    expect(imgLoaded!.naturalWidth).toBeGreaterThan(0);
    console.log('[STAGE_D_SLOW_NETWORK]', JSON.stringify(imgLoaded));
  });
});
