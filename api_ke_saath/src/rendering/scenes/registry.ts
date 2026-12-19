/**
 * Scene Engine registry (spec §25/§26).
 *
 * A scene template is metadata only. Renderers subscribe to the registry, so a
 * new template can be added without touching the story engine, the editor, or
 * the experience player.
 *
 * `renderer` declares which runtime currently implements it:
 *   DOM   — implemented now (cinematic DOM renderer, spec §98 fallback tier)
 *   WEBGL — PLANNED, Three.js tier (Phase 6)
 */

export type SceneRenderer = "DOM" | "WEBGL";
export type ImplementationState = "IMPLEMENTED" | "PLANNED";

export interface SceneTemplate {
  templateId: string;
  name: string;
  description: string;
  supportedMedia: ("IMAGE" | "VIDEO")[];
  minAssets: number;
  maxAssets: number;
  defaultDuration: number;
  parameters: { key: string; type: "number" | "string" | "boolean"; default: string | number | boolean; label: string }[];
  mobileBehavior: string;
  performanceProfile: "LOW" | "MEDIUM" | "HIGH";
  animationProfile: "subtle" | "moderate" | "expressive";
  renderer: SceneRenderer;
  domFallback: string;
  state: ImplementationState;
  narrativeRoles: string[];
}

const p = (
  key: string,
  type: "number" | "string" | "boolean",
  def: string | number | boolean,
  label: string,
) => ({ key, type, default: def, label });

