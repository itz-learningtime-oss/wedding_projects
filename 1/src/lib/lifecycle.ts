/**
 * Project lifecycle state machine (spec §10, §65, §67).
 * The pipeline is advisory: the creator can always jump around the studio, but
 * the system always knows the canonical next action.
 */

export const PROJECT_STATUSES = [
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
] as const;

export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const STATUS_TRANSITIONS: Record<ProjectStatus, ProjectStatus[]> = {
  NEW: ["IMPORTING", "ARCHIVED"],
  IMPORTING: ["PROCESSING", "NEW", "ARCHIVED"],
  PROCESSING: ["ANALYZING", "MEDIA_READY", "IMPORTING", "ARCHIVED"],
  ANALYZING: ["MEDIA_READY", "PROCESSING", "ARCHIVED"],
  MEDIA_READY: ["IMPORTING", "STORY_GENERATING", "ARCHIVED"],
  STORY_GENERATING: ["STORY_REVIEW", "MEDIA_READY", "ARCHIVED"],
  STORY_REVIEW: ["STORY_APPROVED", "STORY_GENERATING", "MEDIA_READY", "ARCHIVED"],
  STORY_APPROVED: ["EXPERIENCE_GENERATING", "STORY_REVIEW", "ARCHIVED"],
  EXPERIENCE_GENERATING: ["PREVIEW", "STORY_APPROVED", "ARCHIVED"],
  PREVIEW: ["QA", "EXPERIENCE_GENERATING", "STORY_REVIEW", "ARCHIVED"],
  QA: ["READY_TO_PUBLISH", "PREVIEW", "ARCHIVED"],
  READY_TO_PUBLISH: ["PUBLISHED", "QA", "PREVIEW", "ARCHIVED"],
  PUBLISHED: ["READY_TO_PUBLISH", "PREVIEW", "ARCHIVED"],
  ARCHIVED: ["NEW"],
};

export function canTransition(from: ProjectStatus, to: ProjectStatus): boolean {
  if (from === to) return true;
  return STATUS_TRANSITIONS[from]?.includes(to) ?? false;
}

/** Highest-reached status wins so the pipeline never visually regresses. */
export function maxStatus(a: ProjectStatus, b: ProjectStatus): ProjectStatus {
  if (a === "ARCHIVED" || b === "ARCHIVED") return "ARCHIVED";
  return PROJECT_STATUSES.indexOf(a) >= PROJECT_STATUSES.indexOf(b) ? a : b;
}

export type PipelineStepId =
  | "project"
  | "media"
  | "analysis"
  | "story"
  | "scenes"
  | "preview"
  | "qa"
  | "publish";

export interface PipelineStep {
  id: PipelineStepId;
  label: string;
  href: (projectId: string) => string;
  description: string;
  gate?: "GATE_MEDIA" | "GATE_STORY" | "GATE_PREVIEW" | "GATE_PUBLISH";
}

export const PIPELINE_STEPS: PipelineStep[] = [
  {
    id: "project",
    label: "Project",
    href: (id) => `/studio/projects/${id}`,
    description: "Client, event details and creative direction",
  },
  {
    id: "media",
    label: "Media",
    href: (id) => `/studio/projects/${id}/media`,
    description: "Import originals, derive variants, detect duplicates",
  },
  {
    id: "analysis",
    label: "Analysis",
    href: (id) => `/studio/projects/${id}/analysis`,
    description: "Quality scoring, people grouping, event discovery",
    gate: "GATE_MEDIA",
  },
  {
    id: "story",
    label: "Story",
    href: (id) => `/studio/projects/${id}/story`,
    description: "Narrative structure — AI proposes, you decide",
    gate: "GATE_STORY",
  },
  {
    id: "scenes",
    label: "Scenes",
    href: (id) => `/studio/projects/${id}/scenes`,
    description: "Map chapters onto cinematic scene templates",
  },
  {
    id: "preview",
    label: "Preview",
    href: (id) => `/studio/projects/${id}/preview`,
    description: "Watch the generated experience",
    gate: "GATE_PREVIEW",
  },
  {
    id: "qa",
    label: "QA",
    href: (id) => `/studio/projects/${id}/qa`,
    description: "Automated asset, runtime and performance checks",
  },
  {
    id: "publish",
    label: "Publish",
    href: (id) => `/studio/projects/${id}/publish`,
    description: "Private link, password, hand-off",
    gate: "GATE_PUBLISH",
  },
];

export const APPROVAL_GATES = {
  GATE_MEDIA: "Media analysis reviewed",
  GATE_STORY: "Story approved",
  GATE_PREVIEW: "Experience preview approved",
  GATE_PUBLISH: "Publishing approved",
} as const;

export type ApprovalGate = keyof typeof APPROVAL_GATES;

export interface PipelineState {
  step: PipelineStepId;
  state: "done" | "active" | "todo";
  detail?: string;
}

export interface PipelineInput {
  status: ProjectStatus;
  mediaCount: number;
  analyzedCount: number;
  hasStory: boolean;
  storyApproved: boolean;
  sceneCount: number;
  hasExperience: boolean;
  qaScore: number | null;
  published: boolean;
}

/** Derives the visual production pipeline (spec §65) from real project data. */
export function derivePipeline(input: PipelineInput): PipelineState[] {
  const steps: PipelineState[] = [
    { step: "project", state: "done", detail: "Created" },
    {
      step: "media",
      state: input.mediaCount > 0 ? "done" : "active",
      detail: input.mediaCount > 0 ? `${input.mediaCount} assets` : "No media yet",
    },
    {
      step: "analysis",
      state:
        input.mediaCount > 0 && input.analyzedCount >= input.mediaCount
          ? "done"
          : input.mediaCount > 0
            ? "active"
            : "todo",
      detail:
        input.mediaCount > 0 ? `${input.analyzedCount}/${input.mediaCount} analyzed` : undefined,
    },
    {
      step: "story",
      state: input.storyApproved ? "done" : input.hasStory ? "active" : "todo",
      detail: input.storyApproved ? "Approved" : input.hasStory ? "In review" : undefined,
    },
    {
      step: "scenes",
      state: input.sceneCount > 0 ? "done" : input.storyApproved ? "active" : "todo",
      detail: input.sceneCount > 0 ? `${input.sceneCount} scenes` : undefined,
    },
    {
      step: "preview",
      state: input.hasExperience ? "done" : input.sceneCount > 0 ? "active" : "todo",
    },
    {
      step: "qa",
      state:
        input.qaScore !== null ? "done" : input.hasExperience ? "active" : "todo",
      detail: input.qaScore !== null ? `Score ${input.qaScore}` : undefined,
    },
    {
      step: "publish",
      state: input.published ? "done" : input.qaScore !== null ? "active" : "todo",
    },
  ];
  return steps;
}

export function nextAction(pipeline: PipelineState[]): PipelineState | undefined {
  return pipeline.find((s) => s.state === "active") ?? pipeline.find((s) => s.state === "todo");
}

export const EXPERIENCE_PRESETS = [
  { id: "CINEMATIC_JOURNEY", name: "Cinematic Journey", theme: "cinematic" },
  { id: "LUXURY_ALBUM", name: "Luxury Memory Album", theme: "luxury" },
  { id: "INTERACTIVE_STORY", name: "Interactive Story", theme: "modern" },
  { id: "CUSTOM", name: "Custom", theme: "cinematic" },
] as const;

export const PROJECT_TYPES = [
  "wedding",
  "engagement",
  "anniversary",
  "birthday",
  "baby-shower",
  "family",
  "corporate",
  "travel",
  "memorial",
  "custom",
] as const;
