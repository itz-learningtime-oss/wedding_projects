import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { PipelineBar } from "@/components/studio/PipelineBar";
import { Tag } from "@/components/ui";
import { formatDate, statusLabel } from "@/lib/format";
import { getProjectDetail } from "@/services/projects/service";

export const dynamic = "force-dynamic";

export default async function ProjectLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  const detail = await getProjectDetail(projectId);
  if (!detail) notFound();

  return (
    <div className="space-y-6">
      <header className="panel p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="eyebrow">{detail.client.name}</div>
            <h1 className="display mt-1 truncate text-2xl">{detail.project.name}</h1>
            <div className="mt-1 text-[12px] text-[var(--studio-muted)]">
              {detail.project.type} · {detail.project.eventDate ? formatDate(detail.project.eventDate) : "no event date"}
              {detail.project.location ? ` · ${detail.project.location}` : ""}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Tag tone="accent">{statusLabel(detail.project.status)}</Tag>
            <Tag>{detail.stats.total} assets</Tag>
            <Tag>theme: {detail.project.themeId}</Tag>
            {detail.project.publishStatus !== "UNPUBLISHED" ? (
              <Tag tone="ok">{statusLabel(detail.project.publishStatus)}</Tag>
            ) : null}
          </div>
        </div>
        <div className="mt-4 border-t border-[var(--studio-line)] pt-3">
          <PipelineBar projectId={projectId} pipeline={detail.pipeline} />
        </div>
      </header>
      <div className="fade-in">{children}</div>
    </div>
  );
}
