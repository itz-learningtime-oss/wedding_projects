import { notFound } from "next/navigation";
import { ActionButton } from "@/components/studio/ActionButton";
import { Panel, SectionTitle, Tag } from "@/components/ui";
import { getProjectDetail } from "@/services/projects/service";
import { BUILT_IN_THEMES } from "@/rendering/themes/registry";
import { recommendTheme } from "@/services/ai/directors";

export const dynamic = "force-dynamic";

export default async function ThemesPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const detail = await getProjectDetail(projectId);
  if (!detail) notFound();

  const recommendation = recommendTheme(detail.direction, detail.project.type);

  return (
    <div className="space-y-5">
      <Panel>
        <SectionTitle
          eyebrow="Design Engine"
          title="Visual theme"
          description="Themes are pure data — palette, typography, lighting, effects, transitions and layout tokens. Scene components read tokens and never hard-code style."
        />
        <div className="flex flex-wrap items-center gap-2">
          <Tag tone="accent">current: {detail.project.themeId}</Tag>
          <Tag>Design Director suggests: {recommendation.themeId}</Tag>
          <span className="text-[12px] text-[var(--studio-muted)]">{recommendation.reason}</span>
        </div>
      </Panel>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {BUILT_IN_THEMES.map((theme) => {
          const active = theme.id === detail.project.themeId;
          return (
            <div key={theme.id} className="panel overflow-hidden p-0" style={active ? { borderColor: "var(--studio-accent)" } : undefined}>
              <div
                className="flex h-32 flex-col justify-end p-4"
                style={{ background: theme.palette.background, color: theme.palette.ink }}
              >
                <div style={{ fontFamily: theme.typography.display, letterSpacing: theme.typography.tracking }} className="text-[18px]">
                  {theme.name}
                </div>
                <div className="mt-2 flex gap-1.5">
                  {["accent", "accentSoft", "ink", "muted", "surface"].map((k) => (
                    <span
                      key={k}
                      className="h-4 w-4 rounded-full border border-black/20"
                      style={{ background: theme.palette[k] }}
                      title={`${k}: ${theme.palette[k]}`}
                    />
                  ))}
                </div>
              </div>
              <div className="p-4">
                <p className="text-[12px] text-[var(--studio-muted)]">{theme.description}</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  <Tag>grain {String(theme.effects.grain ?? 0)}</Tag>
                  <Tag>particles {String(theme.effects.particles ?? "none")}</Tag>
                  <Tag>{String(theme.transitions.default ?? "dissolve")}</Tag>
                </div>
                <div className="mt-3">
                  {active ? (
                    <Tag tone="ok">Applied</Tag>
                  ) : (
                    <ActionButton
                      url={`/api/projects/${projectId}`}
                      method="PATCH"
                      body={{ themeId: theme.id }}
                      size="sm"
                      variant="primary"
                    >
                      Apply theme
                    </ActionButton>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Panel>
        <SectionTitle
          eyebrow="After changing a theme"
          title="Rebuild to see it"
          description="The experience document embeds the resolved theme so the published site never depends on studio state."
          action={
            <ActionButton url={`/api/projects/${projectId}/experience`} body={{ action: "build" }} size="sm" variant="primary">
              Rebuild experience
            </ActionButton>
          }
        />
      </Panel>
    </div>
  );
}
