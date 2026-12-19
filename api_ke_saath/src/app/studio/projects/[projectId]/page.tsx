import Link from "next/link";
import { notFound } from "next/navigation";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { activityLog } from "@/db/schema";
import { KeyValue, LinkButton, Panel, SectionTitle, Stat, Tag } from "@/components/ui";
import { FeedbackManager } from "@/features/feedback/FeedbackManager";
import { CampaignManager } from "@/features/campaigns/CampaignManager";
import { CreativeDirectorPanel } from "@/features/projects/CreativeDirectorPanel";
import { formatBytes, formatDate, formatDateTime, statusLabel } from "@/lib/format";
import { APPROVAL_GATES, PIPELINE_STEPS, nextAction } from "@/lib/lifecycle";
import { getProjectDetail } from "@/services/projects/service";
import { listJobs } from "@/services/jobs";

export const dynamic = "force-dynamic";

export default async function ProjectOverviewPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const detail = await getProjectDetail(projectId);
  if (!detail) notFound();

  const [jobs, logs] = await Promise.all([
    listJobs(projectId, 6),
    db.select().from(activityLog).where(eq(activityLog.projectId, projectId)).orderBy(desc(activityLog.createdAt)).limit(8),
  ]);

  const next = nextAction(detail.pipeline);
  const nextStep = PIPELINE_STEPS.find((s) => s.id === next?.step);
  const gates = Object.entries(APPROVAL_GATES) as [keyof typeof APPROVAL_GATES, string][];

  return (
    <div className="space-y-6">
      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <Panel>
          <SectionTitle eyebrow="Project" title="Details" />
          <KeyValue
            items={[
              { label: "Client", value: detail.client.name },
              { label: "Status", value: statusLabel(detail.project.status) },
              { label: "Event date", value: formatDate(detail.project.eventDate) },
              { label: "Location", value: detail.project.location || "—" },
              { label: "Subjects", value: detail.project.subjectNames.join(" & ") || "—" },
              { label: "Experience preset", value: detail.project.experiencePreset },
              { label: "Theme", value: detail.project.themeId },
              { label: "Slug", value: detail.project.slug },
            ]}
          />
          {detail.project.briefing ? (
            <div className="mt-4 border-t border-[var(--studio-line)] pt-3">
              <div className="eyebrow mb-1">Creator briefing</div>
              <p className="text-[13px] text-[var(--studio-muted)]">{detail.project.briefing}</p>
            </div>
          ) : null}
        </Panel>

        <div className="space-y-5">
          <Panel>
            <SectionTitle eyebrow="Next action" title={nextStep?.label ?? "Everything is done"} />
            <p className="text-[13px] text-[var(--studio-muted)]">{nextStep?.description ?? "This project is published."}</p>
            {nextStep ? (
              <div className="mt-4">
                <LinkButton href={nextStep.href(projectId)} variant="primary">
                  Go to {nextStep.label}
                </LinkButton>
              </div>
            ) : null}
          </Panel>

          <Panel>
            <SectionTitle eyebrow="Human approval gates" title="Sign-off" />
            <ul className="space-y-2">
              {gates.map(([gate, label]) => {
                const approved = detail.approvals.find((a) => a.gate === gate);
                return (
                  <li key={gate} className="flex items-center justify-between gap-3 text-[13px]">
                    <span>{label}</span>
                    {approved ? <Tag tone="ok">{formatDate(approved.approvedAt)}</Tag> : <Tag>Pending</Tag>}
                  </li>
                );
              })}
            </ul>
          </Panel>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-6">
        <Stat label="Assets" value={detail.stats.total} hint={formatBytes(detail.stats.bytes)} />
        <Stat label="Images" value={detail.stats.images} />
        <Stat label="Videos" value={detail.stats.videos} />
        <Stat label="Recommended" value={detail.stats.recommended} hint="Top quality band" />
        <Stat label="Chapters" value={detail.chapters.length} />
        <Stat label="Scenes" value={detail.scenes.length} />
      </div>

      <CreativeDirectorPanel projectId={projectId} initial={detail.direction} />

      <FeedbackManager projectId={projectId} />

      <CampaignManager projectId={projectId} />

      <div className="grid gap-5 lg:grid-cols-2">
        <Panel>
          <SectionTitle eyebrow="Jobs" title="Processing history" />
          {jobs.length ? (
            <ul className="space-y-2.5">
              {jobs.map((j) => (
                <li key={j.id} className="flex items-center justify-between gap-3 text-[13px]">
                  <span className="truncate">{j.label}</span>
                  <span className="flex items-center gap-2 text-[11px] text-[var(--studio-faint)]">
                    {j.completed}/{j.total || "?"} {j.failed ? `· ${j.failed} failed` : ""}
                    <Tag tone={j.status === "COMPLETED" ? "ok" : j.status === "FAILED" ? "fail" : "warn"}>{j.status}</Tag>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[13px] text-[var(--studio-muted)]">No jobs yet for this project.</p>
          )}
        </Panel>

        <Panel>
          <SectionTitle
            eyebrow="Data"
            title="Export & danger zone"
            description="Projects are portable. Nothing is locked into this database."
          />
          <div className="flex flex-wrap gap-2">
            <Link href={`/api/projects/${projectId}/export`} className="btn btn-sm">
              Export project JSON
            </Link>
            <LinkButton href={`/studio/projects/${projectId}/publish`} size="sm" variant="ghost">
              Publishing & privacy
            </LinkButton>
          </div>
          <div className="mt-4 border-t border-[var(--studio-line)] pt-3">
            <div className="eyebrow mb-2">Activity</div>
            <ul className="space-y-1.5 text-[12px] text-[var(--studio-muted)]">
              {logs.length ? (
                logs.map((l) => (
                  <li key={l.id}>
                    <span className="text-[var(--studio-faint)]">{formatDateTime(l.createdAt)} · </span>
                    {l.message}
                  </li>
                ))
              ) : (
                <li>No activity recorded yet.</li>
              )}
            </ul>
          </div>
        </Panel>
      </div>
    </div>
  );
}
