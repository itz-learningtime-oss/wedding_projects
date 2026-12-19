"use client";

import { useEffect, useState } from "react";

export default function GuestUploadPage({ params }: { params: Promise<{ token: string }> }) {
  const [token, setToken] = useState<string>("");
  const [projectName, setProjectName] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    void params.then(async ({ token }) => {
      setToken(token);
      const res = await fetch(`/api/guest-upload/${token}`);
      const json = await res.json();
      if (json.ok) {
        setProjectName(json.data.project.name);
        setNotes(json.data.project.notes || "");
      } else {
        setStatus(json.error || "Guest uploads unavailable");
      }
    });
  }, [params]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!files.length) return;
    setStatus("Uploading…");
    const form = new FormData();
    form.append("name", name);
    form.append("email", email);
    for (const file of files) form.append("files", file);
    const res = await fetch(`/api/guest-upload/${token}`, { method: "POST", body: form });
    const json = await res.json();
    setStatus(json.ok ? `Thanks — ${json.data.uploaded} file(s) sent for moderation.` : json.error ?? "Upload failed");
    if (json.ok) setFiles([]);
  }

  return (
    <main className="mx-auto min-h-screen max-w-2xl px-5 py-10">
      <div className="panel p-6">
        <div className="eyebrow">Guest uploads</div>
        <h1 className="display mt-2 text-2xl">Share your memories</h1>
        <p className="mt-2 text-[13px] text-[var(--studio-muted)]">{projectName || "This event"}</p>
        {notes ? <p className="mt-2 text-[12px] text-[var(--studio-faint)]">{notes}</p> : null}
        <form onSubmit={submit} className="mt-6 space-y-3">
          <input className="input" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="input" placeholder="Your email (optional)" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="input" type="file" multiple accept="image/*,video/*" onChange={(e) => setFiles(Array.from(e.target.files ?? []))} />
          <button className="btn btn-primary w-full" disabled={!files.length}>Upload for review</button>
        </form>
        {status ? <p className="mt-3 text-[12px] text-[var(--studio-muted)]">{status}</p> : null}
      </div>
    </main>
  );
}
