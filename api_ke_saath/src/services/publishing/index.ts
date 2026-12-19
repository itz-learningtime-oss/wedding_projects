/**
 * Publishing Agent + DeploymentProvider abstraction (spec §53, §93, §103)
 * and the export/backup surface (spec §52).
 */
import { and, desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import {
  builds,
  chapters,
  clients,
  eventClusters,
  experiences,
  mediaAssets,
  projects,
  qaReports,
  scenes,
  stories,
} from "@/db/schema";
import type { ExperienceDocument } from "@/lib/schemas";
import { experienceUrl } from "@/lib/urls";
import { getStorage, storageKeys } from "@/services/storage";
import { advanceStatus, recordApproval } from "@/services/projects/service";
import { logActivity } from "@/services/jobs";

export interface DeploymentTarget {
  id: string;
  name: string;
  available: boolean;
  note: string;
}

export interface DeploymentProvider {
  readonly id: string;
  publish(params: {
    projectId: string;
    slug: string;
    version: number;
    document: ExperienceDocument;
  }): Promise<{ url: string; logs: string[] }>;
  unpublish(params: { projectId: string; slug: string }): Promise<void>;
}

/**
 * Serves the generated experience from this deployment via a dedicated,
 * dashboard-free route, and writes a portable artifact to storage.
 */
class LocalDeploymentProvider implements DeploymentProvider {
  readonly id = "local";
  async publish(params: {
    projectId: string;
    slug: string;
    version: number;
    document: ExperienceDocument;
  }) {
    const storage = getStorage();
    const key = storageKeys.export(params.projectId, `experience-v${params.version}.json`);
    await storage.put(key, Buffer.from(JSON.stringify(params.document, null, 2)), "application/json");
    return {
      url: experienceUrl(params.slug),
      logs: [
        `Artifact written to ${key}`,
        `Experience route served at ${experienceUrl(params.slug)}`,
        "Studio bundle excluded from the client route (separate layout, no dashboard code).",
      ],
    };
  }
  async unpublish() {
    /* the route checks publishStatus, nothing to tear down locally */
  }
}

export const DEPLOYMENT_TARGETS: DeploymentTarget[] = [
  { id: "local", name: "This deployment (private link)", available: true, note: "Serves /experience/<slug> from the platform." },
  { id: "cloud-run", name: "Google Cloud Run", available: false, note: "PLANNED — provider interface ready, adapter not implemented." },
  { id: "firebase", name: "Firebase Hosting", available: false, note: "PLANNED — provider interface ready, adapter not implemented." },
  { id: "cloudflare", name: "Cloudflare Pages", available: false, note: "PLANNED — provider interface ready, adapter not implemented." },
];

export function getDeploymentProvider(target: string): DeploymentProvider {
  if (target !== "local") throw new Error(`Deployment target "${target}" is PLANNED and not implemented yet.`);
  return new LocalDeploymentProvider();
}

export interface ReadinessCheck {
  id: string;
  label: string;
  ok: boolean;
  detail: string;
  blocking: boolean;
}

/** Publishing Agent: validates readiness before anything leaves the studio. */
export async function checkPublishReadiness(projectId: string): Promise<ReadinessCheck[]> {
  const [project] = await db.select().from(projects).where(eq(projects.id, projectId)).limit(1);
  if (!project) return [{ id: "project", label: "Project exists", ok: false, detail: "Not found", blocking: true }];

  const [story] = await db
    .select()
    .from(stories)
    .where(and(eq(stories.projectId, projectId), sql`${stories.status} <> 'SUPERSEDED'`))
    .orderBy(desc(stories.version))
    .limit(1);
  const [experience] = await db
    .select()
    .from(experiences)
    .where(eq(experiences.projectId, projectId))
    .orderBy(desc(experiences.version))
    .limit(1);
  const [qa] = await db
    .select()
    .from(qaReports)
    .where(eq(qaReports.projectId, projectId))
    .orderBy(desc(qaReports.createdAt))
    .limit(1);
  const [{ mediaCount }] = await db
    .select({ mediaCount: sql<number>`count(*)` })
    .from(mediaAssets)
    .where(eq(mediaAssets.projectId, projectId));

  return [
    {
      id: "media",
      label: "Project contains media",
      ok: Number(mediaCount) > 0,
      detail: `${Number(mediaCount)} assets imported`,
      blocking: true,
    },
    {
      id: "story",
      label: "Story approved by the creator",
      ok: story?.status === "APPROVED",
      detail: story ? `Story v${story.version} — ${story.status}` : "No story generated",
      blocking: true,
    },
    {
      id: "experience",
      label: "Experience built",
      ok: Boolean(experience),
      detail: experience ? `Experience v${experience.version}` : "Not built",
      blocking: true,
    },
    {
      id: "preview-approved",
      label: "Preview approved",
      ok: Boolean(experience?.approved),
      detail: experience?.approved ? "Creator approved the preview" : "Approve the preview first",
      blocking: true,
    },
    {
      id: "qa",
      label: "QA run with no blocking errors",
      ok: Boolean(qa) && (qa?.errors?.length ?? 0) === 0,
      detail: qa ? `Score ${qa.score}/100, ${qa.errors.length} errors` : "QA has not been run",
      blocking: true,
    },
    {
      id: "qa-score",
      label: "QA score at or above 70",
      ok: (qa?.score ?? 0) >= 70,
      detail: qa ? `Score ${qa.score}/100` : "No score",
      blocking: false,
    },
  ];
}

export async function publishProject(params: {
  projectId: string;
  visibility: "PRIVATE_LINK" | "PASSWORD_PROTECTED" | "PUBLIC";
  password?: string;
  target: string;
}): Promise<{ url: string; buildId: string }> {
  const readiness = await checkPublishReadiness(params.projectId);
  const blocked = readiness.filter((r) => r.blocking && !r.ok);
  if (blocked.length) throw new Error(`Not ready to publish: ${blocked.map((b) => b.label).join(", ")}`);

  const [project] = await db.select().from(projects).where(eq(projects.id, params.projectId)).limit(1);
  const [experience] = await db
    .select()
    .from(experiences)
    .where(eq(experiences.projectId, params.projectId))
    .orderBy(desc(experiences.version))
    .limit(1);
  if (!project || !experience) throw new Error("Project or experience missing");

  const provider = getDeploymentProvider(params.target);
  const [build] = await db
    .insert(builds)
    .values({
      projectId: params.projectId,
      experienceId: experience.id,
      version: experience.version,
      status: "RUNNING",
      target: params.target,
      logs: ["Publish started"],
    })
    .returning();

  try {
    const result = await provider.publish({
      projectId: params.projectId,
      slug: project.slug,
      version: experience.version,
      document: experience.document as unknown as ExperienceDocument,
    });
    await db
      .update(builds)
      .set({ status: "COMPLETED", url: result.url, logs: ["Publish started", ...result.logs], completedAt: new Date() })
      .where(eq(builds.id, build.id));
    await db
      .update(projects)
      .set({
        publishStatus: params.visibility,
        accessPassword: params.visibility === "PASSWORD_PROTECTED" ? (params.password ?? null) : null,
        publishedAt: new Date(),
        status: "PUBLISHED",
        updatedAt: new Date(),
      })
      .where(eq(projects.id, params.projectId));
    await recordApproval(params.projectId, "GATE_PUBLISH", `Published to ${params.target}`);
    await advanceStatus(params.projectId, "PUBLISHED");
    await logActivity({ projectId: params.projectId, area: "publish", message: `Published to ${result.url}` });
    return { url: result.url, buildId: build.id };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Publish failed";
    await db
      .update(builds)
      .set({ status: "FAILED", errors: [message], completedAt: new Date() })
      .where(eq(builds.id, build.id));
    await logActivity({ projectId: params.projectId, area: "publish", level: "error", message: `Publish failed: ${message}` });
    throw error;
  }
}

export async function unpublishProject(projectId: string): Promise<void> {
  await db
    .update(projects)
    .set({ publishStatus: "UNPUBLISHED", accessPassword: null, status: "READY_TO_PUBLISH", updatedAt: new Date() })
    .where(eq(projects.id, projectId));
  await logActivity({ projectId, area: "publish", message: "Experience unpublished." });
}

export async function listBuilds(projectId: string) {
  return db.select().from(builds).where(eq(builds.projectId, projectId)).orderBy(desc(builds.createdAt)).limit(10);
}

/** Portable project backup (spec §52) — never lock a project into this DB. */
export async function exportProject(projectId: string) {
  const [project] = await db.select().from(projects).where(eq(projects.id, projectId)).limit(1);
  if (!project) throw new Error("Project not found");
  const [client] = await db.select().from(clients).where(eq(clients.id, project.clientId)).limit(1);
  const media = await db.select().from(mediaAssets).where(eq(mediaAssets.projectId, projectId));
  const storyRows = await db.select().from(stories).where(eq(stories.projectId, projectId));
  const chapterRows = await db.select().from(chapters).where(eq(chapters.projectId, projectId));
  const sceneRows = await db.select().from(scenes).where(eq(scenes.projectId, projectId));
  const clusterRows = await db.select().from(eventClusters).where(eq(eventClusters.projectId, projectId));
  const experienceRows = await db.select().from(experiences).where(eq(experiences.projectId, projectId));

  return {
    exportedAt: new Date().toISOString(),
    formatVersion: 1,
    project,
    client,
    mediaManifest: media.map((m) => ({
      id: m.id,
      fileName: m.fileName,
      kind: m.kind,
      storageKey: m.storageKey,
      hash: m.hash,
      phash: m.phash,
      width: m.width,
      height: m.height,
      duration: m.duration,
      captureDate: m.captureDate,
      qualityScore: m.qualityScore,
      grade: m.grade,
      tags: m.tags,
      intelligence: m.intelligence,
    })),
    stories: storyRows,
    chapters: chapterRows,
    scenes: sceneRows,
    clusters: clusterRows,
    experiences: experienceRows,
  };
}
