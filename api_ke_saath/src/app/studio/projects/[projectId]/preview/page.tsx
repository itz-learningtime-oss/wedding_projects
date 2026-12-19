import { notFound } from "next/navigation";
import { ActionButton } from "@/components/studio/ActionButton";
import { EmptyState, LinkButton, Panel, SectionTitle, Tag } from "@/components/ui";
import { PreviewWorkspace } from "@/features/preview/PreviewWorkspace";
import type { ExperienceDocument } from "@/lib/schemas";
import { formatDateTime } from "@/lib/format";
import { getProjectDetail } from "@/services/projects/service";

export const dynamic = "force-dynamic";

export default async function PreviewPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const detail = await getProjectDetail(projectId);
  if (!detail) notFound();

  if (!detail.experience) {
    return (
      <EmptyState
        title="No experience built yet"
        message="Build the experience to combine story, scenes, theme and media into one renderable document."
        action={
          detail.story ? (
            <ActionButton url={`/api/projects/${projectId}/experience`} body={{ action: "build" }} variant="primary" pendingText="Building…">
              Build experience
            </ActionButton>
          ) : (
            <LinkButton href={`/studio/projects/${projectId}/story`} variant="primary">
              Create a story first
            </LinkButton>
          )
        }
      />
    );
  }

  const doc = detail.experience.document as unknown as ExperienceDocument;

  return (
    <div className="space-y-5">
      <Panel>
        <SectionTitle
          eyebrow={`Experience v${detail.experience.version} · ${detail.experience.label}`}
          title="Preview"
          description="This is the same renderer the client receives. The studio chrome is not part of the published output."
          action={
            <div className="flex flex-wrap gap-2">
              <ActionButton url={`/api/projects/${projectId}/experience`} body={{ action: "build" }} size="sm" pendingText="Rebuilding…">
                Rebuild
              </ActionButton>
              {detail.experience.approved ? (
                <Tag tone="ok">Preview approved</Tag>
              ) : (
                <ActionButton url={`/api/projects/${projectId}/experience`} body={{ action: "approve" }} size="sm" variant="primary">
                  Approve preview
                </ActionButton>
              )}
            </div>
          }
        />
        <div className="flex flex-wrap gap-1.5">
          <Tag tone="accent">theme: {doc.theme.name}</Tag>
          <Tag>{doc.story.chapters.length} chapters</Tag>
          <Tag>{doc.scenes.length} scenes</Tag>
          <Tag>built {formatDateTime(detail.experience.createdAt)}</Tag>
          <Tag>renderer: DOM cinematic (WebGL tier planned)</Tag>
          <Tag>client portal: /client/{detail.project.clientPortalToken}</Tag>
        </div>
      </Panel>

      <PreviewWorkspace doc={doc} />

      <Panel>
        <SectionTitle eyebrow="Approval gate 3" title="Experience preview approved" />
        <p className="text-[13px] text-[var(--studio-muted)]">
          Approving unlocks QA and publishing. Nothing is ever published automatically.
        </p>
      </Panel>
    </div>
  );
}
