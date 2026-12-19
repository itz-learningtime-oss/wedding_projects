import Link from "next/link";
import { EmptyState, LinkButton, Panel, Tag } from "@/components/ui";
import { PipelineBar } from "@/components/studio/PipelineBar";
import { formatBytes, formatDate, statusLabel } from "@/lib/format";
import { listProjectSummaries } from "@/services/projects/service";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const projects = await listProjectSummaries();

  return (
    <div className="fade-in space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="eyebrow">Projects</div>
          <h1 className="display mt-1 text-2xl">All projects</h1>
        </div>
        <LinkButton href="/studio/projects/new" variant="primary">
          New project
        </LinkButton>
      </div>

      {!projects.length ? (
        <EmptyState
          title="No projects yet."
          message="Your next cinematic story starts here."
          action={<LinkButton href="/studio/projects/new" variant="primary">Create project</LinkButton>}
        />
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {projects.map((p) => (
            <Panel key={p.id}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <Link href={`/studio/projects/${p.id}`} className="display text-[17px] hover:text-[var(--studio-accent)]">
                    {p.name}
                  </Link>
                  <div className="mt-1 text-[12px] text-[var(--studio-muted)]">
                    {p.clientName} · {p.type} · {p.eventDate ? formatDate(p.eventDate) : "no date"}
                  </div>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  <Tag>{statusLabel(p.status)}</Tag>
                  {p.publishStatus !== "UNPUBLISHED" ? <Tag tone="ok">{statusLabel(p.publishStatus)}</Tag> : null}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-4 gap-3 text-center">
                <div>
                  <div className="display text-lg">{p.mediaCount}</div>
                  <div className="eyebrow">Assets</div>
                </div>
                <div>
                  <div className="display text-lg">{p.videoCount}</div>
                  <div className="eyebrow">Videos</div>
                </div>
                <div>
                  <div className="display text-lg">{p.sceneCount}</div>
                  <div className="eyebrow">Scenes</div>
                </div>
                <div>
                  <div className="display text-lg">{p.qaScore ?? "—"}</div>
                  <div className="eyebrow">QA</div>
                </div>
              </div>

              <div className="mt-4 border-t border-[var(--studio-line)] pt-3">
                <PipelineBar projectId={p.id} pipeline={p.pipeline} />
              </div>
              <div className="mt-3 text-[11px] text-[var(--studio-faint)]">
                {formatBytes(p.storageBytes)} stored · theme {p.themeId} · updated {formatDate(p.updatedAt)}
              </div>
            </Panel>
          ))}
        </div>
      )}
    </div>
  );
}
