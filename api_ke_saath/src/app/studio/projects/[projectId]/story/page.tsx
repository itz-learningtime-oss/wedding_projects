import { notFound } from "next/navigation";
import { ActionButton } from "@/components/studio/ActionButton";
import { EmptyState, LinkButton, Panel, SectionTitle, Tag } from "@/components/ui";
import { formatDateTime } from "@/lib/format";
import { mediaUrl } from "@/lib/urls";
import { getProjectDetail } from "@/services/projects/service";
import { listStoryVersions } from "@/services/story/service";
import { getSceneTemplate } from "@/rendering/scenes/registry";
import { ProviderSelector } from "@/features/ai/ProviderSelector";

export const dynamic = "force-dynamic";

export default async function StoryPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const detail = await getProjectDetail(projectId);
  if (!detail) notFound();
  const versions = await listStoryVersions(projectId);
  const story = detail.story;
  const approved = story?.status === "APPROVED";

  if (!story) {
    return (
      <div className="space-y-5">
        <EmptyState
          title="No story yet"
          message={
            detail.stats.total
              ? "The story director will build chapters from your chronological clusters and measured asset importance. You can rename, reorder, merge and regenerate everything afterwards."
              : "Import media first — the story is always derived from real assets, never invented."
          }
          action={
            detail.stats.total ? (
              <ActionButton
                url={`/api/projects/${projectId}/story`}
                body={{ action: "generate" }}
                variant="primary"
                pendingText="Generating…"
              >
                Generate story
              </ActionButton>
            ) : (
              <LinkButton href={`/studio/projects/${projectId}/media`} variant="primary">
                Import media
              </LinkButton>
            )
          }
        />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <Panel>
        <SectionTitle
          eyebrow={`Story v${story.version} · ${story.status}`}
          title={story.title}
          description={story.concept ?? ""}
          action={
            <div className="flex flex-wrap gap-2">
              <ActionButton url={`/api/projects/${projectId}/story`} body={{ action: "generate" }} size="sm" pendingText="Generating…">
                Regenerate (new version)
              </ActionButton>
              {!approved ? (
                <ActionButton
                  url={`/api/projects/${projectId}/story`}
                  body={{ action: "approve", storyId: story.id }}
                  variant="primary"
                  size="sm"
                >
                  Approve story
                </ActionButton>
              ) : (
                <LinkButton href={`/studio/projects/${projectId}/scenes`} variant="primary" size="sm">
                  Continue to scenes
                </LinkButton>
              )}
            </div>
          }
        />
        <div className="flex flex-wrap gap-1.5">
          <Tag tone="accent">{story.generator}</Tag>
          <Tag>{detail.chapters.length} chapters</Tag>
          <Tag>~{story.estimatedDuration}s</Tag>
          <Tag>music: {story.musicMood}</Tag>
          {approved ? <Tag tone="ok">Approved</Tag> : <Tag tone="warn">Awaiting approval</Tag>}
        </div>
        {story.rationale ? (
          <p className="mt-3 border-t border-[var(--studio-line)] pt-3 text-[12px] text-[var(--studio-muted)]">
            <span className="text-[var(--studio-faint)]">Why this structure: </span>
            {story.rationale}
          </p>
        ) : null}
        <div className="mt-3 border-t border-[var(--studio-line)] pt-3">
          <ProviderSelector context="story" />
        </div>
      </Panel>

      <div className="space-y-4">
        {detail.chapters.map((chapter, i) => {
          const chapterScenes = detail.scenes.filter((s) => s.chapterId === chapter.id);
          return (
            <Panel key={chapter.id}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="eyebrow">Chapter {i + 1} · {chapter.emotion ?? "—"}</div>
                  <h3 className="display mt-1 text-[18px]">{chapter.title}</h3>
                  <p className="mt-1 max-w-2xl text-[13px] text-[var(--studio-muted)]">{chapter.purpose}</p>
                  {chapter.description ? (
                    <p className="mt-1 max-w-2xl text-[12px] text-[var(--studio-faint)]">{chapter.description}</p>
                  ) : null}
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <Tag>{chapter.assetIds.length} assets</Tag>
                  <Tag>{chapter.duration}s</Tag>
                  {chapterScenes.length ? <Tag tone="accent">{chapterScenes.length} scenes</Tag> : null}
                </div>
              </div>

              {chapter.assetIds.length ? (
                <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1 scroll-thin">
                  {chapter.assetIds.slice(0, 18).map((id) => (
                    <span key={id} className="tile h-16 w-16 shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={mediaUrl(id, "thumb")} alt="" className="h-full w-full object-cover" loading="lazy" />
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-[12px] text-[var(--studio-warn)]">No assets assigned to this chapter.</p>
              )}

              {chapterScenes.length ? (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {chapterScenes.map((s) => {
                    const tpl = getSceneTemplate(s.templateId);
                    return (
                      <Tag key={s.id} tone={tpl?.state === "PLANNED" ? "warn" : "default"}>
                        {s.templateId}
                        {tpl?.state === "PLANNED" ? " (fallback)" : ""}
                      </Tag>
                    );
                  })}
                </div>
              ) : null}

              {chapter.rationale ? (
                <p className="mt-3 text-[11px] text-[var(--studio-faint)]">{chapter.rationale}</p>
              ) : null}

              <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--studio-line)] pt-3">
                <ActionButton url={`/api/chapters/${chapter.id}`} body={{ action: "regenerate" }} size="sm">
                  Regenerate this chapter only
                </ActionButton>
                <ActionButton url={`/api/chapters/${chapter.id}`} body={{ action: "move", direction: "up" }} size="sm" variant="ghost">
                  Move up
                </ActionButton>
                <ActionButton url={`/api/chapters/${chapter.id}`} body={{ action: "move", direction: "down" }} size="sm" variant="ghost">
                  Move down
                </ActionButton>
                <ActionButton
                  url={`/api/chapters/${chapter.id}`}
                  method="DELETE"
                  size="sm"
                  variant="danger"
                  confirmText="Delete this chapter? Scenes belonging to it are removed too."
                >
                  Delete
                </ActionButton>
              </div>
            </Panel>
          );
        })}
      </div>

      <Panel>
        <SectionTitle eyebrow="Versioning" title="Story versions" description="Previous versions are never destroyed. Restoring duplicates a version forward." />
        <ul className="space-y-2">
          {versions.map((v) => (
            <li key={v.id} className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
              <span>
                v{v.version} · {v.title}{" "}
                <span className="text-[var(--studio-faint)]">
                  {v.generator} · {formatDateTime(v.createdAt)}
                </span>
              </span>
              <span className="flex items-center gap-2">
                <Tag tone={v.status === "APPROVED" ? "ok" : v.status === "SUPERSEDED" ? "default" : "warn"}>{v.status}</Tag>
                {v.id !== story.id ? (
                  <ActionButton url={`/api/projects/${projectId}/story`} body={{ action: "duplicate", storyId: v.id }} size="sm">
                    Restore
                  </ActionButton>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
