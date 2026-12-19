"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { ExperienceDocument } from "@/lib/schemas";
import { resolveRenderableTemplate } from "@/rendering/scenes/registry";

type Scene = ExperienceDocument["scenes"][number];
type Asset = Scene["assets"][number];

/**
 * DOM cinematic renderer — the always-available rendering tier (spec §98).
 * The WebGL tier (Three.js) is PLANNED; PLANNED templates resolve to their
 * declared DOM fallback so the story always renders.
 */
export function ExperiencePlayer({
  doc,
  embedded = false,
  device = "desktop",
}: {
  doc: ExperienceDocument;
  embedded?: boolean;
  device?: "desktop" | "tablet" | "mobile";
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<Record<string, boolean>>({});
  const [activeChapter, setActiveChapter] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const mobile = device === "mobile";
  const maxAssets = mobile ? 6 : device === "tablet" ? 10 : 18;

  const themeVars = useMemo(() => {
    const t = doc.theme;
    return {
      "--xp-bg": t.palette.background,
      "--xp-surface": t.palette.surface,
      "--xp-ink": t.palette.ink,
      "--xp-muted": t.palette.muted,
      "--xp-accent": t.palette.accent,
      "--xp-display": t.typography.display,
      "--xp-body": t.typography.body,
      "--xp-tracking": t.typography.tracking ?? "0.2em",
      "--xp-display-weight": t.typography.displayWeight ?? "300",
      "--xp-grain": String(t.effects?.grain ?? 0.1),
      "--xp-vignette": String(t.effects?.vignette ?? 0.4),
    } as CSSProperties;
  }, [doc.theme]);

  const onScroll = useCallback(() => {
    const el = embedded ? containerRef.current : document.documentElement;
    if (!el) return;
    const scrolled = embedded ? (el as HTMLElement).scrollTop : window.scrollY;
    const height = (embedded ? (el as HTMLElement).scrollHeight : el.scrollHeight) - (embedded ? (el as HTMLElement).clientHeight : window.innerHeight);
    setProgress(height > 0 ? Math.min(1, scrolled / height) : 0);
  }, [embedded]);

  useEffect(() => {
    const target: HTMLElement | Window = embedded ? (containerRef.current as HTMLElement) : window;
    if (!target) return;
    target.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => target.removeEventListener("scroll", onScroll);
  }, [embedded, onScroll]);

  useEffect(() => {
    const root = embedded ? containerRef.current : null;
    const observer = new IntersectionObserver(
      (entries) => {
        setVisible((prev) => {
          const next = { ...prev };
          for (const entry of entries) {
            const id = entry.target.getAttribute("data-scene-id");
            if (!id) continue;
            if (entry.isIntersecting) {
              next[id] = true;
              const chapter = entry.target.getAttribute("data-chapter-id");
              if (chapter && entry.intersectionRatio > 0.4) setActiveChapter(chapter);
            }
          }
          return next;
        });
      },
      { root, threshold: [0.15, 0.45], rootMargin: "0px 0px -10% 0px" },
    );
    const nodes = (root ?? document).querySelectorAll("[data-scene-id]");
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [embedded, doc.scenes.length]);

  function jump(chapterId: string) {
    const scope = embedded ? containerRef.current : document;
    const el = scope?.querySelector(`[data-chapter-id="${chapterId}"]`) as HTMLElement | null;
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const body = (
    <>
      <div className="pointer-events-none sticky top-0 z-30 h-[2px] w-full bg-transparent">
        <div className="h-full" style={{ width: `${progress * 100}%`, background: "var(--xp-accent)" }} />
      </div>

      <nav
        aria-label="Chapters"
        className="sticky top-2 z-20 mx-auto flex w-fit max-w-[92%] flex-wrap justify-center gap-1 rounded-full px-2 py-1.5 backdrop-blur"
        style={{ background: doc.theme.palette.overlay ?? "rgba(0,0,0,0.5)" }}
      >
        {doc.story.chapters.map((c) => (
          <button
            key={c.id}
            onClick={() => jump(c.id)}
            className="rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.18em] transition-opacity"
            style={{
              color: activeChapter === c.id ? doc.theme.palette.accent : doc.theme.palette.muted,
              opacity: activeChapter === c.id ? 1 : 0.75,
            }}
          >
            {c.title}
          </button>
        ))}
      </nav>

      {doc.scenes.map((scene, i) => (
        <SceneBlock
          key={scene.id}
          scene={scene}
          index={i}
          visible={Boolean(visible[scene.id])}
          maxAssets={maxAssets}
          mobile={mobile}
          doc={doc}
        />
      ))}

      <footer className="px-6 py-16 text-center" style={{ color: doc.theme.palette.muted }}>
        <div className="xp-display text-[13px] uppercase">{doc.project.name}</div>
        <div className="mt-2 text-[11px]">
          {doc.project.location ?? ""} {doc.project.eventDate ? new Date(doc.project.eventDate).getFullYear() : ""}
        </div>
        <div className="mt-6 text-[10px] opacity-60">
          Rendered with the DOM cinematic tier · {doc.scenes.length} scenes · theme “{doc.theme.name}”
        </div>
      </footer>
    </>
  );

  if (embedded) {
    return (
      <div ref={containerRef} className="xp-root h-full overflow-y-auto scroll-thin" style={themeVars}>
        {body}
      </div>
    );
  }
  return (
    <div className="xp-root min-h-screen" style={themeVars}>
      {body}
    </div>
  );
}

function SceneBlock({
  scene,
  index,
  visible,
  maxAssets,
  mobile,
  doc,
}: {
  scene: Scene;
  index: number;
  visible: boolean;
  maxAssets: number;
  mobile: boolean;
  doc: ExperienceDocument;
}) {
  const template = resolveRenderableTemplate(scene.templateId);
  const assets = scene.assets.slice(0, maxAssets);
  const images = assets.filter((a) => a.kind === "IMAGE");
  const videos = assets.filter((a) => a.kind === "VIDEO");

  const commonProps = {
    "data-scene-id": scene.id,
    "data-chapter-id": scene.chapterId ?? undefined,
    "data-visible": visible,
  };

  const heading = (
    <div className="xp-reveal max-w-2xl" data-visible={visible}>
      {scene.chapterTitle ? (
        <div className="text-[10px] uppercase tracking-[0.32em]" style={{ color: doc.theme.palette.accent }}>
          {scene.chapterTitle}
        </div>
      ) : null}
      {scene.title ? <h2 className="xp-display mt-3 text-[clamp(22px,4vw,44px)] leading-tight">{scene.title}</h2> : null}
      {scene.caption ? (
        <p className="mt-3 text-[13px] leading-relaxed" style={{ color: doc.theme.palette.muted }}>
          {scene.caption}
        </p>
      ) : null}
    </div>
  );

  switch (template.templateId) {
    case "CinematicHero":
      return (
        <section {...commonProps} className="xp-scene xp-grain xp-vignette p-0">
          <div className="absolute inset-0">
            {images[0] ? <Figure asset={images[0]} className="h-full w-full" push visible={visible} /> : null}
            <div className="absolute inset-0" style={{ background: doc.theme.palette.overlay }} />
          </div>
          <div className="relative z-10 px-6 text-center">
            <div className="xp-reveal" data-visible={visible}>
              <div className="text-[10px] uppercase tracking-[0.4em]" style={{ color: doc.theme.palette.accent }}>
                {doc.project.subjectNames.join("  ·  ") || doc.project.type}
              </div>
              <h1 className="xp-display mt-5 text-[clamp(32px,7vw,84px)] leading-[1.05]">{doc.story.title}</h1>
              {doc.project.eventDate ? (
                <div className="mt-5 text-[11px] uppercase tracking-[0.3em]" style={{ color: doc.theme.palette.muted }}>
                  {new Date(doc.project.eventDate).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" })}
                  {doc.project.location ? ` · ${doc.project.location}` : ""}
                </div>
              ) : null}
            </div>
          </div>
        </section>
      );

    case "CinematicPortrait":
      return (
        <section {...commonProps} className="xp-scene xp-grain">
          <div className="grid w-full max-w-5xl gap-8 md:grid-cols-[1fr_1fr] md:items-center">
            {heading}
            {images[0] ? (
              <Figure asset={images[0]} className="xp-reveal aspect-[3/4] w-full" visible={visible} push />
            ) : null}
          </div>
        </section>
      );

    case "PhotoWall":
      return (
        <section {...commonProps} className="xp-scene xp-grain flex-col gap-8">
          {heading}
          <div className={`grid w-full max-w-6xl gap-2 ${mobile ? "grid-cols-2" : "grid-cols-3 lg:grid-cols-4"}`}>
            {images.map((a, i) => (
              <Figure
                key={a.id}
                asset={a}
                visible={visible}
                delay={i * 60}
                className={`xp-reveal ${i % 5 === 0 && !mobile ? "row-span-2 aspect-[3/4]" : "aspect-square"}`}
              />
            ))}
          </div>
        </section>
      );

    case "PhotoStack":
      return (
        <section {...commonProps} className="xp-scene xp-grain flex-col gap-10">
          {heading}
          <div className="relative h-[52vh] w-full max-w-3xl">
            {images.slice(0, 6).map((a, i) => (
              <Figure
                key={a.id}
                asset={a}
                visible={visible}
                delay={i * 110}
                className="xp-reveal absolute left-1/2 top-1/2 aspect-[4/3] w-[62%] shadow-2xl"
                style={{
                  transform: `translate(-50%,-50%) rotate(${(i - 2.5) * 4}deg) translateX(${(i - 2.5) * (mobile ? 12 : 34)}px)`,
                  zIndex: i,
                }}
              />
            ))}
          </div>
        </section>
      );

    case "Gallery":
      return (
        <section {...commonProps} className="xp-scene xp-grain flex-col gap-8">
          {heading}
          <div className="flex w-full max-w-6xl snap-x gap-3 overflow-x-auto pb-3 scroll-thin">
            {images.map((a, i) => (
              <Figure
                key={a.id}
                asset={a}
                visible={visible}
                delay={i * 70}
                className="xp-reveal aspect-[3/4] w-[62vw] shrink-0 snap-center sm:w-[280px]"
              />
            ))}
          </div>
        </section>
      );

    case "Timeline":
      return (
        <section {...commonProps} className="xp-scene xp-grain flex-col gap-8">
          {heading}
          <ol className="w-full max-w-3xl space-y-5 border-l pl-6" style={{ borderColor: doc.theme.palette.accentSoft }}>
            {assets.map((a, i) => (
              <li key={a.id} className="xp-reveal grid grid-cols-[80px_1fr] items-center gap-4" data-visible={visible} style={{ transitionDelay: `${i * 80}ms` }}>
                <Figure asset={a} visible={visible} className="aspect-square" />
                <p className="text-[12px]" style={{ color: doc.theme.palette.muted }}>
                  {a.alt}
                </p>
              </li>
            ))}
          </ol>
        </section>
      );

    case "PhotoToVideo":
      return (
        <section {...commonProps} className="xp-scene xp-grain xp-vignette flex-col gap-8">
          {heading}
          <div className="grid w-full max-w-6xl gap-3 md:grid-cols-[0.9fr_1.4fr] md:items-center">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
              {images.slice(0, 2).map((a, i) => (
                <Figure key={a.id} asset={a} visible={visible} delay={i * 120} className="xp-reveal aspect-[4/3]" push />
              ))}
            </div>
            {videos[0] ? (
              <VideoFigure asset={videos[0]} visible={visible} mobile={mobile} />
            ) : images[2] ? (
              <Figure asset={images[2]} visible={visible} className="xp-reveal aspect-video" push />
            ) : null}
          </div>
          <p className="text-[10px] uppercase tracking-[0.28em]" style={{ color: doc.theme.palette.muted }}>
            Signature transition · photograph → motion → photograph
          </p>
        </section>
      );

    case "FinalMemory":
      return (
        <section {...commonProps} className="xp-scene xp-grain xp-vignette p-0">
          <div className="absolute inset-0">
            {images[0] ? <Figure asset={images[0]} className="h-full w-full" visible={visible} /> : null}
            <div className="absolute inset-0" style={{ background: doc.theme.palette.overlay }} />
          </div>
          <div className="xp-reveal relative z-10 px-6 text-center" data-visible={visible}>
            <h2 className="xp-display text-[clamp(26px,5vw,56px)]">{scene.title || "Forever"}</h2>
            <p className="mt-4 text-[12px] uppercase tracking-[0.3em]" style={{ color: doc.theme.palette.muted }}>
              {doc.project.subjectNames.join(" & ") || doc.project.name}
            </p>
          </div>
        </section>
      );

    default:
      return (
        <section {...commonProps} className="xp-scene xp-grain flex-col gap-6">
          {heading}
          <div className="grid w-full max-w-5xl grid-cols-2 gap-2 md:grid-cols-3">
            {assets.map((a, i) => (
              <Figure key={a.id} asset={a} visible={visible} delay={i * 60} className="xp-reveal aspect-square" />
            ))}
          </div>
          <p className="text-[10px]" style={{ color: doc.theme.palette.muted }}>
            Scene {index + 1} · template {scene.templateId}
          </p>
        </section>
      );
  }
}

function Figure({
  asset,
  className = "",
  style,
  visible,
  delay = 0,
  push = false,
}: {
  asset: Asset;
  className?: string;
  style?: CSSProperties;
  visible?: boolean;
  delay?: number;
  push?: boolean;
}) {
  return (
    <figure
      className={`xp-fig ${push ? "xp-push" : ""} ${className}`}
      data-visible={visible ? "true" : "false"}
      style={{ ...style, transitionDelay: `${delay}ms` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset.src} alt={asset.alt} loading="lazy" decoding="async" />
    </figure>
  );
}

function VideoFigure({ asset, visible, mobile }: { asset: Asset; visible: boolean; mobile: boolean }) {
  const ref = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || mobile) return;
    if (visible) void el.play().catch(() => undefined);
    else el.pause();
  }, [visible, mobile]);

  return (
    <figure className="xp-fig xp-reveal aspect-video w-full" data-visible={visible ? "true" : "false"}>
      <video
        ref={ref}
        src={asset.src}
        poster={asset.poster}
        muted
        loop
        playsInline
        controls={mobile}
        preload={mobile ? "none" : "metadata"}
      />
    </figure>
  );
}
