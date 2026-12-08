import { z } from 'zod';
import { CoordinatesSchema, HistoricalPeriodIdSchema, LocalizedTextSchema } from './atlas.schema';

/**
 * Epistemic clarity badge distinguishing historical fact, archaeological interpretation,
 * scholarly disagreement, approximate chronology, and cultural legend/religion.
 */
export const EvidenceLevelSchema = z.enum([
  'established-evidence',
  'archaeological-interpretation',
  'scholarly-debate',
  'approximate-date',
  'traditional-legend',
  'religious-narrative',
]);
export type EvidenceLevel = z.infer<typeof EvidenceLevelSchema>;

export const ContentDepthLevelSchema = z.enum([
  'quick-overview', // Level 1: 100–200 words
  'full-article', // Level 2: 600–1,500 words
  'deep-exploration', // Level 3: 2,000–5,000+ words
]);
export type ContentDepthLevel = z.infer<typeof ContentDepthLevelSchema>;

export const TranslationReviewStatusSchema = z.enum([
  'verified',
  'native-khmer-review-needed',
  'summary-only',
]);
export type TranslationReviewStatus = z.infer<typeof TranslationReviewStatusSchema>;

export const LibraryCollectionIdSchema = z.enum([
  'cambodian-history',
  'khmer-empire',
  'temples-architecture',
  'ancient-engineering',
  'everyday-life-society',
  'provincial-histories',
  'geography-nature',
  'culture-arts-literature',
  'mythology-traditions',
  'epigraphy-language',
]);
export type LibraryCollectionId = z.infer<typeof LibraryCollectionIdSchema>;

export const BookSectionSchema = z.object({
  id: z.string().min(1),
  heading: LocalizedTextSchema,
  paragraphs: z.array(LocalizedTextSchema).min(1),
  evidenceLevel: EvidenceLevelSchema.default('established-evidence'),
  uncertaintyNote: LocalizedTextSchema.optional(),
  sourceIds: z.array(z.string().min(1)).default([]),
  glossaryTermIds: z.array(z.string()).default([]),
  photoId: z.string().optional(),
  relatedLandmarkIds: z.array(z.string()).default([]),
  relatedProvinceIds: z.array(z.string()).default([]),
});
export type BookSection = z.infer<typeof BookSectionSchema>;

export const BookChapterSchema = z.object({
  id: z.string().min(1),
  number: z.number().int().positive(),
  title: LocalizedTextSchema,
  subtitle: LocalizedTextSchema.optional(),
  quickOverview: LocalizedTextSchema,
  sections: z.array(BookSectionSchema).min(1),
  keyTakeaways: z.array(LocalizedTextSchema).default([]),
  mapFocus: z
    .object({
      label: LocalizedTextSchema,
      coordinates: CoordinatesSchema,
      zoom: z.number().min(5).max(17).default(10),
      provinceId: z.string().optional(),
      landmarkId: z.string().optional(),
    })
    .optional(),
  sourceIds: z.array(z.string().min(1)).min(1),
  relatedFigureIds: z.array(z.string()).default([]),
  relatedInscriptionIds: z.array(z.string()).default([]),
  relatedEventIds: z.array(z.string()).default([]),
  audioArticleId: z.string().optional(),
});
export type BookChapter = z.infer<typeof BookChapterSchema>;

export const DigitalBookSchema = z.object({
  id: z.string().min(1),
  bookNumber: z.string().optional(), // e.g., "Book I", "Flagship Monograph"
  collectionId: LibraryCollectionIdSchema,
  depthLevel: ContentDepthLevelSchema,
  title: LocalizedTextSchema,
  subtitle: LocalizedTextSchema,
  introduction: LocalizedTextSchema,
  coverPhotoEntity: z
    .object({
      scope: z.enum(['provinces', 'landmarks']),
      entityId: z.string(),
    })
    .optional(),
  coverAccent: z.string().default('#193c34'),
  periodIds: z.array(HistoricalPeriodIdSchema).default([]),
  relatedProvinceIds: z.array(z.string()).default([]),
  relatedLandmarkIds: z.array(z.string()).default([]),
  translationReviewStatus: TranslationReviewStatusSchema.default('native-khmer-review-needed'),
  lastReviewedAt: z.string(),
  sourceIds: z.array(z.string().min(1)).min(1),
  chapters: z.array(BookChapterSchema).min(1),
});
export type DigitalBook = z.infer<typeof DigitalBookSchema>;

