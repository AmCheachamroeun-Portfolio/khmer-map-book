import { z } from 'zod';
import { CoordinatesSchema, HistoricalPeriodIdSchema, LocalizedTextSchema } from '@/schemas/atlas.schema';

// 1. Story Maps Schema
export const StoryChapterSchema = z.object({
  id: z.string().min(1),
  title: LocalizedTextSchema,
  subtitle: LocalizedTextSchema.optional(),
  body: LocalizedTextSchema,
  historicalNote: LocalizedTextSchema.optional(),
  geographicNote: LocalizedTextSchema.optional(),
  camera: z.object({
    center: CoordinatesSchema,
    zoom: z.number().min(5).max(16),
    pitch: z.number().min(0).max(70).default(45),
    bearing: z.number().min(-180).max(180).default(0),
  }),
  enable3D: z.boolean().default(false),
  highlightLandmarkId: z.string().optional(),
  highlightProvinceId: z.string().optional(),
  photoLandmarkId: z.string().optional(),
  photoProvinceId: z.string().optional(),
});
export type StoryChapter = z.infer<typeof StoryChapterSchema>;

export const StoryMapSchema = z.object({
  id: z.string().min(1),
  title: LocalizedTextSchema,
  subtitle: LocalizedTextSchema,
  summary: LocalizedTextSchema,
  theme: LocalizedTextSchema,
  estimatedMinutes: z.number().int().positive(),
  coverLandmarkId: z.string().optional(),
  coverProvinceId: z.string().optional(),
  chapters: z.array(StoryChapterSchema).min(3),
  sourceIds: z.array(z.string().min(1)).min(1),
});
export type StoryMap = z.infer<typeof StoryMapSchema>;

// 2. Guided Geographic Tours Schema
export const TourStopSchema = z.object({
  landmarkId: z.string().min(1),
  narration: LocalizedTextSchema,
  zoom: z.number().min(7).max(15).default(12.2),
  pitch: z.number().min(0).max(65).default(48),
  bearing: z.number().min(-180).max(180).default(0),
});
export type TourStop = z.infer<typeof TourStopSchema>;

export const GuidedTourSchema = z.object({
  id: z.string().min(1),
  title: LocalizedTextSchema,
  description: LocalizedTextSchema,
  theme: LocalizedTextSchema,
  stops: z.array(TourStopSchema).min(3),
  sourceIds: z.array(z.string().min(1)).min(1),
});
export type GuidedTour = z.infer<typeof GuidedTourSchema>;

// 3. Temple Architecture Explorer Hotspots
export const ArchitectureHotspotSchema = z.object({
  id: z.string().min(1),
  xPercent: z.number().min(5).max(95),
  yPercent: z.number().min(5).max(95),
  title: LocalizedTextSchema,
  category: z.enum(['tower', 'gallery', 'entrance', 'carving', 'material', 'symbolism']),
  explanation: LocalizedTextSchema,
  glossaryTermId: z.string().optional(),
});
export type ArchitectureHotspot = z.infer<typeof ArchitectureHotspotSchema>;

export const TempleArchitectureGuideSchema = z.object({
  landmarkId: z.string().min(1),
  title: LocalizedTextSchema,
  intro: LocalizedTextSchema,
  photoIndex: z.number().int().min(0).default(0),
  hotspots: z.array(ArchitectureHotspotSchema).min(3),
  sourceIds: z.array(z.string().min(1)).min(1),
});
export type TempleArchitectureGuide = z.infer<typeof TempleArchitectureGuideSchema>;

