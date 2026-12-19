"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export interface CampRow { id: number; name: string; templateType: string; audience: string; channel: string; subject: string; body: string; status: string; sentCount: number; createdAt: string; }

const AUDIENCE_LABEL: Record<string, string> = {
  all: "All guests",
  pending: "Pending reply",
  confirmed: "Confirmed",
  declined: "Declined",
  "no-email": "No email on file",
  "with-phone": "Has a phone (SMS)",
};

const TEMPLATES = [
  {
    key: "save-the-date", label: "Save the Date",
    subject: "You're invited — {{partner_a}} & {{partner_b}} 💌",
    body: "Dear {{first_name}},\n\nWe're getting married in Napa Valley on September 12, 2026, and we'd love for you to be there. Save the date — formal invitation and RSVP link to follow.\n\nWith love,\n{{partner_a}} & {{partner_b}}",
  },
  {
    key: "rsvp", label: "Invitation + RSVP reminder",
    subject: "RSVP for the wedding of {{partner_a}} & {{partner_b}}",
    body: "Dear {{first_name}},\n\nPlease RSVP for {{partner_a}} & {{partner_b}}'s wedding at everafter.co/rsvp by August 1st. We hope you can join us!\n\n— The Couple",
  },
  {
    key: "thankyou", label: "Thank You",
    subject: "A huge thank you 💌",
    body: "Dear {{first_name}},\n\nThank you for celebrating with us! Our wedding photos are now live at everafter.co/gallery.\n\nWith all our love,\n{{partner_a}} & {{partner_b}}",
  },
  {
    key: "custom", label: "Custom",
    subject: "Updates from {{partner_a}} & {{partner_b}}",
    body: "Dear {{first_name}},\n\n{{event}}\n\nWarmly,\n{{partner_a}} & {{partner_b}}",
  },
];

export default function CampaignsClient({ seed, counts }: { seed: CampRow[]; counts: Record<string, number> }) {
  const router = useRouter();
  const [rows, setRows] = useState(seed);
  const [show, setShow] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", templateKey: "rsvp", audience: "all", channel: "all" });
  const activeTemplate = TEMPLATES.find((t) => t.key === form.templateKey)!;

  async function create() {
    const res = await fetch("/api/admin/campaigns", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: form.name, templateType: form.templateKey, audience: form.audience, channel: form.channel, subject: activeTemplate.subject, body: activeTemplate.body }),
    });
    const data = await res.json();
    if (data.campaign) {
      setRows((p) => [...p, data.campaign]);
      setShow(false);
    }
  }

  async function send(c: CampRow) {
    setBusyId(c.id);
    const res = await fetch("/api/admin/campaigns/dispatch", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: c.id }),
    });
    const data = await res.json();
    setBusyId(null);
    if (res.ok) setRows((p) => p.map((x) => (x.id === c.id ? { ...x, status: "sent", sentCount: data.sent } : x)));
    router.refresh();
  }

  async function remove(c: CampRow) {
    await fetch(`/api/admin/campaigns?id=${c.id}`, { method: "DELETE" });
    setRows((p) => p.filter((x) => x.id !== c.id));
    router.refresh();
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm text-[#7b6a5f]">
          {counts["all"] ?? 0} recipients across the guest list · <span className="text-[#b98a5e]">{counts["pending"] ?? 0}</span> still need a reply
        </p>
        <button className="btn btn-primary text-sm" onClick={() => setShow(true)}>+ New campaign</button>
      </div>

      <div className="space-y-4">
        {rows.map((c) => (
          <div key={c.id} className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-xl text-[#2b2320]">{c.name}</h3>
                  <span className={`chip capitalize ${c.status === "sent" ? "bg-[#e4efe6] text-[#2f8f5b]" : c.status === "scheduled" ? "bg-[#fbf2df] text-[#c98a1b]" : "bg-[#eee6de] text-[#7b6a5f]"}`}>{c.status}</span>
                </div>
                <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#9c8a7b]">
                  <span className="chip bg-white border border-[#e2d7cb]">{AUDIENCE_LABEL[c.audience] ?? c.audience}</span>
                  <span className="chip bg-white border border-[#e2d7cb] uppercase">{c.channel}</span>
                  <span>→ {c.sentCount} delivered</span>
                </div>
                <p className="mt-2 text-sm text-[#2b2320]"><span className="text-[#9c8a7b]">Subject:</span> {c.subject}</p>
                <p className="mt-1 whitespace-pre-line text-sm text-[#5a4b42] line-clamp-3">{c.body}</p>
              </div>
              <div className="flex shrink-0 flex-col gap-2">
                {c.status !== "sent" && (
                  <button className="btn btn-primary text-sm px-4" onClick={() => send(c)} disabled={busyId === c.id}>
                    {busyId === c.id ? "Sending…" : "Send now"}
                  </button>
                )}
                <button className="text-xs text-[#c0ada0] hover:text-[#b0483a]" onClick={() => remove(c)}>Delete campaign</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setShow(false)}>
          <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-2xl text-[#2b2320]">New campaign</h3>
            <label className="label mt-4">Campaign name</label>
            <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Final RSVP reminder" />

            <label className="label mt-3">Template</label>
            <div className="flex flex-wrap gap-2">
              {TEMPLATES.map((t) => (
                <button key={t.key} onClick={() => setForm({ ...form, templateKey: t.key })} className={`chip border ${form.templateKey === t.key ? "border-[#b98a5e] text-[#b98a5e]" : "border-[#e2d7cb] text-[#7b6a5f]"}`}>{t.label}</button>
              ))}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <label className="label">Audience</label>
                <select className="input" value={form.audience} onChange={(e) => setForm({ ...form, audience: e.target.value })}>
                  {Object.entries(AUDIENCE_LABEL).map(([k, l]) => (
                    <option key={k} value={k}>{l} {counts[k] !== undefined ? `(${counts[k]})` : ""}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Channel</label>
                <select className="input" value={form.channel} onChange={(e) => setForm({ ...form, channel: e.target.value })}>
                  <option value="all">Email + SMS</option>
                  <option value="email">Email only</option>
                  <option value="sms">SMS only</option>
                </select>
              </div>
            </div>

            <div className="mt-3 rounded-xl bg-[#fbf6f0] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9c8a7b]">Preview</p>
              <p className="mt-2 text-sm font-semibold text-[#2b2320]">{activeTemplate.subject.replace(/\{\{(\w+)\}\}/g, "Ava")}</p>
              <p className="mt-1 whitespace-pre-line text-sm text-[#5a4b42]">{activeTemplate.body.replace(/\{\{(\w+)\}\}/g, "Ava")}</p>
            </div>
            <p className="mt-2 text-xs text-[#9c8a7b]">Use <code>{"{{first_name}}"}, {"{{partner_a}}"}, {"{{event}}"}</code> to personalise each message.</p>

            <div className="mt-5 flex gap-3">
              <button className="btn btn-ghost flex-1" onClick={() => setShow(false)}>Cancel</button>
              <button className="btn flex-1" style={{ background: "#b98a5e", color: "#fff" }} onClick={create} disabled={!form.name.trim()}>Create draft</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