export interface DigitalBookCatalogEntry {
  id: string;
  bookNumber?: string;
  collectionId: LibraryCollectionId;
  depthLevel: ContentDepthLevel;
  title: { en: string; km: string };
  subtitle: { en: string; km: string };
  summary: { en: string; km: string };
  coverPhotoEntity?: { scope: 'provinces' | 'landmarks'; entityId: string };
  coverAccent: string;
  periodIds: string[];
  chapterCount: number;
  estimatedReadMinutes: number;
  wordCountEn: number;
  translationReviewStatus: TranslationReviewStatus;
  sourceIds: string[];
  relatedLandmarkIds: string[];
  relatedProvinceIds: string[];
  audioArticleId?: string;
  load: () => Promise<DigitalBook>;
}

/** Historical Events Encyclopedia */
export const HistoricalEventSchema = z.object({
  id: z.string().min(1),
  dateLabel: LocalizedTextSchema,
  startYear: z.number().int(),
  endYear: z.number().int().optional(),
  isApproximateDate: z.boolean().default(false),
  periodId: HistoricalPeriodIdSchema,
  title: LocalizedTextSchema,
  summary: LocalizedTextSchema,
  causes: LocalizedTextSchema,
  consequences: LocalizedTextSchema,
  evidenceLevel: EvidenceLevelSchema.default('established-evidence'),
  coordinates: CoordinatesSchema.optional(),
  locationLabel: LocalizedTextSchema,
  relatedProvinceIds: z.array(z.string()).default([]),
  relatedLandmarkIds: z.array(z.string()).default([]),
  relatedFigureIds: z.array(z.string()).default([]),
  relatedBookId: z.string().optional(),
  sourceIds: z.array(z.string().min(1)).min(1),
});
export type HistoricalEvent = z.infer<typeof HistoricalEventSchema>;

/** Ancient Khmer Inscriptions Explorer (CIK / EFEO) */
export const KhmerInscriptionSchema = z.object({
  id: z.string().min(1),
  kNumber: z.string().min(1), // e.g., "K.557 / K.600", "K.235", "IMA 38"
  title: LocalizedTextSchema,
  dateLabel: LocalizedTextSchema,
  yearCe: z.number().int().optional(),
  periodId: HistoricalPeriodIdSchema,
  languages: z.array(z.enum(['Old Khmer', 'Sanskrit', 'Middle Khmer', 'Pali'])).min(1),
  script: LocalizedTextSchema,
  siteName: LocalizedTextSchema,
  provinceId: z.string().optional(),
  relatedLandmarkId: z.string().optional(),
  associatedRulerIds: z.array(z.string()).default([]),
  summary: LocalizedTextSchema,
  historicalSignificance: LocalizedTextSchema,
  excerptNote: LocalizedTextSchema.optional(),
  uncertaintyNote: LocalizedTextSchema.optional(),
  rightsNote: z.string().min(1),
  sourceUrl: z.string().url(),
  sourceIds: z.array(z.string().min(1)).min(1),
});
export type KhmerInscription = z.infer<typeof KhmerInscriptionSchema>;

/** Historical Knowledge Graph */
export type GraphNodeType =
  | 'king'
  | 'figure'
  | 'temple'
  | 'capital'
  | 'event'
  | 'inscription'
  | 'period'
  | 'style';

export interface HistoricalGraphNode {
  id: string;
  type: GraphNodeType;
  labelEn: string;
  labelKm: string;
  subtitleEn: string;
  subtitleKm: string;
  periodId?: string;
  routePath?: string;
  bookId?: string;
  sourceIds: string[];
}

export interface HistoricalGraphEdge {
  id: string;
  from: string;
  to: string;
  relationEn: string;
  relationKm: string;
  evidenceNoteEn: string;
  evidenceNoteKm: string;
  sourceIds: string[];
}

/** Guided Learning Paths */
export interface LearningPathStep {
  id: string;
  kind: 'read' | 'listen' | 'explore-map' | 'quiz';
  titleEn: string;
  titleKm: string;
  descriptionEn: string;
  descriptionKm: string;
  targetRoute: string;
  audioArticleId?: string;
  estimatedMinutes: number;
}

export interface LearningPath {
  id: string;
  title: { en: string; km: string };
  subtitle: { en: string; km: string };
  level: 'beginner' | 'intermediate' | 'deep-study';
  estimatedMinutes: number;
  accentColor: string;
  steps: LearningPathStep[];
}
