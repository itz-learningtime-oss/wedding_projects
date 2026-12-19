export type MediaVariantName = "thumb" | "medium" | "large" | "original" | "poster";

/** Stable, ownership-checked media URL (route handler enforces the asset exists). */
export function mediaUrl(assetId: string, variant: MediaVariantName = "medium"): string {
  return `/api/media/${assetId}/file?v=${variant}`;
}

export function experienceUrl(slug: string): string {
  return `/experience/${slug}`;
}

export function studioProjectUrl(projectId: string, sub = ""): string {
  return `/studio/projects/${projectId}${sub ? `/${sub}` : ""}`;
}
