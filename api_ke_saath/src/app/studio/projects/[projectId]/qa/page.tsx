import { notFound } from "next/navigation";
import { ActionButton } from "@/components/studio/ActionButton";
import { EmptyState, LinkButton, Panel, SectionTitle, Stat, Tag } from "@/components/ui";
import { formatDateTime } from "@/lib/format";
import { getProjectDetail } from "@/services/projects/service";
import type { QAReportPayload } from "@/lib/schemas";

export const dynamic = "force-dynamic";

const TONE = { pass: "ok", warn: "warn", fail: "fail", skipped: "default" } as const;

export default async function QAPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const detail = await getProjectDetail(projectId);
  if (!detail) notFound();

  if (!detail.experience) {
    return (
      <EmptyState
        title="Nothing to check yet"
        message="QA runs against a built experience document — build one first."
        action={<LinkButton href={`/studio/projects/${projectId}/preview`} variant="primary">Go to preview</LinkButton>}
      />
    );
  }

  const report = detail.qa;
  const checks = (report?.checks ?? []) as unknown as QAReportPayload["checks"];
  const creative = (report?.creativeScore ?? {}) as Record<string, number>;

  return (
    <div className="space-y-5">
      <Panel>
        <SectionTitle
          eyebrow="QA Engine"
          title="Automated checks"
          description="Deterministic checks run against the built experience. Browser-level runtime checks are honestly reported as skipped until the Playwright harness ships."
          action={
            <ActionButton url={`/api/projects/${projectId}/experience`} body={{ action: "qa" }} variant="primary" size="sm" pendingText="Running…">
              Run QA
            </ActionButton>
          }
        />
        {report ? (
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Stat label="Score" value={`${report.score}/100`} hint={formatDateTime(report.createdAt)} />
            <Stat label="Errors" value={report.errors.length} />
            <Stat label="Warnings" value={report.warnings.length} />
            <Stat label="Checks" value={checks.length} />
          </div>
        ) : (
          <p className="text-[13px] text-[var(--studio-muted)]">No QA report yet.</p>
        )}
      </Panel>

      {report ? (
        <>
          <Panel>
            <SectionTitle eyebrow="Results" title="Check list" />
            <ul className="divide-y divide-[var(--studio-line)]">
              {checks.map((c) => (
                <li key={c.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                  <div className="min-w-0">
                    <div className="text-[13px]">{c.label}</div>
                    <div className="text-[11px] text-[var(--studio-faint)]">
                      {c.category} · {c.detail}
                    </div>
                  </div>
                  <Tag tone={TONE[c.status]}>{c.status}</Tag>
                </li>
              ))}
            </ul>
          </Panel>

          <div className="grid gap-5 lg:grid-cols-2">
            <Panel>
              <SectionTitle eyebrow="Advisory" title="Creative quality score" description="Directional, not absolute." />
              <ul className="space-y-2.5">
                {Object.entries(creative).map(([key, value]) => (
                  <li key={key}>
                    <div className="mb-1 flex justify-between text-[12px]">
                      <span className="capitalize">{key.replace(/([A-Z])/g, " $1")}</span>
                      <span className="text-[var(--studio-accent)]">{value}</span>
                    </div>
                    <div className="track">
                      <span style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </Panel>

            <Panel>
              <SectionTitle eyebrow="Issues" title="Errors & warnings" />
              {report.errors.length ? (
                <ul className="mb-3 list-inside list-disc space-y-1 text-[12px] text-[var(--studio-fail)]">
                  {report.errors.map((e, i) => (
                    <li key={i}>{e}</li>
                  ))}
                </ul>
              ) : (
                <p className="mb-3 text-[13px] text-[var(--studio-ok)]">No blocking errors.</p>
              )}
              {report.warnings.length ? (
                <ul className="list-inside list-disc space-y-1 text-[12px] text-[var(--studio-warn)]">
                  {report.warnings.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-[13px] text-[var(--studio-muted)]">No warnings.</p>
              )}
              <div className="mt-4 border-t border-[var(--studio-line)] pt-3">
                <LinkButton href={`/studio/projects/${projectId}/publish`} variant="primary" size="sm">
                  Continue to publishing
                </LinkButton>
              </div>
            </Panel>
          </div>
        </>
      ) : null}
    </div>
  );
}
