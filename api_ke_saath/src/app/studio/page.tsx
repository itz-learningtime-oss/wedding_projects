import Link from "next/link";
import { desc, sql } from "drizzle-orm";
import { db } from "@/db";
import { activityLog, clients, jobs } from "@/db/schema";
import { EmptyState, LinkButton, Panel, SectionTitle, Stat, Tag } from "@/components/ui";
import { PipelineBar } from "@/components/studio/PipelineBar";
import { formatBytes, formatDateTime, statusLabel } from "@/lib/format";
import { listProjectSummaries } from "@/services/projects/service";
import { getAIStatus } from "@/services/ai/manager";
import { nextAction } from "@/lib/lifecycle";
import { PIPELINE_STEPS } from "@/lib/lifecycle";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [projects, clientRows, recentJobs, recentLogs] = await Promise.all([
    listProjectSummaries(),
    db.select({ count: sql<number>`count(*)` }).from(clients),
    db.select().from(jobs).orderBy(desc(jobs.startedAt)).limit(6),
    db.select().from(activityLog).orderBy(desc(activityLog.createdAt)).limit(8),
  ]);

  const ai = await getAIStatus().catch(() => ({ available: false, provider: "none", model: "none" }));
  const totalMedia = projects.reduce((s, p) => s + p.mediaCount, 0);
  const totalBytes = projects.reduce((s, p) => s + p.storageBytes, 0);
  const analysed = projects.reduce((s, p) => s + p.analyzedCount, 0);
  const active = projects.filter((p) => !["PUBLISHED", "ARCHIVED"].includes(p.status));
  const published = projects.filter((p) => p.status === "PUBLISHED");

  if (!projects.length) {
    return (
      <div className="fade-in space-y-8">
        <div className="panel px-8 py-16 text-center">
          <div className="eyebrow">Welcome to</div>
          <h1 className="display mt-3 text-3xl sm:text-4xl">Wedding Experience Studio</h1>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-[var(--studio-muted)]">
            Turn thousands of memories into one unforgettable experience. Import a client&apos;s real media, let the
            system organise and score it, direct the story, and publish a cinematic website.
          </p>
          <div className="mt-7 flex justify-center gap-3">
            <LinkButton href="/studio/projects/new" variant="primary">
              Create Your First Project
            </LinkButton>
            <LinkButton href="/studio/clients" variant="ghost">
              Add a client first
            </LinkButton>
          </div>
        </div>

        <Panel>
          <SectionTitle eyebrow="Onboarding" title="How the production pipeline works" />
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PIPELINE_STEPS.map((step, i) => (
              <li key={step.id} className="panel-flat p-4">
                <div className="eyebrow">Step {i + 1}</div>
                <div className="mt-1 text-[14px]">{step.label}</div>
                <p className="mt-1 text-[12px] text-[var(--studio-muted)]">{step.description}</p>
              </li>
            ))}
          </ol>
        </Panel>
      </div>
    );
  }

  return (
    <div className="fade-in space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="eyebrow">Dashboard</div>
          <h1 className="display mt-1 text-2xl">Production overview</h1>
        </div>
        <LinkButton href="/studio/projects/new" variant="primary">
          New project
        </LinkButton>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Stat label="Active projects" value={active.length} hint={`${published.length} published`} />
        <Stat label="Clients" value={Number(clientRows[0]?.count ?? 0)} />
        <Stat label="Media assets" value={totalMedia} hint={`${formatBytes(totalBytes)} stored`} />
        <Stat
          label="Analysed"
          value={totalMedia ? `${Math.round((analysed / totalMedia) * 100)}%` : "—"}
          hint={`${analysed}/${totalMedia} assets`}
        />
        <Stat
          label="AI provider"
          value={ai.available ? ai.provider : "Deterministic"}
          hint={ai.available ? ai.model : "No provider — heuristics active"}
        />
      </div>

      <Panel padded={false}>
        <div className="p-5">
          <SectionTitle
            eyebrow="Projects"
            title="Pipeline status"
            action={<LinkButton href="/studio/projects" variant="ghost" size="sm">View all</LinkButton>}
          />
        </div>
        <div className="divide-y divide-[var(--studio-line)] border-t border-[var(--studio-line)]">
          {projects.slice(0, 6).map((p) => {
            const next = nextAction(p.pipeline);
            const nextStep = PIPELINE_STEPS.find((s) => s.id === next?.step);
            return (
              <div key={p.id} className="flex flex-col gap-3 p-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link href={`/studio/projects/${p.id}`} className="display truncate text-[15px] hover:text-[var(--studio-accent)]">
                      {p.name}
                    </Link>
                    <Tag>{statusLabel(p.status)}</Tag>
                    {p.publishStatus !== "UNPUBLISHED" ? <Tag tone="ok">{statusLabel(p.publishStatus)}</Tag> : null}
                  </div>
                  <div className="mt-1 text-[12px] text-[var(--studio-muted)]">
                    {p.clientName} · {p.mediaCount} assets · {formatBytes(p.storageBytes)}
                    {nextStep ? <> · next: <span className="text-[var(--studio-accent)]">{nextStep.label}</span></> : null}
                  </div>
                </div>
                <div className="lg:max-w-[54%]">
                  <PipelineBar projectId={p.id} pipeline={p.pipeline} />
                </div>
              </div>
            );
          })}
        </div>
      </Panel>

      <div className="grid gap-5 lg:grid-cols-2">
        <Panel>
          <SectionTitle eyebrow="Jobs" title="Recent processing" />
          {recentJobs.length ? (
            <ul className="space-y-2.5">
              {recentJobs.map((j) => (
                <li key={j.id} className="flex items-center justify-between gap-3 text-[13px]">
                  <span className="truncate">{j.label}</span>
                  <span className="flex items-center gap-2 text-[11px] text-[var(--studio-faint)]">
                    {j.completed}/{j.total || "?"}
                    <Tag tone={j.status === "COMPLETED" ? "ok" : j.status === "FAILED" ? "fail" : "warn"}>{j.status}</Tag>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[13px] text-[var(--studio-muted)]">No jobs have run yet.</p>
          )}
        </Panel>

        <Panel>
          <SectionTitle eyebrow="Observability" title="Activity log" />
          {recentLogs.length ? (
            <ul className="space-y-2.5">
              {recentLogs.map((l) => (
                <li key={l.id} className="text-[13px]">
                  <span className="text-[var(--studio-faint)]">{formatDateTime(l.createdAt)} · </span>
                  <span className={l.level === "error" ? "text-[var(--studio-fail)]" : ""}>{l.message}</span>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="Nothing logged yet" message="Every import, analysis and publish writes a plain-language entry here." />
          )}
        </Panel>
      </div>
    </div>
  );
}
