"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { EmptyState, Panel, SectionTitle, Tag } from "@/components/ui";
import { formatDate } from "@/lib/format";

interface ClientRow {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  notes: string | null;
  createdAt: string;
  projectCount: number;
}

export function ClientManager() {
  const [rows, setRows] = useState<ClientRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", phone: "", notes: "" });
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/clients");
    const json = await res.json();
    setRows(json.ok ? json.data : []);
    setLoading(false);
  }

  useEffect(() => {
    void load();
  }, []);

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);
    const res = await fetch("/api/clients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const json = await res.json();
    setSaving(false);
    if (!json.ok) {
      setError(json.issues?.join(", ") ?? json.error ?? "Could not save client");
      return;
    }
    setForm({ name: "", email: "", phone: "", notes: "" });
    void load();
  }

  async function remove(id: string) {
    if (!confirm("Delete this client and every project that belongs to them?")) return;
    await fetch(`/api/clients?id=${id}`, { method: "DELETE" });
    void load();
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
      <Panel>
        <SectionTitle eyebrow="New" title="Add client" description="Clients own projects. Media never crosses between them." />
        <form onSubmit={create} className="space-y-3">
          <div>
            <label className="label" htmlFor="client-name">Name</label>
            <input
              id="client-name"
              className="input"
              value={form.name}
              required
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Anita & Rohan Kapoor"
            />
          </div>
          <div>
            <label className="label" htmlFor="client-email">Email</label>
            <input
              id="client-email"
              type="email"
              className="input"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div>
            <label className="label" htmlFor="client-phone">Phone</label>
            <input
              id="client-phone"
              className="input"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
          <div>
            <label className="label" htmlFor="client-notes">Notes</label>
            <textarea
              id="client-notes"
              className="textarea"
              rows={3}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </div>
          {error ? <p className="text-[12px] text-[var(--studio-fail)]">{error}</p> : null}
          <button className="btn btn-primary w-full" disabled={saving}>
            {saving ? "Saving…" : "Create client"}
          </button>
        </form>
      </Panel>

      <div>
        {loading ? (
          <Panel>
            <p className="text-[13px] text-[var(--studio-muted)]">Loading clients…</p>
          </Panel>
        ) : rows.length === 0 ? (
          <EmptyState
            title="No clients yet"
            message="Every cinematic story starts with a client. Add one on the left to begin."
          />
        ) : (
          <Panel padded={false}>
            <div className="divide-y divide-[var(--studio-line)]">
              {rows.map((c) => (
                <div key={c.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="display text-[15px]">{c.name}</span>
                      <Tag>{c.projectCount} project{Number(c.projectCount) === 1 ? "" : "s"}</Tag>
                    </div>
                    <div className="mt-0.5 text-[12px] text-[var(--studio-muted)]">
                      {[c.email, c.phone].filter(Boolean).join(" · ") || "No contact details"} · added {formatDate(c.createdAt)}
                    </div>
                    {c.notes ? <p className="mt-1 text-[12px] text-[var(--studio-faint)]">{c.notes}</p> : null}
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/studio/projects/new?client=${c.id}`} className="btn btn-sm">
                      New project
                    </Link>
                    <button className="btn btn-sm btn-danger" onClick={() => remove(c.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        )}
      </div>
    </div>
  );
}