export const SCENE_TEMPLATES: SceneTemplate[] = [
  {
    templateId: "CinematicHero",
    name: "Cinematic Hero",
    description: "Full-bleed opening frame with slow push-in and title typography.",
    supportedMedia: ["IMAGE", "VIDEO"],
    minAssets: 1,
    maxAssets: 3,
    defaultDuration: 12,
    parameters: [p("push", "number", 0.12, "Push-in amount"), p("titleDelay", "number", 0.4, "Title delay")],
    mobileBehavior: "Single asset, reduced push, portrait-safe crop",
    performanceProfile: "LOW",
    animationProfile: "subtle",
    renderer: "DOM",
    domFallback: "CinematicHero",
    state: "IMPLEMENTED",
    narrativeRoles: ["opening"],
  },
  {
    templateId: "CinematicPortrait",
    name: "Cinematic Portrait",
    description: "Single portrait held long with breathing motion and a quiet caption.",
    supportedMedia: ["IMAGE"],
    minAssets: 1,
    maxAssets: 1,
    defaultDuration: 8,
    parameters: [p("drift", "number", 0.06, "Drift amount")],
    mobileBehavior: "Identical, reduced drift",
    performanceProfile: "LOW",
    animationProfile: "subtle",
    renderer: "DOM",
    domFallback: "CinematicPortrait",
    state: "IMPLEMENTED",
    narrativeRoles: ["portrait", "couple", "person"],
  },
  {
    templateId: "PhotoWall",
    name: "Photo Wall",
    description: "Editorial mosaic that assembles as the viewer scrolls.",
    supportedMedia: ["IMAGE"],
    minAssets: 4,
    maxAssets: 24,
    defaultDuration: 14,
    parameters: [p("columns", "number", 4, "Columns"), p("stagger", "number", 0.06, "Stagger")],
    mobileBehavior: "2 columns, fewer assets",
    performanceProfile: "LOW",
    animationProfile: "moderate",
    renderer: "DOM",
    domFallback: "PhotoWall",
    state: "IMPLEMENTED",
    narrativeRoles: ["family", "people", "celebration"],
  },
  {
    templateId: "PhotoStack",
    name: "Photo Stack",
    description: "Prints stacking and fanning out, like a hand-held pile of photographs.",
    supportedMedia: ["IMAGE"],
    minAssets: 3,
    maxAssets: 12,
    defaultDuration: 12,
    parameters: [p("spread", "number", 0.5, "Spread"), p("rotation", "number", 6, "Max rotation")],
    mobileBehavior: "Tighter spread, 5 assets max",
    performanceProfile: "LOW",
    animationProfile: "moderate",
    renderer: "DOM",
    domFallback: "PhotoStack",
    state: "IMPLEMENTED",
    narrativeRoles: ["preparation", "details", "memory"],
  },
  {
    templateId: "Timeline",
    name: "Timeline",
    description: "Chronological ribbon of moments with time markers.",
    supportedMedia: ["IMAGE", "VIDEO"],
    minAssets: 3,
    maxAssets: 20,
    defaultDuration: 16,
    parameters: [p("showDates", "boolean", true, "Show dates")],
    mobileBehavior: "Vertical timeline",
    performanceProfile: "LOW",
    animationProfile: "subtle",
    renderer: "DOM",
    domFallback: "Timeline",
    state: "IMPLEMENTED",
    narrativeRoles: ["chronology", "ceremony"],
  },
  {
    templateId: "PhotoToVideo",
    name: "Photo → Video (Signature)",
    description:
      "Signature transition: camera approaches a photograph, the frame gains motion, video emerges, freezes, and returns to the memory field.",
    supportedMedia: ["IMAGE", "VIDEO"],
    minAssets: 1,
    maxAssets: 4,
    defaultDuration: 16,
    parameters: [p("holdBeforeMotion", "number", 2.5, "Hold before motion"), p("freezeAt", "number", 0.85, "Freeze point")],
    mobileBehavior: "Poster frame, tap to play, no scroll scrubbing",
    performanceProfile: "MEDIUM",
    animationProfile: "expressive",
    renderer: "DOM",
    domFallback: "PhotoToVideo",
    state: "IMPLEMENTED",
    narrativeRoles: ["signature", "ceremony", "celebration"],
  },
  {
    templateId: "Gallery",
    name: "Gallery",
    description: "Calm horizontal gallery for breathing room between chapters.",
    supportedMedia: ["IMAGE"],
    minAssets: 3,
    maxAssets: 30,
    defaultDuration: 14,
    parameters: [p("gap", "number", 24, "Gap")],
    mobileBehavior: "Swipeable strip",
    performanceProfile: "LOW",
    animationProfile: "subtle",
    renderer: "DOM",
    domFallback: "Gallery",
    state: "IMPLEMENTED",
    narrativeRoles: ["portraits", "people"],
  },
  {
    templateId: "FinalMemory",
    name: "Final Memory",
    description: "Closing frame — image recedes, typography holds, light fades.",
    supportedMedia: ["IMAGE", "VIDEO"],
    minAssets: 1,
    maxAssets: 3,
    defaultDuration: 12,
    parameters: [p("fade", "number", 0.8, "Fade depth")],
    mobileBehavior: "Identical",
    performanceProfile: "LOW",
    animationProfile: "subtle",
    renderer: "DOM",
    domFallback: "FinalMemory",
    state: "IMPLEMENTED",
    narrativeRoles: ["closing"],
  },
  /* ---- WebGL tier: registered, declared PLANNED, DOM fallback assigned ---- */
  {
    templateId: "PhotoTunnel",
    name: "Photo Tunnel",
    description: "Camera flies through a corridor of suspended photographs.",
    supportedMedia: ["IMAGE"],
    minAssets: 8,
    maxAssets: 40,
    defaultDuration: 18,
    parameters: [p("speed", "number", 0.6, "Fly speed"), p("radius", "number", 3, "Tunnel radius")],
    mobileBehavior: "Reduced depth, 12 textures max",
    performanceProfile: "HIGH",
    animationProfile: "expressive",
    renderer: "WEBGL",
    domFallback: "Gallery",
    state: "PLANNED",
    narrativeRoles: ["celebration", "journey"],
  },
  {
    templateId: "MemorySpiral",
    name: "Memory Spiral",
    description: "Photographs spiral outward around the viewer.",
    supportedMedia: ["IMAGE"],
    minAssets: 10,
    maxAssets: 60,
    defaultDuration: 18,
    parameters: [p("turns", "number", 2.5, "Turns")],
    mobileBehavior: "Flattened spiral",
    performanceProfile: "HIGH",
    animationProfile: "expressive",
    renderer: "WEBGL",
    domFallback: "PhotoWall",
    state: "PLANNED",
    narrativeRoles: ["memory", "reflection"],
  },
  {
    templateId: "MemoryCloud",
    name: "Memory Cloud",
    description: "Volumetric drift of memories in negative space.",
    supportedMedia: ["IMAGE"],
    minAssets: 12,
    maxAssets: 80,
    defaultDuration: 20,
    parameters: [p("drift", "number", 0.3, "Drift")],
    mobileBehavior: "Static cloud, 10 textures",
    performanceProfile: "HIGH",
    animationProfile: "expressive",
    renderer: "WEBGL",
    domFallback: "PhotoWall",
    state: "PLANNED",
    narrativeRoles: ["memory"],
  },
  {
    templateId: "PhotoRain",
    name: "Photo Rain",
    description: "Photographs fall gently through the frame.",
    supportedMedia: ["IMAGE"],
    minAssets: 10,
    maxAssets: 60,
    defaultDuration: 14,
    parameters: [p("density", "number", 0.5, "Density")],
    mobileBehavior: "Reduced density",
    performanceProfile: "HIGH",
    animationProfile: "expressive",
    renderer: "WEBGL",
    domFallback: "PhotoStack",
    state: "PLANNED",
    narrativeRoles: ["celebration"],
  },
  {
    templateId: "FloatingMemories",
    name: "Floating Memories",
    description: "Weightless suspended frames responding to pointer parallax.",
    supportedMedia: ["IMAGE"],
    minAssets: 6,
    maxAssets: 30,
    defaultDuration: 16,
    parameters: [p("parallax", "number", 0.4, "Parallax")],
    mobileBehavior: "Gyro-free, reduced count",
    performanceProfile: "MEDIUM",
    animationProfile: "moderate",
    renderer: "WEBGL",
    domFallback: "Gallery",
    state: "PLANNED",
    narrativeRoles: ["memory", "people"],
  },
  {
    templateId: "FamilyConstellation",
    name: "Family Constellation",
    description: "People nodes connected by relationship lines.",
    supportedMedia: ["IMAGE"],
    minAssets: 4,
    maxAssets: 40,
    defaultDuration: 18,
    parameters: [p("linkOpacity", "number", 0.35, "Link opacity")],
    mobileBehavior: "Grid of portraits",
    performanceProfile: "MEDIUM",
    animationProfile: "moderate",
    renderer: "WEBGL",
    domFallback: "PhotoWall",
    state: "PLANNED",
    narrativeRoles: ["family", "people"],
  },
  {
    templateId: "VideoToPhoto",
    name: "Video → Photo",
    description: "Reverse of the signature transition: motion settles into a still.",
    supportedMedia: ["IMAGE", "VIDEO"],
    minAssets: 1,
    maxAssets: 3,
    defaultDuration: 14,
    parameters: [p("settleAt", "number", 0.7, "Settle point")],
    mobileBehavior: "Poster + tap to play",
    performanceProfile: "MEDIUM",
    animationProfile: "expressive",
    renderer: "WEBGL",
    domFallback: "PhotoToVideo",
    state: "PLANNED",
    narrativeRoles: ["signature"],
  },
];

export const SCENE_TEMPLATE_MAP = new Map(SCENE_TEMPLATES.map((t) => [t.templateId, t]));

export function getSceneTemplate(id: string): SceneTemplate | undefined {
  return SCENE_TEMPLATE_MAP.get(id);
}

/** Resolves a template to something that can actually render today. */
export function resolveRenderableTemplate(id: string): SceneTemplate {
  const t = SCENE_TEMPLATE_MAP.get(id);
  if (!t) return SCENE_TEMPLATE_MAP.get("Gallery")!;
  if (t.state === "IMPLEMENTED") return t;
  return SCENE_TEMPLATE_MAP.get(t.domFallback) ?? SCENE_TEMPLATE_MAP.get("Gallery")!;
}

export const IMPLEMENTED_TEMPLATES = SCENE_TEMPLATES.filter((t) => t.state === "IMPLEMENTED");
