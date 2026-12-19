"use client";

import { useMemo, useState } from "react";

export interface GRow { id: number; name: string; email: string; phone: string; party: string | null; role: string; child: boolean; rsvp: string; dietary: string; }
interface PartyOpt { id: number; name: string; lead: string; count: number; }

export default function GuestManager({ seedGuests, parties }: { seedGuests: GRow[]; parties: PartyOpt[] }) {
  const [rows, setRows] = useState(seedGuests);
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", partyName: "", role: "guest", child: false });

  const filtered = useMemo(() => {
    return rows
      .filter((r) => (filter === "all" ? true : r.rsvp === filter))
      .filter((r) => (search ? (r.name + " " + r.party + " " + r.email).toLowerCase().includes(search.toLowerCase()) : true));
  }, [rows, filter, search]);

  const counts = useMemo(() => {
    return {
      all: rows.length,
      confirmed: rows.filter((r) => r.rsvp === "confirmed" && !r.child).length,
      pending: rows.filter((r) => r.rsvp === "pending").length,
      declined: rows.filter((r) => r.rsvp === "declined").length,
    };
  }, [rows]);

  async function toggle(id: number, status: string) {
    const next = status === "confirmed" ? "pending" : status === "pending" ? "declined" : "confirmed";
    await fetch("/api/admin/guests/status", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: next }),
    });
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, rsvp: next } : r)));
  }

  async function addGuest() {
    const res = await fetch("/api/admin/guests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (data.guest) {
      setRows((prev) => [
        ...prev,
        {
          id: data.guest.id,
          name: data.guest.name,
          email: data.guest.email ?? "",
          phone: data.guest.phone ?? "",
          party: form.partyName,
          role: data.guest.partyRole,
          child: data.guest.isChild,
          rsvp: "pending",
          dietary: "",
        },
      ]);
      setShowAdd(false);
      setForm({ name: "", email: "", phone: "", partyName: "", role: "guest", child: false });
    }
  }

  async function remove(id: number) {
    await fetch(`/api/admin/guests?id=${id}`, { method: "DELETE" });
    setRows((prev) => prev.filter((r) => r.id !== id));
  }

  return (
    <div>
      {/* filters */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {[
          ["all", `All (${counts.all})`],
          ["confirmed", `Confirmed (${counts.confirmed})`],
          ["pending", `Pending (${counts.pending})`],
          ["declined", `Declined (${counts.declined})`],
        ].map(([k, label]) => (
          <button key={k} onClick={() => setFilter(k)} className={`rounded-full px-4 py-2 text-sm font-medium transition ${filter === k ? "bg-[#2b2320] text-white" : "bg-white text-[#5a4b42] border border-[#e2d7cb]"}`}>
            {label}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2">
          <input className="input w-48 py-2 text-sm" placeholder="Search…" value={search} onChange={(e) => setSearch(e.target.value)} />
          <button className="btn btn-primary text-sm" onClick={() => setShowAdd(true)}>+ Add guest</button>
        </div>
      </div>

      {/* parties summary */}
      <div className="mb-4 flex flex-wrap gap-2">
        {parties.slice(0, 12).map((p) => (
          <span key={p.id} className="chip bg-white border border-[#e2d7cb] text-[#7b6a5f]">
            {p.name} <span className="text-[#b98a5e]">· {p.count}</span>
          </span>
        ))}
      </div>

      {/* table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="tbl">
            <thead>
              <tr>
                <th>Guest</th>
                <th>Contact</th>
                <th>Party</th>
                <th>Dietary</th>
                <th className="text-right">RSVP</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id}>
                  <td>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{r.name}</span>
                      {r.child && <span className="chip bg-[#f1e5d5] text-[#8a6a46]">child</span>}
                      {r.role === "lead" && <span className="chip bg-[#2b2320] text-white">lead</span>}
                    </div>
                  </td>
                  <td className="text-xs text-[#7b6a5f]">
                    <div>{r.email || "—"}</div>
                    <div className="text-[#b98a5e]">{r.phone || ""}</div>
                  </td>
                  <td className="text-sm">{r.party ?? "Solo"}</td>
                  <td className="text-xs text-[#7b6a5f]">{r.dietary || "—"}</td>
                  <td className="text-right">
                    <button
                      onClick={() => toggle(r.id, r.rsvp)}
                      className={`chip capitalize transition ${r.rsvp === "confirmed" ? "bg-[#e4efe6] text-[#2f8f5b]" : r.rsvp === "declined" ? "bg-[#fbe4e0] text-[#b0483a]" : "bg-[#fbf2df] text-[#c98a1b]"}`}
                      title="Click to cycle status"
                    >
                      {r.rsvp} · click
                    </button>
                  </td>
                  <td>
                    <button onClick={() => remove(r.id)} className="text-xs text-[#c0ada0] hover:text-[#b0483a]">delete</button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="py-10 text-center text-[#9c8a7b]">No guests in this view.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setShowAdd(false)}>
          <div className="w-full max-w-md rounded-2xl bg-white p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-2xl text-[#2b2320]">Add a guest</h3>
            <div className="mt-4 grid gap-3">
              <div>
                <label className="label">Full name *</label>
                <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Email</label>
                  <input className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <div>
                  <label className="label">Phone (SMS)</label>
                  <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Party name</label>
                  <input className="input" list="parties" value={form.partyName} onChange={(e) => setForm({ ...form, partyName: e.target.value })} placeholder="The Chens" />
                  <datalist id="parties">
                    {parties.map((p) => <option key={p.id} value={p.name} />)}
                  </datalist>
                </div>
                <div>
                  <label className="label">Role</label>
                  <select className="input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                    <option value="lead">Party lead</option>
                    <option value="guest">Guest</option>
                    <option value="plus-one">Plus-one</option>
                  </select>
                </div>
              </div>
              <label className="flex items-center gap-2 text-sm text-[#5a4b42]">
                <input type="checkbox" checked={form.child} onChange={(e) => setForm({ ...form, child: e.target.checked })} className="accent-[#b98a5e]" />
                Child (not counted toward adult totals)
              </label>
            </div>
            <div className="mt-5 flex gap-3">
              <button className="btn btn-ghost flex-1" onClick={() => setShowAdd(false)}>Cancel</button>
              <button className="btn flex-1" style={{ background: "#b98a5e", color: "#fff" }} onClick={addGuest} disabled={!form.name.trim()}>Add guest</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
