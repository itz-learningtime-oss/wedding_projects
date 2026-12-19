import { notFound } from "next/navigation";
import { LinkButton, Panel, SectionTitle, Stat } from "@/components/ui";
import { MediaWorkspace } from "@/features/media/MediaWorkspace";
import { formatBytes } from "@/lib/format";
import { getProjectDetail } from "@/services/projects/service";

export const dynamic = "force-dynamic";

export default async function MediaPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const detail = await getProjectDetail(projectId);
  if (!detail) notFound();

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Stat label="Assets" value={detail.stats.total} hint={formatBytes(detail.stats.bytes)} />
        <Stat label="Images" value={detail.stats.images} />
        <Stat label="Videos" value={detail.stats.videos} />
        <Stat label="Processed" value={`${detail.stats.analyzed}/${detail.stats.total}`} />
        <Stat label="Failed" value={detail.stats.failed} hint="Retryable" />
      </div>

      {detail.stats.total > 0 ? (
        <Panel>
          <SectionTitle
            eyebrow="Next"
            title="Media imported — run the intelligence pass"
            description="Quality metrics are computed at import. Semantic analysis, clustering and the timeline run in the AI Analysis stage."
            action={<LinkButton href={`/studio/projects/${projectId}/analysis`} variant="primary" size="sm">Go to AI Analysis</LinkButton>}
          />
        </Panel>
      ) : null}

      <MediaWorkspace projectId={projectId} />
    </div>
  );
}
