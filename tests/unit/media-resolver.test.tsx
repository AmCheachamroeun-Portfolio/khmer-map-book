import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { HISTORICAL_MEDIA } from '@/data/historical-comparisons';
import { PANORAMA_MANIFEST, PHOTO_MANIFEST } from '@/data/media';
import { MUSEUM_MEDIA } from '@/data/museum-artifacts';
import {
  CLOUDINARY_CONTROLLED_WIDTHS,
  getCloudinaryRuntimeStats,
  isTrustedCloudinaryImageUrl,
  lookupCloudinaryAsset,
  resolveAudioUrl,
  resolveImageResponsiveProps,
  resolveImageUrl,
  resolveMediaUrl,
  resolveOfflineImageUrls,
} from '@/services/mediaResolver';
import { isCacheableOfflineUrl } from '@/services/offline';

describe('Cloudinary Media Resolver, Thumbnail Mapping & ResponsiveImage', () => {
  it('maps 100% of all 191 canonical assets and 185 thumbnails to khmer-map-book/ on df3cyznc', () => {
    const stats = getCloudinaryRuntimeStats();
    expect(stats.cloudName).toBe('df3cyznc');
    expect(stats.namespace).toBe('khmer-map-book');
    expect(stats.canonicalCount).toBe(191);
    expect(stats.thumbnailMappingCount).toBe(185);

    // Every atlas photo + paired thumbnail (173)
    for (const ph of PHOTO_MANIFEST.photos) {
      const fullLookup = lookupCloudinaryAsset(ph.src);
      const thumbLookup = lookupCloudinaryAsset(ph.thumbSrc);
      expect(fullLookup, `Missing canonical mapping for ${ph.src}`).not.toBeNull();
      expect(thumbLookup, `Missing thumb mapping for ${ph.thumbSrc}`).not.toBeNull();
      expect(thumbLookup!.canonicalPath).toBe(fullLookup!.canonicalPath);
      expect(thumbLookup!.entry.p).toBe(fullLookup!.entry.p);
      expect(thumbLookup!.entry.v).toBe(fullLookup!.entry.v);

      const fullUrl = resolveImageUrl(ph.src, 'detail');
      const thumbUrl = resolveImageUrl(ph.thumbSrc, 'landmark-card');
      expect(fullUrl).toMatch(/^https:\/\/res\.cloudinary\.com\/df3cyznc\/image\/upload\/f_auto,q_auto/);
      expect(fullUrl).toContain('/khmer-map-book/');
      expect(fullUrl).not.toContain('/portfolio/');
      expect(thumbUrl).toContain(`/khmer-map-book/${fullLookup!.entry.p}`);
      expect(thumbUrl).not.toContain('-thumb');
    }

    // Every museum plate + paired thumbnail (8)
    for (const media of Object.values(MUSEUM_MEDIA)) {
      const fullLookup = lookupCloudinaryAsset(media.src);
      const thumbLookup = lookupCloudinaryAsset(media.thumbSrc);
      expect(fullLookup).not.toBeNull();
      expect(thumbLookup).not.toBeNull();
      expect(thumbLookup!.canonicalPath).toBe(fullLookup!.canonicalPath);
      expect(fullLookup!.entry.k).toBe(1);
    }

    // Every historical archive print + paired thumbnail (4)
    for (const media of Object.values(HISTORICAL_MEDIA)) {
      const fullLookup = lookupCloudinaryAsset(media.src);
      const thumbLookup = lookupCloudinaryAsset(media.thumbSrc);
      expect(fullLookup).not.toBeNull();
      expect(thumbLookup).not.toBeNull();
      expect(thumbLookup!.canonicalPath).toBe(fullLookup!.canonicalPath);
      expect(fullLookup!.entry.k).toBe(1);
    }

    // Every 360° panorama cubemap face (6) preserves exact 1024x1024 without resizing/cropping
    for (const pano of PANORAMA_MANIFEST.panoramas) {
      if (!pano.faces) continue;
      for (const facePath of Object.values(pano.faces)) {
        const faceProps = resolveImageResponsiveProps(facePath, 'panorama-face');
        expect(faceProps.isCloudinary).toBe(true);
        expect(faceProps.width).toBe(1024);
        expect(faceProps.height).toBe(1024);
        expect(faceProps.srcSet).toBeUndefined();
        expect(faceProps.src).toMatch(
          /^https:\/\/res\.cloudinary\.com\/df3cyznc\/image\/upload\/f_auto,q_auto\/v\d+\/khmer-map-book\/museum\/panoramas\/kmb-panorama-/,
        );
        expect(faceProps.src).not.toContain('w_');
        expect(faceProps.src).not.toContain('c_crop');
        expect(faceProps.src).not.toContain('c_fill');
      }
    }
  });

  it('uses only controlled widths, applies c_limit, and never upscales smaller originals', () => {
    const controlledSet = new Set<number>(CLOUDINARY_CONTROLLED_WIDTHS);

    // 1400px wide canonical image
    const heroProps = resolveImageResponsiveProps(
      '/images/landmarks/angkor-wat/angkor-wat-hero.webp',
      'detail',
    );
    expect(heroProps.isCloudinary).toBe(true);
    expect(heroProps.src).toContain('f_auto,q_auto,c_limit,w_1200');
    expect(heroProps.srcSet).toBeTruthy();

    for (const part of heroProps.srcSet!.split(',')) {
      const match = part.trim().match(/c_limit,w_(\d+)/);
      if (match) {
        expect(controlledSet.has(Number(match[1]))).toBe(true);
      }
      expect(part).not.toContain('c_crop');
      expect(part).not.toContain('c_fill');
    }

    // Smaller original image (624x460): requesting 'detail' (1200) or 'hero' (1920) must NOT upscale
    const smallMuseum = resolveImageResponsiveProps(
      '/images/museum/west-mebon-reclining-vishnu.webp',
      'detail',
    );
    expect(smallMuseum.width).toBe(624);
    expect(smallMuseum.src).not.toContain('w_1200');
    expect(smallMuseum.src).not.toContain('w_640');
    expect(smallMuseum.src).toContain('/f_auto,q_auto/v');
    if (smallMuseum.srcSet) {
      expect(smallMuseum.srcSet).not.toContain('w_1200');
      expect(smallMuseum.srcSet).not.toContain('w_640');
      expect(smallMuseum.srcSet).toContain('624w');
    }
  });

  it('preserves local paths for unmigrated assets and supports instant local rollback mode', () => {
    expect(resolveMediaUrl('/brand/favicon-192.png')).toBe('/brand/favicon-192.png');
    expect(resolveMediaUrl('/models/khmer-garuda-finial-12c.glb')).toBe(
      '/models/khmer-garuda-finial-12c.glb',
    );
    expect(
      resolveAudioUrl({
        localPath: '/audio/en/books/audiobook-book-angkor-wat-en.mp3',
        remoteUrl: null,
      }),
    ).toBe('/audio/en/books/audiobook-book-angkor-wat-en.mp3');

    // Explicit local rollback mode
    expect(
      resolveImageUrl('/images/landmarks/angkor-wat/angkor-wat-hero.webp', 'detail', 'local'),
    ).toBe('/images/landmarks/angkor-wat/angkor-wat-hero.webp');
  });

  it('restricts offline caching to same-origin and trusted khmer-map-book Cloudinary URLs only', () => {
    const trusted = resolveImageUrl('/images/landmarks/angkor-wat/angkor-wat-hero.webp', 'detail');
    expect(isTrustedCloudinaryImageUrl(trusted)).toBe(true);
    expect(isCacheableOfflineUrl(trusted)).toBe(true);
    expect(isCacheableOfflineUrl('/geo/provinces/cambodia-adm1.geojson')).toBe(true);

    // Must reject portfolio/* namespace, other clouds, and third-party map tiles
    expect(
      isCacheableOfflineUrl(
        'https://res.cloudinary.com/df3cyznc/image/upload/v1/portfolio/cashcompass/cover.webp',
      ),
    ).toBe(false);
    expect(
      isCacheableOfflineUrl(
        'https://res.cloudinary.com/othercloud/image/upload/v1/khmer-map-book/test.webp',
      ),
    ).toBe(false);
    expect(isCacheableOfflineUrl('https://tiles.openfreemap.org/planet/0/0/0.pbf')).toBe(false);

    // Offline URL deduplication for canonical + paired thumb input
    const offlineUrls = resolveOfflineImageUrls([
      '/images/landmarks/angkor-wat/angkor-wat-hero.webp',
      '/images/landmarks/angkor-wat/angkor-wat-hero-thumb.webp',
    ]);
    expect(offlineUrls).toHaveLength(2); // landmark-card (w_480) + detail (w_1200)
    expect(offlineUrls.every((u) => isTrustedCloudinaryImageUrl(u))).toBe(true);
  });

  it('renders ResponsiveImage with srcSet, lazy/eager loading, and bounded error fallback without infinite loops', () => {
    const { rerender } = render(
      <ResponsiveImage
        src="/images/landmarks/angkor-wat/angkor-wat-hero-thumb.webp"
        alt="Angkor Wat at sunrise"
        preset="landmark-card"
        className="aspect-[16/10] w-full"
      />,
    );

    const img = screen.getByAltText('Angkor Wat at sunrise') as HTMLImageElement;
    expect(img.src).toContain('https://res.cloudinary.com/df3cyznc/image/upload/');
    expect(img.src).toContain('/khmer-map-book/heritage/temples/kmb-temple-angkor-wat-hero');
    expect(img.getAttribute('loading')).toBe('lazy');
    expect(img.getAttribute('srcset')).toBeTruthy();

    // Simulate Cloudinary request failure -> renders accessible bounded fallback, no local retry loop
    fireEvent.error(img);
    const fallback = screen.getByRole('img', { name: 'Angkor Wat at sunrise' });
    expect(fallback.getAttribute('data-image-fallback')).toBe('true');
    expect(screen.queryByAltText('Angkor Wat at sunrise')).toBeNull();

    // Navigating to a new priority image resets fallback state and uses eager loading
    rerender(
      <ResponsiveImage
        src="/images/provinces/phnom-penh/phnom-penh-1.webp"
        alt="Phnom Penh"
        preset="province-card"
        priority
      />,
    );
    const nextImg = screen.getByAltText('Phnom Penh') as HTMLImageElement;
    expect(nextImg.getAttribute('loading')).toBe('eager');
    expect(nextImg.src).toContain('/khmer-map-book/geography/provinces/kmb-province-phnom-penh-01');
  });
});