// 4. Digital Heritage Museum Artifacts
export const MuseumArtifactSchema = z.object({
  id: z.string().min(1),
  title: LocalizedTextSchema,
  category: z.enum(['sculpture', 'bronze', 'carving', 'inscription', 'religious-object']),
  periodId: HistoricalPeriodIdSchema,
  dateLabel: LocalizedTextSchema,
  material: LocalizedTextSchema,
  originLabel: LocalizedTextSchema,
  holdingInstitution: LocalizedTextSchema,
  summary: LocalizedTextSchema,
  culturalSignificance: LocalizedTextSchema,
  modelId: z.string().optional(),
  mediaKey: z.string().optional(),
  fallbackPhotoLandmarkId: z.string().optional(),
  relatedLandmarkIds: z.array(z.string()),
  sourceUrl: z.string().url(),
  license: z.string().min(1),
});
export type MuseumArtifact = z.infer<typeof MuseumArtifactSchema>;

// 5. Historical Then & Now Comparison
export const HistoricalComparisonSchema = z.object({
  id: z.string().min(1),
  landmarkId: z.string().min(1),
  title: LocalizedTextSchema,
  thenYear: z.string().min(4),
  nowYear: z.string().min(4),
  thenMediaKey: z.string().min(1),
  nowPhotoIndex: z.number().int().min(0).default(0),
  thenCaption: LocalizedTextSchema,
  nowCaption: LocalizedTextSchema,
  historicalExplanation: LocalizedTextSchema,
  alignmentNote: LocalizedTextSchema,
  sourceIds: z.array(z.string().min(1)).min(1),
});
export type HistoricalComparison = z.infer<typeof HistoricalComparisonSchema>;

// 6. 360 Panorama Entry
export const PanoramaEntrySchema = z.object({
  id: z.string().min(1),
  landmarkId: z.string().min(1),
  titleEn: z.string().min(1),
  titleKm: z.string().min(1),
  projection: z.enum(['cubemap', 'equirectangular']),
  faces: z
    .object({
      front: z.string(),
      back: z.string(),
      left: z.string(),
      right: z.string(),
      up: z.string(),
      down: z.string(),
    })
    .optional(),
  equirectUrl: z.string().optional(),
  captureYear: z.string(),
  photographer: z.string(),
  license: z.string(),
  sourceUrl: z.string().url(),
  hotspots: z.array(
    z.object({
      id: z.string(),
      position: z.tuple([z.number(), z.number(), z.number()]),
      titleEn: z.string(),
      titleKm: z.string(),
      bodyEn: z.string(),
    }),
  ),
});
export type PanoramaEntry = z.infer<typeof PanoramaEntrySchema>;

// 7. Educational Quiz
export const QuizQuestionSchema = z.object({
  id: z.string().min(1),
  mode: z.enum(['multiple-choice', 'photo-id', 'period-match', 'map-province']),
  difficulty: z.enum(['standard', 'scholar']),
  category: z.enum(['geography', 'temples', 'history', 'nature']),
  prompt: LocalizedTextSchema,
  options: z.array(z.object({ id: z.string(), label: LocalizedTextSchema })).optional(),
  correctId: z.string().min(1),
  photoLandmarkId: z.string().optional(),
  explanation: LocalizedTextSchema,
  sourceId: z.string().min(1),
});
export type QuizQuestion = z.infer<typeof QuizQuestionSchema>;

// 8. Glossary Term
export const GlossaryTermSchema = z.object({
  id: z.string().min(1),
  term: LocalizedTextSchema,
  category: z.enum(['geography', 'architecture', 'history']),
  definition: LocalizedTextSchema,
  example: LocalizedTextSchema.optional(),
});
export type GlossaryTerm = z.infer<typeof GlossaryTermSchema>;

// 9. Curated Discover Collection
export const CuratedCollectionSchema = z.object({
  id: z.string().min(1),
  title: LocalizedTextSchema,
  description: LocalizedTextSchema,
  coverLandmarkId: z.string().min(1),
  landmarkIds: z.array(z.string().min(1)).min(3),
});
export type CuratedCollection = z.infer<typeof CuratedCollectionSchema>;

// 10. Exploration Route Plan & Versioned Backup
export const ExplorationPlanSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(80),
  landmarkIds: z.array(z.string().min(1)),
  createdAt: z.string(),
});
export type ExplorationPlan = z.infer<typeof ExplorationPlanSchema>;
