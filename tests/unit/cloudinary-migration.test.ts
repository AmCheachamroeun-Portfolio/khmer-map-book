import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  ASSET_PREFIX,
  PORTFOLIO_PARENT_FOLDER,
  PROJECT_NAMESPACE,
  REQUIRED_CLOUD_NAME,
  RESERVED_PORTFOLIO_NAMESPACE,
  assertValidKmbAssetTarget,
  isLicenseApprovedForMigration,
} from '../../scripts/cloudinary/config';
import type { CloudinaryMigrationManifest } from '../../scripts/cloudinary/types';

const MANIFEST_PATH = path.resolve(process.cwd(), 'src/data/generated/cloudinary-manifest.json');

describe('Khmer Map Book — Cloudinary Namespace Isolation & Manifest Integrity', () => {
  it('enforces root-level khmer-map-book/ namespace and blocks portfolio/ namespace', () => {
    expect(REQUIRED_CLOUD_NAME).toBe('df3cyznc');
    expect(PROJECT_NAMESPACE).toBe('khmer-map-book');
    expect(PORTFOLIO_PARENT_FOLDER).toBe('portfolio');
    expect(RESERVED_PORTFOLIO_NAMESPACE).toBe('portfolio/khmer-map-book');
    expect(ASSET_PREFIX).toBe('kmb-');

    expect(() =>
      assertValidKmbAssetTarget(
        'khmer-map-book/heritage/temples',
        'khmer-map-book/heritage/temples/kmb-temple-angkor-wat-hero',
        'kmb-temple-angkor-wat-hero',
      ),
    ).not.toThrow();

    // Must reject reserved portfolio/khmer-map-book/ showcase namespace
    expect(() =>
      assertValidKmbAssetTarget(
        'portfolio/khmer-map-book/heritage/temples',
        'portfolio/khmer-map-book/heritage/temples/kmb-temple-angkor-wat-hero',
        'kmb-temple-angkor-wat-hero',
      ),
    ).toThrow(/portfolio/i);

    // Must reject sibling portfolio projects
    expect(() =>
      assertValidKmbAssetTarget(
        'portfolio/cashcompass',
        'portfolio/cashcompass/kmb-test',
        'kmb-test',
      ),
    ).toThrow(/portfolio/i);

    // Must reject unrelated root namespaces
    expect(() =>
      assertValidKmbAssetTarget('other-app/images', 'other-app/images/kmb-test', 'kmb-test'),
    ).toThrow(/Namespace violation/);

    // Must reject missing kmb- prefix or invalid casing
    expect(() =>
      assertValidKmbAssetTarget(
        'khmer-map-book/heritage/temples',
        'khmer-map-book/heritage/temples/angkor-wat-hero',
        'angkor-wat-hero',
      ),
    ).toThrow(/Naming violation/);

    expect(() =>
      assertValidKmbAssetTarget(
        'khmer-map-book/heritage/temples',
        'khmer-map-book/heritage/temples/kmb-Angkor_Wat',
        'kmb-Angkor_Wat',
      ),
    ).toThrow(/Naming violation/);

    // Must reject publicId/folder mismatch
    expect(() =>
      assertValidKmbAssetTarget(
        'khmer-map-book/heritage/temples',
        'khmer-map-book/geography/provinces/kmb-temple-angkor-wat-hero',
        'kmb-temple-angkor-wat-hero',
      ),
    ).toThrow(/Public ID mismatch/);
  });

  it('enforces open redistribution license allowlist and rejects restricted assets', () => {
    expect(isLicenseApprovedForMigration('CC0')).toBe(true);
    expect(isLicenseApprovedForMigration('CC0 1.0 Universal (Public Domain)')).toBe(true);
    expect(isLicenseApprovedForMigration('Public domain')).toBe(true);
    expect(isLicenseApprovedForMigration('CC BY 4.0')).toBe(true);
    expect(isLicenseApprovedForMigration('CC BY-SA 4.0')).toBe(true);
    expect(isLicenseApprovedForMigration('GFDL')).toBe(true);

    expect(isLicenseApprovedForMigration('dev-evaluation-only-review-before-redistribution')).toBe(
      false,
    );
    expect(isLicenseApprovedForMigration('CC BY-NC 4.0')).toBe(false);
    expect(isLicenseApprovedForMigration('CC BY-ND 4.0')).toBe(false);
    expect(isLicenseApprovedForMigration('All rights reserved')).toBe(false);
    expect(isLicenseApprovedForMigration('Unknown')).toBe(false);
    expect(isLicenseApprovedForMigration('')).toBe(false);
  });

  it('verifies generated cloudinary-manifest.json uses khmer-map-book/, has 0 duplicates, and 0 portfolio leaks', () => {
    expect(fs.existsSync(MANIFEST_PATH)).toBe(true);
    const manifest = JSON.parse(
      fs.readFileSync(MANIFEST_PATH, 'utf-8'),
    ) as CloudinaryMigrationManifest;

    expect(manifest.cloudName).toBe('df3cyznc');
    expect(manifest.projectNamespace).toBe('khmer-map-book');
    expect(manifest.reservedPortfolioNamespace).toBe('portfolio/khmer-map-book');
    expect(manifest.assetPrefix).toBe('kmb-');
    // 191 images were uploaded in Stage B; Stage I3 adds staged photographs (planned until uploaded).
    const settled = manifest.assets.filter((a) => a.migrationStatus === 'uploaded' || a.migrationStatus === 'skipped-existing');
    expect(settled.length).toBeGreaterThanOrEqual(191);
    expect(manifest.assets.length).toBeGreaterThanOrEqual(191);

    const expectedFolders = [
      'khmer-map-book/geography/landscapes',
      'khmer-map-book/geography/provinces',
      'khmer-map-book/heritage/inscriptions',
      'khmer-map-book/heritage/landmarks',
      'khmer-map-book/heritage/temples',
      'khmer-map-book/history/archive',
      'khmer-map-book/museum/artifacts',
      'khmer-map-book/museum/panoramas',
    ];
    expect(Object.keys(manifest.summary.byFolder).sort()).toEqual(expectedFolders);

    const seenPublicIds = new Set<string>();
    const seenShas = new Set<string>();
    const seenPaths = new Set<string>();

    for (const asset of manifest.assets) {
      expect(asset.cloudinaryAssetFolder.startsWith('khmer-map-book/')).toBe(true);
      expect(asset.cloudinaryPublicId.startsWith('khmer-map-book/')).toBe(true);
      expect(asset.cloudinaryAssetFolder.startsWith('portfolio/')).toBe(false);
      expect(asset.cloudinaryPublicId.startsWith('portfolio/')).toBe(false);
      expect(asset.cloudinaryAssetName.startsWith('kmb-')).toBe(true);
      expect(asset.originalFilename.endsWith('-thumb.webp')).toBe(false);
      expect(asset.licenseApproved).toBe(true);

      assertValidKmbAssetTarget(
        asset.cloudinaryAssetFolder,
        asset.cloudinaryPublicId,
        asset.cloudinaryAssetName,
      );

      expect(seenPublicIds.has(asset.cloudinaryPublicId)).toBe(false);
      expect(seenShas.has(asset.sha256)).toBe(false);
      expect(seenPaths.has(asset.originalLocalPath)).toBe(false);

      if (asset.migrationStatus === 'uploaded' || asset.migrationStatus === 'skipped-existing') {
        expect(asset.cloudinaryAssetId).toBeTruthy();
        expect(typeof asset.version).toBe('number');
        expect(asset.secureUrl).toMatch(
          /^https:\/\/res\.cloudinary\.com\/df3cyznc\/image\/upload\/v\d+\/khmer-map-book\//,
        );
        expect(asset.verificationStatus).toBe('verified');
      }

      seenPublicIds.add(asset.cloudinaryPublicId);
      seenShas.add(asset.sha256);
      seenPaths.add(asset.originalLocalPath);
    }
  });
});
