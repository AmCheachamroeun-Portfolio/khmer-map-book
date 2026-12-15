export type MediaKind = 'image' | 'audio' | 'video' | 'model-3d' | 'document' | 'other';

export type StorageDestination =
  | 'cloudinary'
  | 'local'
  | 'derivative-skip'
  | 'separate-evaluation'
  | 'exclude-license';

export type MigrationStatus =
  | 'planned'
  | 'uploaded'
  | 'skipped-existing'
  | 'skipped-duplicate'
  | 'failed'
  | 'excluded-local'
  | 'excluded-derivative'
  | 'excluded-evaluation'
  | 'excluded-license';

export type VerificationStatus = 'pending' | 'verified' | 'mismatch' | 'missing' | 'not-applicable';

export interface InventoryAssetRecord {
  id: string;
  originalLocalPath: string;
  originalFilename: string;
  publicWebPath: string | null;
  mediaKind: MediaKind;
  format: string;
  fileSizeBytes: number;
  width: number | null;
  height: number | null;
  durationSec: number | null;
  category: string;
  subCategory: string;
  sha256: string | null;
  referencedBy: string[];
  usageStatus: 'referenced' | 'unreferenced' | 'manifest-only-gitignored';
  duplicateStatus: 'unique' | 'duplicate-of-canonical' | 'thumbnail-derivative';
  duplicateOfPath: string | null;
  sourceOrganization: string | null;
  attribution: string | null;
  sourceUrl: string | null;
  license: string | null;
  licenseUrl: string | null;
  licenseApproved: boolean;
  licenseNotes: string | null;
  proposedCloudinaryFolder: string | null;
  proposedCloudinaryAssetName: string | null;
  proposedCloudinaryPublicId: string | null;
  recommendedDestination: StorageDestination;
  destinationReason: string;
  migrationStatus: MigrationStatus;
}

export interface CloudinaryManifestEntry {
  assetId: string;
  originalLocalPath: string;
  publicWebPath: string;
  pairedThumbWebPath: string | null;
  pairedThumbLocalPath: string | null;
  pairedThumbSizeBytes: number;
  originalFilename: string;
  cloudinaryAssetId: string | null;
  cloudinaryPublicId: string;
  cloudinaryAssetName: string;
  cloudinaryAssetFolder: string;
  resourceType: 'image';
  version: number | null;
  secureUrl: string | null;
  format: string;
  width: number | null;
  height: number | null;
  fileSizeBytes: number;
  sha256: string;
  category: string;
  subCategory: string;
  entityScope: 'provinces' | 'landmarks' | 'museum' | 'historical' | 'panoramas';
  entityId: string;
  sourceOrganization: string | null;
  attribution: string | null;
  sourceUrl: string | null;
  photographerUrl?: string;
  capturedDate?: string;
  publishedDate?: string;
  originalSha256?: string;
  license: string;
  licenseUrl: string | null;
  licenseApproved: boolean;
  migrationStatus: MigrationStatus;
  verificationStatus: VerificationStatus;
  uploadedAt: string | null;
  verifiedAt: string | null;
  lastError: string | null;
}

export interface CloudinaryMigrationManifest {
  schemaVersion: 1;
  project: 'khmer-map-book';
  cloudName: 'df3cyznc';
  projectNamespace: 'khmer-map-book';
  reservedPortfolioNamespace: 'portfolio/khmer-map-book';
  assetPrefix: 'kmb-';
  folderMode: 'dynamic' | 'fixed' | 'unknown';
  generatedAt: string;
  updatedAt: string;
  summary: {
    totalCanonicalAssets: number;
    totalCanonicalBytes: number;
    totalPairedThumbnailFiles: number;
    totalPairedThumbnailBytes: number;
    totalReclaimableLocalFiles: number;
    totalReclaimableLocalBytes: number;
    byFolder: Record<string, { count: number; bytes: number }>;
    statusCounts: Record<string, number>;
    verificationCounts: Record<string, number>;
  };
  assets: CloudinaryManifestEntry[];
}

export interface AssetInventoryReport {
  schemaVersion: 1;
  generatedAt: string;
  project: 'khmer-map-book';
  cloudName: 'df3cyznc';
  projectNamespace: 'khmer-map-book';
  reservedPortfolioNamespace: 'portfolio/khmer-map-book';
  summary: {
    totalDiskMediaFiles: number;
    totalDiskMediaBytes: number;
    images: {
      totalFiles: number;
      totalBytes: number;
      canonicalContentFiles: number;
      canonicalContentBytes: number;
      thumbnailDerivativeFiles: number;
      thumbnailDerivativeBytes: number;
      brandFiles: number;
      brandBytes: number;
    };
    audio: {
      onDiskFiles: number;
      onDiskBytes: number;
      manifestIndexedFiles: number;
      manifestIndexedBytes: number;
      manifestTotalDurationSec: number;
    };
    video: { totalFiles: number; totalBytes: number };
    models3d: {
      totalFiles: number;
      totalBytes: number;
      runtimeFiles: number;
      runtimeBytes: number;
      rawSourceFiles: number;
      rawSourceBytes: number;
    };
    documentsPdf: { totalFiles: number; totalBytes: number };
    byCategory: Record<string, { files: number; bytes: number }>;
    byDestination: Record<string, { files: number; bytes: number }>;
    duplicates: {
      exactShaDuplicateGroups: number;
      exactShaDuplicateFiles: number;
      exactShaDuplicateBytes: number;
      thumbnailDerivativeFiles: number;
      thumbnailDerivativeBytes: number;
    };
    potentiallyUnused: {
      count: number;
      bytes: number;
      paths: string[];
    };
    licensing: {
      byLicense: Record<string, number>;
      unapprovedCount: number;
      attributionReviewCount: number;
      discrepancyNotes: string[];
    };
    estimatedSavings: {
      migratedCanonicalFiles: number;
      migratedCanonicalBytes: number;
      eliminatedThumbnailFiles: number;
      eliminatedThumbnailBytes: number;
      totalLocalImageFilesRemovedInStageE: number;
      totalLocalStorageReductionBytes: number;
      estimatedProductionBuildReductionBytes: number;
    };
  };
  assets: InventoryAssetRecord[];
  audioManifestSummary: {
    manifestPath: string;
    totalIndexedTracks: number;
    totalIndexedBytes: number;
    totalDurationSec: number;
    onDiskCount: number;
    rightsStatuses: Record<string, number>;
    recommendation: string;
  };
}
