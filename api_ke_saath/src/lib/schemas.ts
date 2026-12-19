/**
 * Zod schemas (spec §39). Every AI result and every API mutation is validated
 * before it can touch project state.
 */
import { z } from "zod";
import { PROJECT_STATUSES, PROJECT_TYPES } from "./lifecycle";

/* ------------------------------- primitives ------------------------------- */

export const confidence = z.number().min(0).max(1);
export const uuidish = z.string().min(1);

/* --------------------------------- Client --------------------------------- */

export const ClientInputSchema = z.object({
  name: z.string().min(1).max(160),
  email: z.string().email().max(200).optional().or(z.literal("")),
  phone: z.string().max(60).optional().or(z.literal("")),
  notes: z.string().max(4000).optional().or(z.literal("")),
});
export type ClientInput = z.infer<typeof ClientInputSchema>;

/* --------------------------------- Project -------------------------------- */

export const CreativeDirectionSchema = z.object({
  cinematicIntensity: z.number().min(0).max(100).default(78),
  threeDIntensity: z.number().min(0).max(100).default(55),
  minimalism: z.number().min(0).max(100).default(50),
  emotionalPacing: z.number().min(0).max(100).default(80),
  luxuryLevel: z.number().min(0).max(100).default(70),
  animationIntensity: z.number().min(0).max(100).default(60),
  musicStyle: z.string().max(80).default("orchestral"),
  moodNotes: z.string().max(2000).default(""),
});
export type CreativeDirection = z.infer<typeof CreativeDirectionSchema>;

export const DEFAULT_CREATIVE_DIRECTION: CreativeDirection = CreativeDirectionSchema.parse({});

export const ProjectInputSchema = z.object({
  clientId: uuidish,
  name: z.string().min(1).max(160),
  type: z.enum(PROJECT_TYPES).default("wedding"),
  experiencePreset: z.string().min(1).default("CINEMATIC_JOURNEY"),
  themeId: z.string().min(1).default("cinematic"),
  eventDate: z.string().optional().or(z.literal("")),
  location: z.string().max(200).optional().or(z.literal("")),
  subjectNames: z.array(z.string().max(120)).default([]),
  briefing: z.string().max(4000).optional().or(z.literal("")),
});
export type ProjectInput = z.infer<typeof ProjectInputSchema>;

export const ProjectPatchSchema = z.object({
  name: z.string().min(1).max(160).optional(),
  status: z.enum(PROJECT_STATUSES).optional(),
  themeId: z.string().min(1).optional(),
  eventDate: z.string().nullable().optional(),
  location: z.string().max(200).nullable().optional(),
  subjectNames: z.array(z.string().max(120)).optional(),
  briefing: z.string().max(4000).nullable().optional(),
  publicNotes: z.string().max(4000).nullable().optional(),
  creativeDirection: CreativeDirectionSchema.partial().optional(),
  publishStatus: z.enum(["UNPUBLISHED", "PRIVATE_LINK", "PASSWORD_PROTECTED", "PUBLIC"]).optional(),
  accessPassword: z.string().max(120).nullable().optional(),
  previewPassword: z.string().max(120).nullable().optional(),
  guestUploadEnabled: z.boolean().optional(),
});

/* ---------------------------------- Media --------------------------------- */

export const MediaPatchSchema = z.object({
  grade: z.enum(["RECOMMENDED", "USABLE", "LOW_QUALITY", "DUPLICATE", "REJECTED"]).optional(),
  selected: z.boolean().optional(),
  tags: z.array(z.string().max(60)).optional(),
  captureDate: z.string().nullable().optional(),
  moderationStatus: z.enum(["PENDING", "APPROVED", "REJECTED"]).optional(),
  personIds: z.array(uuidish).optional(),
});

/** AI media analysis — structured output contract (spec §18). */
export const MediaAnalysisSchema = z.object({
  description: z.string().max(400),
  peopleCount: z.number().int().min(0).max(500),
  emotion: z.string().max(60),
  activity: z.string().max(80),
  eventGuess: z.string().max(80),
  setting: z.enum(["indoor", "outdoor", "unknown"]).default("unknown"),
  timeOfDayGuess: z.enum(["morning", "afternoon", "evening", "night", "unknown"]).default("unknown"),
  objects: z.array(z.string().max(40)).max(20).default([]),
  tags: z.array(z.string().max(40)).max(20).default([]),
  visualStyle: z.string().max(60).default("documentary"),
  emotionalScore: confidence,
  confidence,
  uncertain: z.boolean().default(false),
  source: z.enum(["AI", "HEURISTIC", "HUMAN"]).default("HEURISTIC"),
  reasons: z.array(z.string().max(160)).max(8).default([]),
});
export type MediaAnalysis = z.infer<typeof MediaAnalysisSchema>;

