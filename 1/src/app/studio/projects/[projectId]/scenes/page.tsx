import { notFound } from "next/navigation";
import { ActionButton } from "@/components/studio/ActionButton";
import { EmptyState, LinkButton, Panel, SectionTitle, StateTag, Tag } from "@/components/ui";
import { mediaUrl } from "@/lib/urls";
import { getProjectDetail } from "@/services/projects/service";
import { SCENE_TEMPLATES, getSceneTemplate, resolveRenderableTemplate } from "@/rendering/scenes/registry";

export const dynamic = "force-dynamic";

export default async function ScenesPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const detail = await getProjectDetail(projectId);
  if (!detail) notFound();

  const chapterTitle = new Map(detail.chapters.map((c) => [c.id, c.title]));

  return (
    <div className="space-y-5">
      <Panel>
        <SectionTitle
          eyebrow="Scene Engine"
          title="Scene plan"
          description="Scenes are template + parameters + assets. Templates come from the registry — AI selects and configures, it never writes new rendering code."
          action={
            <div className="flex flex-wrap gap-2">
              <ActionButton url={`/api/projects/${projectId}/experience`} body={{ action: "scenes" }} size="sm" pendingText="Planning…">
                Regenerate scene plan
              </ActionButton>
              <ActionButton url={`/api/projects/${projectId}/experience`} body={{ action: "build" }} variant="primary" size="sm" pendingText="Building…">
                Build experience
              </ActionButton>
            </div>
          }
        />
        <div className="flex flex-wrap gap-1.5">
          <Tag>{detail.scenes.length} scenes</Tag>
          <Tag>{detail.chapters.length} chapters</Tag>
          <Tag tone={detail.story?.status === "APPROVED" ? "ok" : "warn"}>
            story {detail.story?.status ?? "missing"}
          </Tag>
        </div>
      </Panel>

      {!detail.scenes.length ? (
        <EmptyState
          title="No scenes yet"
          message="Approve a story, then generate the scene plan. Each chapter is mapped onto the most appropriate templates for its media."
          action={
            <LinkButton href={`/studio/projects/${projectId}/story`} variant="primary">
              Go to story
            </LinkButton>
          }
        />
      ) : (
        <div className="space-y-3">
          {detail.scenes.map((scene, i) => {
            const tpl = getSceneTemplate(scene.templateId);
            const renderable = resolveRenderableTemplate(scene.templateId);
            const camera = (scene.configuration as { camera?: { movement?: string; intensity?: number } }).camera;
            const transition = scene.transition as { type?: string; duration?: number };
            return (
              <Panel key={scene.id}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="eyebrow">
                      Scene {i + 1} · {scene.chapterId ? chapterTitle.get(scene.chapterId) : "unassigned"}
                    </div>
                    <h3 className="display mt-1 text-[16px]">{tpl?.name ?? scene.templateId}</h3>
                    <p className="mt-1 max-w-2xl text-[12px] text-[var(--studio-muted)]">{tpl?.description}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <StateTag state={tpl?.state ?? "NOT_IMPLEMENTED"} />
                    <Tag>{scene.duration}s</Tag>
                    <Tag>{scene.assetIds.length + scene.videoIds.length} media</Tag>
                    <Tag>{tpl?.renderer ?? "DOM"}</Tag>
                  </div>
                </div>

                {tpl?.state === "PLANNED" ? (
                  <p className="mt-2 text-[12px] text-[var(--studio-warn)]">
                    This template belongs to the WebGL tier (not implemented). The player renders its DOM fallback:{" "}
                    <strong>{renderable.name}</strong>.
                  </p>
                ) : null}

                <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1 scroll-thin">
                  {[...scene.assetIds, ...scene.videoIds].slice(0, 16).map((id) => (
                    <span key={id} className="tile h-14 w-14 shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={mediaUrl(id, "thumb")} alt="" className="h-full w-full object-cover" loading="lazy" />
                    </span>
                  ))}
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-[var(--studio-faint)]">
                  <Tag>camera: {camera?.movement ?? "—"}</Tag>
                  <Tag>intensity: {Math.round((camera?.intensity ?? 0) * 100)}%</Tag>
                  <Tag>transition: {transition?.type ?? "dissolve"} {transition?.duration ?? 1.2}s</Tag>
                  <Tag>profile: {tpl?.performanceProfile ?? "LOW"}</Tag>
                </div>

                {scene.rationale ? <p className="mt-2 text-[11px] text-[var(--studio-faint)]">{scene.rationale}</p> : null}

                <div className="mt-3 border-t border-[var(--studio-line)] pt-3">
                  <ActionButton url={`/api/scenes/${scene.id}`} method="DELETE" size="sm" variant="danger" confirmText="Delete this scene?">
                    Delete scene
                  </ActionButton>
                </div>
              </Panel>
            );
          })}
        </div>
      )}

      <Panel>
        <SectionTitle
          eyebrow="Registry"
          title="Scene template library"
          description="Adding a template here makes it available to the story director, the scene editor and the player — no other code changes required."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SCENE_TEMPLATES.map((t) => (
            <div key={t.templateId} className="panel-flat p-3">
              <div className="flex items-start justify-between gap-2">
                <span className="text-[13px]">{t.name}</span>
                <StateTag state={t.state} />
              </div>
              <p className="mt-1 text-[11px] text-[var(--studio-muted)]">{t.description}</p>
              <div className="mt-2 flex flex-wrap gap-1">
                <Tag>{t.renderer}</Tag>
                <Tag>{t.minAssets}–{t.maxAssets} assets</Tag>
                <Tag>{t.performanceProfile}</Tag>
              </div>
              <p className="mt-2 text-[10px] text-[var(--studio-faint)]">Mobile: {t.mobileBehavior}</p>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
