import Link from "next/link";
import { notFound } from "next/navigation";
import { Panel, SectionTitle, Tag } from "@/components/ui";
import { PublishPanel } from "@/features/publishing/PublishPanel";
import { formatDateTime } from "@/lib/format";
import { getProjectDetail } from "@/services/projects/service";
import { DEPLOYMENT_TARGETS, checkPublishReadiness, listBuilds } from "@/services/publishing";

export const dynamic = "force-dynamic";

export default async function PublishPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const detail = await getProjectDetail(projectId);
  if (!detail) notFound();

  const [readiness, builds] = await Promise.all([checkPublishReadiness(projectId), listBuilds(projectId)]);
  const ready = readiness.filter((r) => r.blocking).every((r) => r.ok);

  return (
    <div className="space-y-5">
      <Panel>
        <SectionTitle
          eyebrow="Publishing Agent"
          title="Readiness"
          description="Everything below is verified against real project data before the experience can leave the studio."
        />
        <ul className="divide-y divide-[var(--studio-line)]">
          {readiness.map((r) => (
            <li key={r.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
              <div>
                <div className="text-[13px]">{r.label}</div>
                <div className="text-[11px] text-[var(--studio-faint)]">{r.detail}</div>
              </div>
              <Tag tone={r.ok ? "ok" : r.blocking ? "fail" : "warn"}>
                {r.ok ? "ready" : r.blocking ? "blocking" : "advisory"}
              </Tag>
            </li>
          ))}
        </ul>
      </Panel>

      <PublishPanel
        projectId={projectId}
        slug={detail.project.slug}
        targets={DEPLOYMENT_TARGETS}
        publishStatus={detail.project.publishStatus}
        ready={ready}
      />

      <Panel>
        <SectionTitle eyebrow="Client workflow" title="External links" description="These URLs support an actual production review loop, not a static one-off site." />
        <div className="space-y-3 text-[13px]">
          <div>
            <div className="eyebrow">Client preview & feedback portal</div>
            <a className="text-[var(--studio-accent)] underline" href={`/client/${detail.project.clientPortalToken}`} target="_blank" rel="noreferrer">
              /client/{detail.project.clientPortalToken}
            </a>
          </div>
          <div>
            <div className="eyebrow">Guest upload portal</div>
            <a className="text-[var(--studio-accent)] underline" href={`/guest-upload/${detail.project.guestUploadToken}`} target="_blank" rel="noreferrer">
              /guest-upload/{detail.project.guestUploadToken}
            </a>
          </div>
        </div>
      </Panel>

      <div className="grid gap-5 lg:grid-cols-2">
        <Panel>
          <SectionTitle eyebrow="History" title="Builds" />
          {builds.length ? (
            <ul className="space-y-2">
              {builds.map((b) => (
                <li key={b.id} className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
                  <span>
                    v{b.version} · {b.target}{" "}
                    <span className="text-[var(--studio-faint)]">{formatDateTime(b.createdAt)}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    {b.url ? (
                      <Link href={b.url} target="_blank" className="text-[12px] text-[var(--studio-accent)] underline">
                        open
                      </Link>
                    ) : null}
                    <Tag tone={b.status === "COMPLETED" ? "ok" : b.status === "FAILED" ? "fail" : "warn"}>{b.status}</Tag>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[13px] text-[var(--studio-muted)]">No builds yet.</p>
          )}
        </Panel>

        <Panel>
          <SectionTitle eyebrow="Privacy" title="Client data handling" />
          <ul className="list-inside list-disc space-y-1.5 text-[12px] text-[var(--studio-muted)]">
            <li>Projects are private by default; the client URL is unlisted.</li>
            <li>Password protection stores a per-project access password.</li>
            <li>Deleting a project removes its database rows and every stored original and derivative.</li>
            <li>Client media is never used to train models. Analysis results are cached per asset and reused.</li>
            <li>Export the full project (media manifest + story + scenes) as JSON at any time.</li>
          </ul>
          <div className="mt-3">
            <Link href={`/api/projects/${projectId}/export`} className="btn btn-sm">
              Export project backup
            </Link>
          </div>
        </Panel>
      </div>
    </div>
  );
}
