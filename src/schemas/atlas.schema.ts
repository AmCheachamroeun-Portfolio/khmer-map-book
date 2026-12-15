import { z } from 'zod';

export const LocalizedTextSchema = z.object({
  en: z.string().min(1),
  km: z.string().min(1),
});

export type LocalizedText = z.infer<typeof LocalizedTextSchema>;

export const CoordinatesSchema = z.tuple([
  z.number().min(101.5).max(108.5), // Longitude in/around Cambodia
  z.number().min(9.5).max(15.2), // Latitude in/around Cambodia
]);

export const BBoxSchema = z.tuple([z.number(), z.number(), z.number(), z.number()]);

export const ProvinceRegionSchema = z.enum([
  'plains',
  'tonle-sap',
  'coastal',
  'plateau-mountain',
]);
export type ProvinceRegion = z.infer<typeof ProvinceRegionSchema>;

export const HistoricalPeriodIdSchema = z.enum([
  'prehistoric-funan',
  'chenla',
  'early-angkor',
  'classical-angkor',
  'bayon-late-angkor',
  'post-angkor',
  'modern-cambodia',
]);
export type HistoricalPeriodId = z.infer<typeof HistoricalPeriodIdSchema>;

export const LandmarkCategorySchema = z.enum([
  'ancient-temple',
  'archaeological-site',
  'historical-monument',
  'religious-site',
  'cultural-landmark',
  'museum',
  'mountain',
  'waterfall',
  'national-park',
  'wildlife',
  'lake',
  'river',
  'island',
  'beach',
  'natural-landscape',
]);
export type LandmarkCategory = z.infer<typeof LandmarkCategorySchema>;

export const UnescoStatusSchema = z.enum([
  'world-heritage',
  'tentative',
  'national-heritage',
  'none',
]);
export type UnescoStatus = z.infer<typeof UnescoStatusSchema>;

export const SourceCategorySchema = z.enum([
  'cambodian-institution',
  'unesco-heritage',
  'academic-archaeology',
  'epigraphy-archive',
  'geographic-environmental',
  'museum-media',
]);
export type SourceCategory = z.infer<typeof SourceCategorySchema>;

export const DataSourceSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  author: z.string().optional(),
  organization: z.string().min(1),
  url: z.string().url(),
  referenceYear: z.string().min(4),
  license: z.string().min(1),
  category: SourceCategorySchema.optional(),
  accessDate: z.string().optional(),
  verificationStatus: z.enum(['verified-accessible', 'verified-published-reference']).optional(),
  sectionOrPages: z.string().optional(),
  notes: z.string().optional(),
});
export type DataSource = z.infer<typeof DataSourceSchema>;

export const ProvinceProfileSchema = z.object({
  id: z.string().min(1),
  name: LocalizedTextSchema,
  isoCode: z.string().regex(/^KH-\d{1,2}$/),
  capital: LocalizedTextSchema,
  region: ProvinceRegionSchema,
  isCapitalMunicipality: z.boolean().default(false),
  coordinates: CoordinatesSchema,
  bbox: BBoxSchema,
  areaKm2: z.number().positive(),
  population: z.object({
    total: z.number().int().positive(),
    year: z.number().int(),
    sourceType: z.enum(['official-survey', 'official-census']),
    census2019: z.number().int().positive(),
  }),
  populationDensity: z.number().positive(),
  districtCount: z.number().int().positive(),
  overview: LocalizedTextSchema,
  geography: z.object({
    terrain: LocalizedTextSchema,
    mountains: z.array(z.string()),
    rivers: z.array(z.string()),
    lakes: z.array(z.string()),
    climate: LocalizedTextSchema,
    naturalResources: LocalizedTextSchema,
    neighbors: z.array(z.string()),
  }),
  historyAndCulture: z.object({
    summary: LocalizedTextSchema,
    culturalIdentity: LocalizedTextSchema,
    traditions: z.array(LocalizedTextSchema),
    milestones: z.array(
      z.object({
        period: z.string(),
        event: LocalizedTextSchema,
      }),
    ),
  }),
  economy: z.object({
    summary: LocalizedTextSchema,
    keyProducts: z.array(LocalizedTextSchema),
    sectors: z.array(LocalizedTextSchema),
    transport: LocalizedTextSchema,
  }),
  sourceIds: z.array(z.string().min(1)).min(1),
});
export type ProvinceProfile = z.infer<typeof ProvinceProfileSchema>;

export const DistrictRecordSchema = z.object({
  id: z.string().min(1),
  nameEn: z.string().min(1),
  nameKm: z.string().min(1).optional(),
  fullAdminNameKm: z.string().min(1).optional(),
  provinceId: z.string().min(1),
  provinceNameEn: z.string().min(1),
  provinceNameKm: z.string().min(1),
  adminType: z.enum(['district', 'municipality', 'khan']),
  centroid: CoordinatesSchema,
  bbox: BBoxSchema,
  shapeId: z.string(),
  altSpellings: z.array(z.string()).optional(),
  boundaryStatus: z
    .enum(['verified-2014-polygon', 'post-2014-no-polygon'])
    .default('verified-2014-polygon'),
  establishedYear: z.number().int().optional(),
  subDecreeNote: z.string().optional(),
  subDecreeNoteKm: z.string().optional(),
  splitFromDistrictIds: z.array(z.string()).optional(),
});
export type DistrictRecord = z.infer<typeof DistrictRecordSchema>;

