/**
 * WEDDING EXPERIENCE STUDIO — Data model
 * ---------------------------------------------------------------------------
 * Project-oriented, multi-tenant-ready schema. Every client-owned row carries
 * a projectId (or clientId -> studioId) so isolation can be enforced at the
 * data layer (spec §54). Flexible/AI-derived structures live in jsonb columns
 * so the platform can evolve without destructive migrations.
 */
import {
  boolean,
  doublePrecision,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

export const projectStatusEnum = pgEnum("project_status", [
  "NEW",
  "IMPORTING",
  "PROCESSING",
  "ANALYZING",
  "MEDIA_READY",
  "STORY_GENERATING",
  "STORY_REVIEW",
  "STORY_APPROVED",
  "EXPERIENCE_GENERATING",
  "PREVIEW",
  "QA",
  "READY_TO_PUBLISH",
  "PUBLISHED",
  "ARCHIVED",
]);

export const publishStatusEnum = pgEnum("publish_status", [
  "UNPUBLISHED",
  "PRIVATE_LINK",
  "PASSWORD_PROTECTED",
  "PUBLIC",
]);

export const assetKindEnum = pgEnum("asset_kind", ["IMAGE", "VIDEO", "AUDIO"]);

export const analysisStatusEnum = pgEnum("analysis_status", [
  "PENDING",
  "PROCESSING",
  "PROCESSED",
  "ANALYZED",
  "FAILED",
]);

export const mediaGradeEnum = pgEnum("media_grade", [
  "RECOMMENDED",
  "USABLE",
  "LOW_QUALITY",
  "DUPLICATE",
  "REJECTED",
]);

export const jobStatusEnum = pgEnum("job_status", [
  "QUEUED",
  "RUNNING",
  "COMPLETED",
  "FAILED",
  "CANCELLED",
]);

export const storyStatusEnum = pgEnum("story_status", [
  "DRAFT",
  "REVIEW",
  "APPROVED",
  "SUPERSEDED",
]);

export const assetSourceEnum = pgEnum("asset_source", ["OFFICIAL", "CLIENT", "GUEST"]);
export const moderationStatusEnum = pgEnum("moderation_status", ["PENDING", "APPROVED", "REJECTED"]);
export const feedbackStatusEnum = pgEnum("feedback_status", ["OPEN", "RESOLVED", "DISMISSED"]);
export const campaignChannelEnum = pgEnum("campaign_channel", ["EMAIL"]);
export const campaignRunStatusEnum = pgEnum("campaign_run_status", ["DRAFT", "SENT", "FAILED", "SKIPPED"]);

export const studios = pgTable("studios", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  branding: jsonb("branding").$type<Record<string, unknown>>().default({}).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  studioId: uuid("studio_id").references(() => studios.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  role: text("role").notNull().default("CREATOR"),
  settings: jsonb("settings").$type<Record<string, unknown>>().default({}).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const clients = pgTable(
  "clients",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    studioId: uuid("studio_id").references(() => studios.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    email: text("email"),
    phone: text("phone"),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("clients_studio_idx").on(t.studioId)],
);

export const projects = pgTable(
  "projects",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    studioId: uuid("studio_id").references(() => studios.id, { onDelete: "cascade" }),
    clientId: uuid("client_id")
      .references(() => clients.id, { onDelete: "cascade" })
      .notNull(),
    name: text("name").notNull(),
    slug: text("slug").notNull().unique(),
    type: text("type").notNull().default("wedding"),
    experiencePreset: text("experience_preset").notNull().default("CINEMATIC_JOURNEY"),
    status: projectStatusEnum("status").notNull().default("NEW"),
    eventDate: timestamp("event_date", { withTimezone: true }),
    location: text("location"),
    subjectNames: jsonb("subject_names").$type<string[]>().default([]).notNull(),
    briefing: text("briefing"),
    themeId: text("theme_id").notNull().default("cinematic"),
    storyId: uuid("story_id"),
    experienceId: uuid("experience_id"),
    publishStatus: publishStatusEnum("publish_status").notNull().default("UNPUBLISHED"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    accessPassword: text("access_password"),
    previewPassword: text("preview_password"),
    guestUploadEnabled: boolean("guest_upload_enabled").notNull().default(false),
    guestUploadToken: text("guest_upload_token"),
    clientPortalToken: text("client_portal_token"),
    publicNotes: text("public_notes"),
    settings: jsonb("settings").$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("projects_client_idx").on(t.clientId), index("projects_status_idx").on(t.status)],
);

export const mediaAssets = pgTable(
  "media_assets",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    projectId: uuid("project_id")
      .references(() => projects.id, { onDelete: "cascade" })
      .notNull(),
    kind: assetKindEnum("kind").notNull(),
    source: assetSourceEnum("source").notNull().default("OFFICIAL"),
    moderationStatus: moderationStatusEnum("moderation_status").notNull().default("APPROVED"),
    uploadedByName: text("uploaded_by_name"),
    uploadedByEmail: text("uploaded_by_email"),
    fileName: text("file_name").notNull(),
    storageKey: text("storage_key").notNull(),
    mimeType: text("mime_type").notNull(),
    fileSize: integer("file_size").notNull().default(0),
    width: integer("width"),
    height: integer("height"),
    orientation: text("orientation"),
    duration: doublePrecision("duration"),
    frameRate: doublePrecision("frame_rate"),
    captureDate: timestamp("capture_date", { withTimezone: true }),
    hash: text("hash"),
    phash: text("phash"),
    sharpness: doublePrecision("sharpness"),
    exposure: doublePrecision("exposure"),
    colorfulness: doublePrecision("colorfulness"),
    compositionScore: doublePrecision("composition_score"),
    qualityScore: doublePrecision("quality_score"),
    emotionalScore: doublePrecision("emotional_score"),
    importanceScore: doublePrecision("importance_score"),
    grade: mediaGradeEnum("grade").notNull().default("USABLE"),
    gradeLockedByHuman: boolean("grade_locked_by_human").notNull().default(false),
    selected: boolean("selected").notNull().default(true),
    duplicateOfId: uuid("duplicate_of_id"),
    similarityGroup: text("similarity_group"),
    analysisStatus: analysisStatusEnum("analysis_status").notNull().default("PENDING"),
    analysisError: text("analysis_error"),
    intelligence: jsonb("intelligence").$type<Record<string, unknown>>(),
    tags: jsonb("tags").$type<string[]>().default([]).notNull(),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [
    index("media_project_idx").on(t.projectId),
    index("media_hash_idx").on(t.projectId, t.hash),
    index("media_capture_idx").on(t.projectId, t.captureDate),
    index("media_source_idx").on(t.projectId, t.source),
    index("media_moderation_idx").on(t.projectId, t.moderationStatus),
  ],
);

export const mediaVariants = pgTable(
  "media_variants",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    assetId: uuid("asset_id")
      .references(() => mediaAssets.id, { onDelete: "cascade" })
      .notNull(),
    projectId: uuid("project_id")
      .references(() => projects.id, { onDelete: "cascade" })
      .notNull(),
    variant: text("variant").notNull(),
    storageKey: text("storage_key").notNull(),
    width: integer("width"),
    height: integer("height"),
    fileSize: integer("file_size").notNull().default(0),
    mimeType: text("mime_type").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [uniqueIndex("variant_unique_idx").on(t.assetId, t.variant)],
);

export const persons = pgTable(
  "persons",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    projectId: uuid("project_id")
      .references(() => projects.id, { onDelete: "cascade" })
      .notNull(),
    label: text("label").notNull(),
    name: text("name"),
    role: text("role"),
    aliases: jsonb("aliases").$type<string[]>().default([]).notNull(),
    faceReferences: jsonb("face_references").$type<string[]>().default([]).notNull(),
    appearances: integer("appearances").notNull().default(0),
    confidence: doublePrecision("confidence").notNull().default(0),
    confirmedByHuman: boolean("confirmed_by_human").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("persons_project_idx").on(t.projectId)],
);

export const personAppearances = pgTable(
  "person_appearances",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    personId: uuid("person_id")
      .references(() => persons.id, { onDelete: "cascade" })
      .notNull(),
    assetId: uuid("asset_id")
      .references(() => mediaAssets.id, { onDelete: "cascade" })
      .notNull(),
    confidence: doublePrecision("confidence").notNull().default(0),
  },
  (t) => [uniqueIndex("person_asset_unique").on(t.personId, t.assetId)],
);

export const eventClusters = pgTable(
  "event_clusters",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    projectId: uuid("project_id")
      .references(() => projects.id, { onDelete: "cascade" })
      .notNull(),
    name: text("name").notNull(),
    description: text("description"),
    assetIds: jsonb("asset_ids").$type<string[]>().default([]).notNull(),
    confidence: doublePrecision("confidence").notNull().default(0),
    uncertain: boolean("uncertain").notNull().default(false),
    startDate: timestamp("start_date", { withTimezone: true }),
    endDate: timestamp("end_date", { withTimezone: true }),
    order: integer("order").notNull().default(0),
    source: text("source").notNull().default("HEURISTIC"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("clusters_project_idx").on(t.projectId)],
);

export const stories = pgTable(
  "stories",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    projectId: uuid("project_id")
      .references(() => projects.id, { onDelete: "cascade" })
      .notNull(),
    title: text("title").notNull(),
    concept: text("concept"),
    description: text("description"),
    emotionalProgression: jsonb("emotional_progression").$type<string[]>().default([]).notNull(),
    musicMood: text("music_mood"),
    estimatedDuration: integer("estimated_duration").notNull().default(0),
    status: storyStatusEnum("status").notNull().default("DRAFT"),
    version: integer("version").notNull().default(1),
    generator: text("generator").notNull().default("HEURISTIC"),
    rationale: text("rationale"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("stories_project_idx").on(t.projectId)],
);

export const chapters = pgTable(
  "chapters",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    storyId: uuid("story_id")
      .references(() => stories.id, { onDelete: "cascade" })
      .notNull(),
    projectId: uuid("project_id")
      .references(() => projects.id, { onDelete: "cascade" })
      .notNull(),
    title: text("title").notNull(),
    purpose: text("purpose"),
    description: text("description"),
    emotion: text("emotion"),
    assetIds: jsonb("asset_ids").$type<string[]>().default([]).notNull(),
    order: integer("order").notNull().default(0),
    duration: integer("duration").notNull().default(0),
    rationale: text("rationale"),
    approved: boolean("approved").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("chapters_story_idx").on(t.storyId)],
);

