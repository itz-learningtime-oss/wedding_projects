import { desc, eq } from "drizzle-orm";
import { Resend } from "resend";
import { db } from "@/db";
import { campaignRuns, campaignTemplates, clients, projects } from "@/db/schema";
import { ensureStudio } from "@/services/projects/service";
import { logActivity } from "@/services/jobs";

export const DEFAULT_CAMPAIGNS = [
  {
    key: "client-preview-ready",
    label: "Client preview ready",
    subjectTemplate: "Your preview is ready — {{projectName}}",
    bodyTemplate:
      "Hello {{clientName}},\n\nYour cinematic preview for {{projectName}} is ready to review.\nPreview URL: {{previewUrl}}\n{{passwordLine}}\n\nMessage from the studio:\n{{publicNotes}}\n",
  },
  {
    key: "client-revisions-complete",
    label: "Revisions complete",
    subjectTemplate: "Updated preview available — {{projectName}}",
    bodyTemplate:
      "Hello {{clientName}},\n\nWe have applied the requested changes for {{projectName}}.\nPreview URL: {{previewUrl}}\n{{passwordLine}}\n",
  },
  {
    key: "publish-delivered",
    label: "Published experience delivered",
    subjectTemplate: "Your experience is live — {{projectName}}",
    bodyTemplate:
      "Hello {{clientName}},\n\nYour published experience is now live.\nExperience URL: {{publishedUrl}}\n{{passwordLine}}\n",
  },
] as const;

export async function ensureDefaultCampaigns(projectId: string): Promise<void> {
  const [project] = await db.select().from(projects).where(eq(projects.id, projectId)).limit(1);
  if (!project) return;
  const studioId = await ensureStudio();
  for (const tpl of DEFAULT_CAMPAIGNS) {
    const [exists] = await db
      .select({ id: campaignTemplates.id })
      .from(campaignTemplates)
      .where(eq(campaignTemplates.projectId, projectId))
      .limit(1);
    if (exists) break;
    await db.insert(campaignTemplates).values({
      studioId,
      projectId,
      key: tpl.key,
      label: tpl.label,
      channel: "EMAIL",
      subjectTemplate: tpl.subjectTemplate,
      bodyTemplate: tpl.bodyTemplate,
      enabled: true,
    });
  }
}

function interpolate(template: string, vars: Record<string, string>): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key: string) => vars[key] ?? "");
}

export async function listCampaignTemplates(projectId: string) {
  await ensureDefaultCampaigns(projectId);
  return db.select().from(campaignTemplates).where(eq(campaignTemplates.projectId, projectId)).orderBy(campaignTemplates.label);
}

export async function listCampaignRuns(projectId: string) {
  return db.select().from(campaignRuns).where(eq(campaignRuns.projectId, projectId)).orderBy(desc(campaignRuns.createdAt)).limit(20);
}

export async function sendProjectCampaign(params: { projectId: string; key: string }) {
  await ensureDefaultCampaigns(params.projectId);
  const [project] = await db.select().from(projects).where(eq(projects.id, params.projectId)).limit(1);
  if (!project) throw new Error("Project not found");
  const [client] = await db.select().from(clients).where(eq(clients.id, project.clientId)).limit(1);
  if (!client?.email) throw new Error("Client email is missing");
  const [template] = await db
    .select()
    .from(campaignTemplates)
    .where(eq(campaignTemplates.projectId, params.projectId))
    .limit(50)
    .then((rows) => rows.filter((r) => r.key === params.key));
  if (!template) throw new Error("Campaign template not found");

  const previewUrl = `${process.env.NEXT_PUBLIC_APP_URL ?? "http://127.0.0.1:3000"}/client/${project.clientPortalToken ?? ""}`;
  const publishedUrl = `${process.env.NEXT_PUBLIC_APP_URL ?? "http://127.0.0.1:3000"}/experience/${project.slug}`;
  const vars = {
    clientName: client.name,
    projectName: project.name,
    previewUrl,
    publishedUrl,
    passwordLine: project.previewPassword ? `Preview password: ${project.previewPassword}` : "",
    publicNotes: project.publicNotes ?? "",
  };
  const subject = interpolate(template.subjectTemplate, vars);
  const body = interpolate(template.bodyTemplate, vars);

  const [run] = await db
    .insert(campaignRuns)
    .values({
      projectId: params.projectId,
      templateId: template.id,
      channel: "EMAIL",
      recipientEmail: client.email,
      recipientName: client.name,
      status: "DRAFT",
      subject,
      body,
    })
    .returning();

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    await db.update(campaignRuns).set({ status: "SKIPPED", error: "RESEND_API_KEY not configured" }).where(eq(campaignRuns.id, run.id));
    await logActivity({ projectId: params.projectId, area: "campaign", level: "warn", message: `Campaign "${template.label}" prepared but not sent (no RESEND_API_KEY).` });
    return { sent: false, skipped: true };
  }

  const resend = new Resend(key);
  try {
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || "Wedding Experience Studio <onboarding@resend.dev>",
      to: client.email,
      subject,
      text: body,
    });
    await db.update(campaignRuns).set({ status: "SENT", sentAt: new Date() }).where(eq(campaignRuns.id, run.id));
    await logActivity({ projectId: params.projectId, area: "campaign", message: `Campaign sent: ${template.label} → ${client.email}` });
    return { sent: true, skipped: false };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Email send failed";
    await db.update(campaignRuns).set({ status: "FAILED", error: message }).where(eq(campaignRuns.id, run.id));
    await logActivity({ projectId: params.projectId, area: "campaign", level: "error", message: `Campaign failed: ${template.label} → ${message}` });
    throw error;
  }
}