export const PersonClusterSchema = z.object({
  label: z.string().max(60),
  assetIds: z.array(uuidish),
  confidence,
  roleGuess: z.string().max(60).optional(),
  uncertain: z.boolean().default(true),
});

export const EventClusterSchema = z.object({
  name: z.string().max(80),
  description: z.string().max(400).default(""),
  assetIds: z.array(uuidish).min(1),
  confidence,
  uncertain: z.boolean().default(false),
  startDate: z.string().nullable().optional(),
  endDate: z.string().nullable().optional(),
});
export type EventClusterCandidate = z.infer<typeof EventClusterSchema>;

/* ---------------------------------- Story --------------------------------- */

export const StoryChapterSchema = z.object({
  title: z.string().min(1).max(80),
  purpose: z.string().max(240).default(""),
  description: z.string().max(600).default(""),
  emotion: z.string().max(60).default("warm"),
  assetIds: z.array(uuidish).default([]),
  sceneRecommendations: z
    .array(
      z.object({
        templateId: z.string().max(60),
        reason: z.string().max(240).default(""),
        assetCount: z.number().int().min(1).max(60).default(6),
      }),
    )
    .default([]),
  duration: z.number().int().min(3).max(600).default(20),
  rationale: z.string().max(400).default(""),
});
export type StoryChapterCandidate = z.infer<typeof StoryChapterSchema>;

export const StorySchema = z.object({
  title: z.string().min(1).max(120),
  concept: z.string().max(600).default(""),
  description: z.string().max(1200).default(""),
  chapters: z.array(StoryChapterSchema).min(1).max(14),
  emotionalProgression: z.array(z.string().max(40)).default([]),
  musicMood: z.string().max(80).default("cinematic strings"),
  estimatedDuration: z.number().int().min(10).max(3600).default(180),
  rationale: z.string().max(800).default(""),
});
export type StoryCandidate = z.infer<typeof StorySchema>;

export const ChapterPatchSchema = z.object({
  title: z.string().min(1).max(80).optional(),
  purpose: z.string().max(240).nullable().optional(),
  description: z.string().max(600).nullable().optional(),
  emotion: z.string().max(60).nullable().optional(),
  order: z.number().int().min(0).optional(),
  assetIds: z.array(uuidish).optional(),
  approved: z.boolean().optional(),
});

/* ---------------------------------- Scene --------------------------------- */

export const SceneConfigurationSchema = z.object({
  camera: z
    .object({
      movement: z
        .enum(["slowPush", "pullBack", "drift", "orbit", "static", "tilt"])
        .default("slowPush"),
      intensity: z.number().min(0).max(1).default(0.5),
    })
    .default({ movement: "slowPush", intensity: 0.5 }),
  layout: z.record(z.string(), z.union([z.string(), z.number(), z.boolean()])).default({}),
  textOverlay: z
    .object({
      title: z.string().max(120).default(""),
      subtitle: z.string().max(240).default(""),
      align: z.enum(["left", "center", "right"]).default("center"),
    })
    .optional(),
});

export const SceneSchema = z.object({
  templateId: z.string().min(1).max(60),
  title: z.string().max(120).default(""),
  caption: z.string().max(240).default(""),
  assetIds: z.array(uuidish).default([]),
  videoIds: z.array(uuidish).default([]),
  duration: z.number().int().min(3).max(120).default(10),
  configuration: SceneConfigurationSchema.default({
    camera: { movement: "slowPush", intensity: 0.5 },
    layout: {},
  }),
  transition: z
    .object({
      type: z.enum(["dissolve", "cut", "wipe", "zoomThrough", "lightBloom"]).default("dissolve"),
      duration: z.number().min(0.1).max(6).default(1.2),
    })
    .default({ type: "dissolve", duration: 1.2 }),
  audio: z
    .object({
      mood: z.string().max(60).default(""),
      volume: z.number().min(0).max(1).default(0.6),
    })
    .default({ mood: "", volume: 0.6 }),
  rationale: z.string().max(400).default(""),
});
export type SceneCandidate = z.infer<typeof SceneSchema>;

export const ScenePlanSchema = z.object({
  scenes: z.array(SceneSchema.extend({ chapterIndex: z.number().int().min(0) })).min(1),
});

export const ScenePatchSchema = z.object({
  templateId: z.string().max(60).optional(),
  title: z.string().max(120).nullable().optional(),
  caption: z.string().max(240).nullable().optional(),
  assetIds: z.array(uuidish).optional(),
  videoIds: z.array(uuidish).optional(),
  duration: z.number().int().min(3).max(120).optional(),
  order: z.number().int().min(0).optional(),
  configuration: z.record(z.string(), z.unknown()).optional(),
  transition: z.record(z.string(), z.unknown()).optional(),
});

/* ---------------------------------- Theme --------------------------------- */

