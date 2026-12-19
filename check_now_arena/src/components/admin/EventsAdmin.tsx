"use client";

import { useState } from "react";
import { formatDate, formatTime } from "@/lib/format";

export interface EventRow { id: number; title: string; kind: string; date: string; location: string; description: string; dressCode: string; rsvpRequired: boolean; orderIndex: number; }

export default function EventsAdmin({ seed }: { seed: EventRow[] }) {
  const [rows, setRows] = useState(seed);
  const [show, setShow] = useState(false);
  const [f, setF] = useState({ title: "", kind: "ceremony", date: "2026-09-12T16:00", location: "", description: "", dressCode: "", rsvpRequired: true });

  async function create() {
    const res = await fetch("/api/admin/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...f, date: new Date(f.date).toISOString() }),
    });
    const data = await res.json();
    if (data.event) {
      setRows((p) => [...p, data.event]);
      setShow(false);
      setF({ title: "", kind: "ceremony", date: "2026-09-12T16:00", location: "", description: "", dressCode: "", rsvpRequired: true });
    }
  }

  async function toggleRsvp(e: EventRow) {
    await fetch("/api/admin/events", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: e.id, rsvpRequired: !e.rsvpRequired }) });
    setRows((p) => p.map((x) => (x.id === e.id ? { ...x, rsvpRequired: !e.rsvpRequired } : x)));
  }

  async function remove(e: EventRow) {
    await fetch(`/api/admin/events?id=${e.id}`, { method: "DELETE" });
    setRows((p) => p.filter((x) => x.id !== e.id));
  }

  return (
    <div>
      <div className="mb-5 flex justify-end">
        <button className="btn btn-primary text-sm" onClick={() => setShow(true)}>+ Add event</button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {rows.map((e) => (
          <div key={e.id} className="card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="chip capitalize" style={{ background: "#f1e5d5", color: "#8a6a46" }}>{e.kind}</span>
                <h3 className="mt-2 font-display text-2xl text-[#2b2320]">{e.title}</h3>
                <p className="mt-1 text-sm text-[#7b6a5f]">{formatDate(e.date)} · {formatTime(e.date)}</p>
                <p className="text-sm text-[#7b6a5f]">📍 {e.location}</p>
                {e.dressCode && <p className="text-xs text-[#9c8a7b]">Dress: {e.dressCode}</p>}
              </div>
              <div className="flex flex-col gap-2 text-xs">
                <button onClick={() => toggleRsvp(e)} className={`chip cursor-pointer ${e.rsvpRequired ? "bg-[#e4efe6] text-[#2f8f5b]" : "bg-[#eee6de] text-[#9c8a7b]"}`}>
                  {e.rsvpRequired ? "RSVP required" : "Optional"}
                </button>
                <button onClick={() => remove(e)} className="text-[#c0ada0] hover:text-[#b0483a]">Delete</button>
              </div>
            </div>
            <p className="mt-3 text-sm text-[#5a4b42]">{e.description}</p>
          </div>
        ))}
      </div>

      {show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setShow(false)}>
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-2xl">Add an event</h3>
            <div className="mt-4 grid gap-3">
              <div><label className="label">Title</label><input className="input" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} /></div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Type</label>
                  <select className="input" value={f.kind} onChange={(e) => setF({ ...f, kind: e.target.value })}>
                    {["ceremony", "reception", "rehearsal", "brunch", "other"].map((k) => <option key={k} value={k}>{k}</option>)}
                  </select>
                </div>
                <div><label className="label">Date & time</label><input type="datetime-local" className="input" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} /></div>
              </div>
              <div><label className="label">Location</label><input className="input" value={f.location} onChange={(e) => setF({ ...f, location: e.target.value })} /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Dress code</label><input className="input" value={f.dressCode} onChange={(e) => setF({ ...f, dressCode: e.target.value })} /></div>
                <div><label className="label">Requires RSVP?</label><select className="input" value={String(f.rsvpRequired)} onChange={(e) => setF({ ...f, rsvpRequired: e.target.value === "true" })}><option value="true">Yes</option><option value="false">No</option></select></div>
              </div>
              <div><label className="label">Description</label><textarea className="input min-h-[80px]" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} /></div>
            </div>
            <div className="mt-5 flex gap-3">
              <button className="btn btn-ghost flex-1" onClick={() => setShow(false)}>Cancel</button>
              <button className="btn flex-1" style={{ background: "#b98a5e", color: "#fff" }} onClick={create} disabled={!f.title || !f.date || !f.location}>Create</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