export const TempleMetadataSchema = z.object({
  alternativeNames: z.array(z.string()).default([]),
  constructionPeriod: LocalizedTextSchema,
  associatedKing: LocalizedTextSchema,
  historicalEra: LocalizedTextSchema,
  architecturalStyle: LocalizedTextSchema,
  originalDedication: LocalizedTextSchema,
  laterSignificance: LocalizedTextSchema,
  architecturalFeatures: LocalizedTextSchema,
  archaeologicalSignificance: LocalizedTextSchema,
  heritageRecognition: LocalizedTextSchema,
  conservation: LocalizedTextSchema,
  visitorInfo: LocalizedTextSchema,
  uncertaintyNote: LocalizedTextSchema.optional(),
});
export type TempleMetadata = z.infer<typeof TempleMetadataSchema>;

export const NatureMetadataSchema = z.object({
  elevationMeters: z.number().optional(),
  ecosystem: LocalizedTextSchema,
  biodiversity: LocalizedTextSchema,
  bestSeason: LocalizedTextSchema,
  conservationStatus: LocalizedTextSchema,
});
export type NatureMetadata = z.infer<typeof NatureMetadataSchema>;

export const LandmarkSchema = z.object({
  id: z.string().min(1),
  name: LocalizedTextSchema,
  provinceId: z.string().min(1),
  districtName: z.string().optional(),
  coordinates: CoordinatesSchema,
  category: LandmarkCategorySchema,
  periodId: HistoricalPeriodIdSchema.optional(),
  unescoStatus: UnescoStatusSchema.default('none'),
  summary: LocalizedTextSchema,
  history: LocalizedTextSchema,
  culturalSignificance: LocalizedTextSchema,
  templeMeta: TempleMetadataSchema.optional(),
  natureMeta: NatureMetadataSchema.optional(),
  modelId: z.string().optional(),
  sourceIds: z.array(z.string().min(1)).min(1),
});
export type Landmark = z.infer<typeof LandmarkSchema>;

export const HistoricalPeriodSchema = z.object({
  id: HistoricalPeriodIdSchema,
  name: LocalizedTextSchema,
  dateRange: LocalizedTextSchema,
  startYear: z.number().int(),
  endYear: z.number().int(),
  associatedRulers: z.array(LocalizedTextSchema),
  summary: LocalizedTextSchema,
  culturalMilestones: z.array(LocalizedTextSchema),
  uncertaintyNote: LocalizedTextSchema.optional(),
  color: z.string(),
  sourceIds: z.array(z.string().min(1)).min(1),
});
export type HistoricalPeriod = z.infer<typeof HistoricalPeriodSchema>;

export const PhotoEntrySchema = z.object({
  id: z.string().min(1),
  scope: z.enum(['provinces', 'landmarks']),
  entityId: z.string().min(1),
  src: z.string().startsWith('/images/'),
  thumbSrc: z.string().startsWith('/images/'),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  thumbWidth: z.number().int().positive(),
  thumbHeight: z.number().int().positive(),
  fileSizeBytes: z.number().int().positive(),
  originalWidth: z.number().int().positive(),
  originalHeight: z.number().int().positive(),
  captionEn: z.string().min(1),
  captionKm: z.string().min(1),
  altEn: z.string().min(1),
  altKm: z.string().min(1),
  photographer: z.string().min(1),
  photographerUrl: z.string().url().optional(),
  license: z.string().min(1),
  licenseUrl: z.string(),
  sourceOrganization: z.string().min(1),
  sourceUrl: z.string().url(),
  wikimediaFile: z.string().min(1).optional(),
  modifications: z.string(),
  modificationsKm: z.string().optional(),
  originalSha256: z.string().regex(/^[0-9a-f]{64}$/).optional(),
  sha256: z.string().min(10),
  retrievedAt: z.string().min(8),
  capturedDate: z.string().date().optional(),
  publishedDate: z.string().date().optional(),
  verifiedAt: z.string().date().optional(),
});
export type PhotoEntry = z.infer<typeof PhotoEntrySchema>;

export const ModelViewpointSchema = z.object({
  id: z.string().min(1),
  labelEn: z.string().min(1),
  labelKm: z.string().min(1),
  position: z.tuple([z.number(), z.number(), z.number()]),
  target: z.tuple([z.number(), z.number(), z.number()]),
});

export const ModelAnnotationSchema = z.object({
  id: z.string().min(1),
  position: z.tuple([z.number(), z.number(), z.number()]),
  titleEn: z.string().min(1),
  titleKm: z.string().min(1),
  bodyEn: z.string().min(1),
});

export const ModelEntrySchema = z.object({
  id: z.string().min(1),
  titleEn: z.string().min(1),
  titleKm: z.string().min(1),
  descriptionEn: z.string().min(1),
  descriptionKm: z.string().min(1),
  path: z.string().startsWith('/models/'),
  format: z.enum(['glb', 'gltf']),
  fileSizeBytes: z.number().int().positive(),
  triangleCount: z.number().int().positive(),
  vertexCount: z.number().int().positive(),
  associatedLandmarkIds: z.array(z.string()),
  periodEn: z.string(),
  periodKm: z.string(),
  sourceOrganization: z.string().min(1),
  sourceUrl: z.string().url(),
  museumRecordUrl: z.string().url().optional(),
  license: z.string().min(1),
  licenseUrl: z.string().url(),
  modifications: z.string(),
  retrievedAt: z.string(),
  viewpoints: z.array(ModelViewpointSchema),
  annotations: z.array(ModelAnnotationSchema),
});
export type ModelEntry = z.infer<typeof ModelEntrySchema>;

export const UserCollectionSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(80),
  description: z.string().max(240).default(''),
  itemIds: z.array(
    z.object({
      type: z.enum(['province', 'landmark']),
      id: z.string().min(1),
    }),
  ),
  createdAt: z.string(),
});
export type UserCollection = z.infer<typeof UserCollectionSchema>;