export const ThemeSchema = z.object({
  id: z.string().min(1).max(60),
  name: z.string().min(1).max(80),
  description: z.string().max(300).default(""),
  palette: z.record(z.string(), z.string()),
  typography: z.record(z.string(), z.string()),
  effects: z.record(z.string(), z.unknown()).default({}),
  lighting: z.record(z.string(), z.unknown()).default({}),
  transitions: z.record(z.string(), z.unknown()).default({}),
  layout: z.record(z.string(), z.unknown()).default({}),
});
export type ThemeDefinition = z.infer<typeof ThemeSchema>;

/* ------------------------------- Experience ------------------------------- */

export const ExperienceSceneSchema = z.object({
  id: z.string(),
  templateId: z.string(),
  chapterId: z.string().nullable(),
  chapterTitle: z.string().default(""),
  title: z.string().default(""),
  caption: z.string().default(""),
  duration: z.number(),
  transition: z.record(z.string(), z.unknown()).default({}),
  configuration: z.record(z.string(), z.unknown()).default({}),
  assets: z
    .array(
      z.object({
        id: z.string(),
        kind: z.enum(["IMAGE", "VIDEO", "AUDIO"]),
        src: z.string(),
        poster: z.string().optional(),
        width: z.number().nullable().optional(),
        height: z.number().nullable().optional(),
        alt: z.string().default(""),
      }),
    )
    .default([]),
});

export const ExperienceDocumentSchema = z.object({
  version: z.number().int().min(1),
  generatedAt: z.string(),
  project: z.object({
    id: z.string(),
    name: z.string(),
    type: z.string(),
    eventDate: z.string().nullable(),
    location: z.string().nullable(),
    subjectNames: z.array(z.string()).default([]),
  }),
  theme: ThemeSchema,
  story: z.object({
    title: z.string(),
    concept: z.string().default(""),
    chapters: z.array(z.object({ id: z.string(), title: z.string(), purpose: z.string() })),
  }),
  scenes: z.array(ExperienceSceneSchema),
  audio: z.object({ mood: z.string().default(""), enabled: z.boolean().default(false) }),
  renderProfiles: z.object({
    desktop: z.enum(["LOW", "MEDIUM", "HIGH"]),
    tablet: z.enum(["LOW", "MEDIUM", "HIGH"]),
    mobile: z.enum(["LOW", "MEDIUM", "HIGH"]),
  }),
});
export type ExperienceDocument = z.infer<typeof ExperienceDocumentSchema>;

/* ------------------------------------ QA ---------------------------------- */

export const QACheckSchema = z.object({
  id: z.string(),
  category: z.enum(["assets", "ui", "runtime", "performance", "mobile", "accessibility", "story"]),
  label: z.string(),
  status: z.enum(["pass", "warn", "fail", "skipped"]),
  detail: z.string().default(""),
});

export const QAReportSchema = z.object({
  score: z.number().int().min(0).max(100),
  checks: z.array(QACheckSchema),
  errors: z.array(z.string()).default([]),
  warnings: z.array(z.string()).default([]),
  creativeScore: z.record(z.string(), z.number()).default({}),
});
export type QAReportPayload = z.infer<typeof QAReportSchema>;

/* --------------------------------- Publish -------------------------------- */

export const PublishInputSchema = z.object({
  visibility: z.enum(["PRIVATE_LINK", "PASSWORD_PROTECTED", "PUBLIC"]).default("PRIVATE_LINK"),
  password: z.string().max(120).optional(),
  target: z.string().max(40).default("local"),
});

/* ------------------------------- AI providers ------------------------------ */

export const AI_PROVIDER_IDS = ["gemini", "openrouter", "pollinations"] as const;
export type AIProviderId = (typeof AI_PROVIDER_IDS)[number];

export const AIProviderPatchSchema = z.object({
  providerId: z.enum(AI_PROVIDER_IDS),
  /** Omit to keep the stored key, empty string to clear it. */
  apiKey: z.string().max(500).optional(),
  model: z.string().min(1).max(120).optional(),
  baseUrl: z.string().url().max(200).nullable().optional(),
  enabled: z.boolean().optional(),
});
export type AIProviderPatch = z.infer<typeof AIProviderPatchSchema>;

export const AIActiveProviderSchema = z.object({
  providerId: z.enum(AI_PROVIDER_IDS),
});

export const AITestSchema = z.object({
  providerId: z.enum(AI_PROVIDER_IDS),
});

/* ------------------------------ safe validate ----------------------------- */

export interface ValidationResult<T> {
  ok: boolean;
  data?: T;
  issues?: string[];
}

export function validate<T>(schema: z.ZodType<T>, value: unknown): ValidationResult<T> {
  const parsed = schema.safeParse(value);
  if (parsed.success) return { ok: true, data: parsed.data };
  return {
    ok: false,
    issues: parsed.error.issues.map((i) => `${i.path.join(".") || "root"}: ${i.message}`),
  };
}