export const scenes = pgTable(
  "scenes",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    chapterId: uuid("chapter_id").references(() => chapters.id, { onDelete: "cascade" }),
    projectId: uuid("project_id")
      .references(() => projects.id, { onDelete: "cascade" })
      .notNull(),
    templateId: text("template_id").notNull(),
    title: text("title"),
    caption: text("caption"),
    assetIds: jsonb("asset_ids").$type<string[]>().default([]).notNull(),
    videoIds: jsonb("video_ids").$type<string[]>().default([]).notNull(),
    configuration: jsonb("configuration").$type<Record<string, unknown>>().default({}).notNull(),
    transition: jsonb("transition").$type<Record<string, unknown>>().default({}).notNull(),
    audio: jsonb("audio").$type<Record<string, unknown>>().default({}).notNull(),
    duration: integer("duration").notNull().default(8),
    order: integer("order").notNull().default(0),
    rationale: text("rationale"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("scenes_project_idx").on(t.projectId), index("scenes_chapter_idx").on(t.chapterId)],
);

export const themes = pgTable("themes", {
  id: text("id").primaryKey(),
  projectId: uuid("project_id").references(() => projects.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  description: text("description"),
  builtIn: boolean("built_in").notNull().default(false),
  palette: jsonb("palette").$type<Record<string, string>>().default({}).notNull(),
  typography: jsonb("typography").$type<Record<string, string>>().default({}).notNull(),
  effects: jsonb("effects").$type<Record<string, unknown>>().default({}).notNull(),
  lighting: jsonb("lighting").$type<Record<string, unknown>>().default({}).notNull(),
  transitions: jsonb("transitions").$type<Record<string, unknown>>().default({}).notNull(),
  layout: jsonb("layout").$type<Record<string, unknown>>().default({}).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const experiences = pgTable(
  "experiences",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    projectId: uuid("project_id")
      .references(() => projects.id, { onDelete: "cascade" })
      .notNull(),
    storyId: uuid("story_id").references(() => stories.id, { onDelete: "set null" }),
    themeId: text("theme_id").notNull(),
    label: text("label").notNull().default("Version A"),
    version: integer("version").notNull().default(1),
    status: text("status").notNull().default("DRAFT"),
    document: jsonb("document").$type<Record<string, unknown>>().default({}).notNull(),
    approved: boolean("approved").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("experiences_project_idx").on(t.projectId)],
);

export const builds = pgTable("builds", {
  id: uuid("id").primaryKey().defaultRandom(),
  projectId: uuid("project_id")
    .references(() => projects.id, { onDelete: "cascade" })
    .notNull(),
  experienceId: uuid("experience_id").references(() => experiences.id, { onDelete: "set null" }),
  version: integer("version").notNull().default(1),
  status: text("status").notNull().default("PENDING"),
  target: text("target").notNull().default("local"),
  url: text("url"),
  logs: jsonb("logs").$type<string[]>().default([]).notNull(),
  errors: jsonb("errors").$type<string[]>().default([]).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  completedAt: timestamp("completed_at", { withTimezone: true }),
});

export const qaReports = pgTable("qa_reports", {
  id: uuid("id").primaryKey().defaultRandom(),
  projectId: uuid("project_id")
    .references(() => projects.id, { onDelete: "cascade" })
    .notNull(),
  experienceId: uuid("experience_id").references(() => experiences.id, { onDelete: "set null" }),
  score: integer("score").notNull().default(0),
  checks: jsonb("checks").$type<Record<string, unknown>[]>().default([]).notNull(),
  errors: jsonb("errors").$type<string[]>().default([]).notNull(),
  warnings: jsonb("warnings").$type<string[]>().default([]).notNull(),
  creativeScore: jsonb("creative_score").$type<Record<string, number>>().default({}).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const jobs = pgTable(
  "jobs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    projectId: uuid("project_id").references(() => projects.id, { onDelete: "cascade" }),
    kind: text("kind").notNull(),
    label: text("label").notNull(),
    status: jobStatusEnum("status").notNull().default("QUEUED"),
    total: integer("total").notNull().default(0),
    completed: integer("completed").notNull().default(0),
    failed: integer("failed").notNull().default(0),
    message: text("message"),
    logs: jsonb("logs").$type<string[]>().default([]).notNull(),
    errors: jsonb("errors").$type<{ ref?: string; message: string }[]>().default([]).notNull(),
    startedAt: timestamp("started_at", { withTimezone: true }).defaultNow().notNull(),
    finishedAt: timestamp("finished_at", { withTimezone: true }),
  },
  (t) => [index("jobs_project_idx").on(t.projectId)],
);

export const approvals = pgTable("approvals", {
  id: uuid("id").primaryKey().defaultRandom(),
  projectId: uuid("project_id")
    .references(() => projects.id, { onDelete: "cascade" })
    .notNull(),
  gate: text("gate").notNull(),
  approvedBy: text("approved_by").notNull().default("creator"),
  notes: text("notes"),
  approvedAt: timestamp("approved_at", { withTimezone: true }).defaultNow().notNull(),
});

export const aiUsage = pgTable("ai_usage", {
  id: uuid("id").primaryKey().defaultRandom(),
  projectId: uuid("project_id").references(() => projects.id, { onDelete: "cascade" }),
  agent: text("agent").notNull(),
  provider: text("provider").notNull(),
  model: text("model").notNull(),
  operation: text("operation").notNull(),
  requestCount: integer("request_count").notNull().default(1),
  cached: boolean("cached").notNull().default(false),
  estimatedUnits: integer("estimated_units").notNull().default(0),
  succeeded: boolean("succeeded").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

/**
 * AI provider configurations (server-side only). API keys are stored here when
 * the creator saves them in Settings; they are never sent to the browser
 * (API responses expose only a masked fingerprint). Environment variables
 * remain a supported fallback for each keyed provider.
 */
export const aiProviderConfigs = pgTable("ai_provider_configs", {
  /** gemini | openrouter | pollinations */
  providerId: text("provider_id").primaryKey(),
  enabled: boolean("enabled").notNull().default(true),
  isDefault: boolean("is_default").notNull().default(false),
  model: text("model").notNull(),
  baseUrl: text("base_url"),
  /** Server-side secret. Never select this for a client response. */
  apiKey: text("api_key"),
  options: jsonb("options").$type<Record<string, unknown>>().default({}).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const activityLog = pgTable(
  "activity_log",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    projectId: uuid("project_id").references(() => projects.id, { onDelete: "cascade" }),
    level: text("level").notNull().default("info"),
    area: text("area").notNull(),
    message: text("message").notNull(),
    detail: jsonb("detail").$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("activity_project_idx").on(t.projectId)],
);

export const clientFeedback = pgTable(
  "client_feedback",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    projectId: uuid("project_id").references(() => projects.id, { onDelete: "cascade" }).notNull(),
    experienceId: uuid("experience_id").references(() => experiences.id, { onDelete: "set null" }),
    sceneId: uuid("scene_id").references(() => scenes.id, { onDelete: "set null" }),
    chapterId: uuid("chapter_id").references(() => chapters.id, { onDelete: "set null" }),
    authorName: text("author_name"),
    authorEmail: text("author_email"),
    type: text("type").notNull().default("GENERAL"),
    status: feedbackStatusEnum("status").notNull().default("OPEN"),
    rating: integer("rating"),
    message: text("message").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    resolvedAt: timestamp("resolved_at", { withTimezone: true }),
  },
  (t) => [index("feedback_project_idx").on(t.projectId), index("feedback_status_idx").on(t.projectId, t.status)],
);

export const campaignTemplates = pgTable(
  "campaign_templates",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    studioId: uuid("studio_id").references(() => studios.id, { onDelete: "cascade" }),
    projectId: uuid("project_id").references(() => projects.id, { onDelete: "cascade" }),
    key: text("key").notNull(),
    label: text("label").notNull(),
    channel: campaignChannelEnum("channel").notNull().default("EMAIL"),
    subjectTemplate: text("subject_template").notNull(),
    bodyTemplate: text("body_template").notNull(),
    enabled: boolean("enabled").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [uniqueIndex("campaign_template_key_unique").on(t.projectId, t.key)],
);

export const campaignRuns = pgTable(
  "campaign_runs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    projectId: uuid("project_id").references(() => projects.id, { onDelete: "cascade" }).notNull(),
    templateId: uuid("template_id").references(() => campaignTemplates.id, { onDelete: "set null" }),
    channel: campaignChannelEnum("channel").notNull().default("EMAIL"),
    recipientEmail: text("recipient_email"),
    recipientName: text("recipient_name"),
    status: campaignRunStatusEnum("status").notNull().default("DRAFT"),
    subject: text("subject"),
    body: text("body"),
    error: text("error"),
    sentAt: timestamp("sent_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("campaign_runs_project_idx").on(t.projectId)],
);

export const automationSchedules = pgTable(
  "automation_schedules",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    projectId: uuid("project_id").references(() => projects.id, { onDelete: "cascade" }).notNull(),
    kind: text("kind").notNull(),
    label: text("label").notNull(),
    enabled: boolean("enabled").notNull().default(true),
    triggerAt: timestamp("trigger_at", { withTimezone: true }),
    config: jsonb("config").$type<Record<string, unknown>>().default({}).notNull(),
    lastRunAt: timestamp("last_run_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("automation_project_idx").on(t.projectId)],
);
