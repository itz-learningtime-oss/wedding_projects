"use client";

import { useEffect, useMemo, useState } from "react";
import type { ExperienceDocument } from "@/lib/schemas";
import { ExperiencePlayer } from "@/rendering/player/ExperiencePlayer";

interface SceneRef { id: string; title: string; }

export function ClientPortal({ token }: { token: string }) {
  const [loaded, setLoaded] = useState(false);
  const [project, setProject] = useState<{ name: string; publicNotes?: string | null; previewPasswordEnabled?: boolean } | null>(null);
  const [experience, setExperience] = useState<ExperienceDocument | null>(null);
  const [scenes, setScenes] = useState<SceneRef[]>([]);
  const [password, setPassword] = useState("");
  const [form, setForm] = useState({ authorName: "", authorEmail: "", sceneId: "", rating: "", message: "" });
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    void (async () => {
      const res = await fetch(`/api/client/${token}/feedback`);
      const json = await res.json();
      if (json.ok) {
        setProject(json.data.project);
        setScenes(json.data.scenes);
        setExperience(json.data.experience?.document ?? null);
      }
      setLoaded(true);
    })();
  }, [token]);

  const ready = useMemo(() => form.message.trim().length > 0, [form.message]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("Sending…");
    const res = await fetch(`/api/client/${token}/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        authorName: form.authorName,
        authorEmail: form.authorEmail,
        sceneId: form.sceneId || null,
        rating: form.rating ? Number(form.rating) : null,
        message: form.message,
        password,
      }),
    });
    const json = await res.json();
    setStatus(json.ok ? "Feedback sent." : json.error ?? "Could not send feedback");
    if (json.ok) setForm({ authorName: "", authorEmail: "", sceneId: "", rating: "", message: "" });
  }

  if (!loaded) return <main className="p-8 text-[13px] text-[var(--studio-muted)]">Loading preview…</main>;
  if (!project || !experience) return <main className="p-8">Preview unavailable.</main>;

  return (
    <main className="min-h-screen bg-[var(--studio-bg)] text-[var(--studio-ink)]">
      <div className="border-b border-[var(--studio-line)] px-5 py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div>
            <div className="eyebrow">Client preview</div>
            <h1 className="display mt-1 text-xl">{project.name}</h1>
            {project.publicNotes ? <p className="mt-1 text-[12px] text-[var(--studio-muted)]">{project.publicNotes}</p> : null}
          </div>
          {project.previewPasswordEnabled ? <input className="input max-w-[220px]" type="password" placeholder="Preview password" value={password} onChange={(e) => setPassword(e.target.value)} /> : null}
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-5 xl:grid-cols-[1fr_360px]">
        <div className="overflow-hidden rounded-lg border border-[var(--studio-line)]">
          <ExperiencePlayer doc={experience} embedded device="desktop" />
        </div>
        <aside className="space-y-4">
          <div className="panel p-4">
            <div className="eyebrow mb-2">Feedback</div>
            <form onSubmit={submit} className="space-y-3">
              <input className="input" placeholder="Your name" value={form.authorName} onChange={(e) => setForm({ ...form, authorName: e.target.value })} />
              <input className="input" placeholder="Your email" value={form.authorEmail} onChange={(e) => setForm({ ...form, authorEmail: e.target.value })} />
              <select className="select" value={form.sceneId} onChange={(e) => setForm({ ...form, sceneId: e.target.value })}>
                <option value="">General feedback</option>
                {scenes.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
              </select>
              <select className="select" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })}>
                <option value="">Rating (optional)</option>
                {[5,4,3,2,1].map((n) => <option key={n} value={n}>{n}/5</option>)}
              </select>
              <textarea className="textarea" rows={5} placeholder="What would you like changed, kept or improved?" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              <button className="btn btn-primary w-full" disabled={!ready}>Send feedback</button>
              {status ? <p className="text-[12px] text-[var(--studio-muted)]">{status}</p> : null}
            </form>
          </div>
        </aside>
      </div>
    </main>
  );
}
