"use client";

import { useState } from "react";

interface LookupGuest { id: number; name: string; dietary: string; child: boolean; rsvpStatus: string; }
interface LookupParty { id: number | null; name: string; guests: LookupGuest[]; }
interface LookupEvent { id: number; title: string; kind: string; date: string; }

export default function RsvpClient() {
  const [q, setQ] = useState("");
  const [searching, setSearching] = useState(false);
  const [parties, setParties] = useState<LookupParty[]>([]);
  const [events, setEvents] = useState<LookupEvent[]>([]);
  const [status, setStatus] = useState<"idle" | "found" | "none">("idle");
  const [attendance, setAttendance] = useState<Record<number, boolean>>({});
  const [dietary, setDietary] = useState<Record<number, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  async function search() {
    setSearching(true);
    setStatus("idle");
    try {
      const res = await fetch(`/api/rsvp/lookup?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      setParties(data.parties ?? []);
      setEvents(data.events ?? []);
      if ((data.parties ?? []).length) {
        setStatus("found");
        const att: Record<number, boolean> = {};
        const diet: Record<number, string> = {};
        data.parties.forEach((p: LookupParty) =>
          p.guests.forEach((g) => {
            att[g.id] = g.rsvpStatus === "confirmed";
            diet[g.id] = g.dietary;
          }),
        );
        setAttendance(att);
        setDietary(diet);
      } else {
        setStatus("none");
      }
    } finally {
      setSearching(false);
    }
  }

  async function submit() {
    setSubmitting(true);
    const responses = Object.keys(attendance).map((id) => ({
      id: Number(id),
      attending: attendance[Number(id)],
      dietary: dietary[Number(id)] ?? "",
    }));
    await fetch("/api/rsvp/respond", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ responses }),
    });
    setSubmitting(false);
    setDone(true);
  }

  const allGuests = parties.flatMap((p) => p.guests);
  const attendingCount = allGuests.filter((g) => attendance[g.id]).length;

  return (
    <div className="mx-auto max-w-2xl">
      <div className="card p-6">
        <label className="label">Find your invitation</label>
        <div className="flex gap-2">
          <input
            className="input"
            placeholder="Your name, email or family name (e.g. Martin)"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && search()}
          />
          <button className="btn btn-dark shrink-0" onClick={search} disabled={searching || !q.trim()}>
            {searching ? "Searching…" : "Find"}
          </button>
        </div>
        <p className="mt-2 text-xs text-[#9c8a7b]">Try “Martin”, “Chen”, “Reyes”, “Patel” or any guest name.</p>
      </div>

      {status === "none" && (
        <div className="mt-6 rounded-2xl border border-dashed border-[#e2d7cb] p-6 text-center text-sm text-[#7b6a5f]">
          No invitation found for “{q}”. Please check the spelling or contact the couple at the address in your invitation.
        </div>
      )}

      {status === "found" && !done && (
        <div className="mt-6 space-y-5">
          {parties.map((p) => (
            <div key={p.name} className="card overflow-hidden">
              <div className="border-b border-[#eee5dc] bg-[#fbf6f0] px-5 py-3 font-display text-lg text-[#2b2320]">
                {p.name}
              </div>
              <div className="divide-y divide-[#f2ece4]">
                {p.guests.map((g) => (
                  <div key={g.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-[#2b2320]">
                        {g.name} {g.child && <span className="chip ml-1 bg-[#f1e5d5] text-[#8a6a46]">child</span>}
                      </p>
                      <p className="text-xs text-[#9c8a7b]">
                        {g.rsvpStatus === "confirmed" ? "Previously confirmed" : g.rsvpStatus === "declined" ? "Previously declined" : "Awaiting response"}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className={`rounded-l-full px-4 py-1.5 text-sm font-medium transition ${attendance[g.id] ? "bg-[#b98a5e] text-white" : "bg-[#f1e5d5] text-[#8a6a46]"}`}
                        onClick={() => setAttendance((a) => ({ ...a, [g.id]: true }))}
                      >
                        Joining
                      </button>
                      <button
                        className={`rounded-r-full px-4 py-1.5 text-sm font-medium transition ${attendance[g.id] ? "bg-[#eee6de] text-[#9c8a7b]" : "bg-[#2b2320] text-white"}`}
                        onClick={() => setAttendance((a) => ({ ...a, [g.id]: false }))}
                      >
                        Can't come
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="card p-6">
            <label className="label">Dietary requirements</label>
            {allGuests.filter((g) => attendance[g.id]).length ? (
              <div className="space-y-3">
                {allGuests
                  .filter((g) => attendance[g.id])
                  .map((g) => (
                    <div key={g.id} className="flex items-center gap-3">
                      <span className="w-36 shrink-0 text-sm font-medium text-[#5a4b42]">{g.name}</span>
                      <input
                        className="input flex-1"
                        placeholder="Vegetarian, gluten-free, allergies…"
                        value={dietary[g.id] ?? ""}
                        onChange={(e) => setDietary((d) => ({ ...d, [g.id]: e.target.value }))}
                      />
                    </div>
                  ))}
              </div>
            ) : (
              <p className="text-sm text-[#9c8a7b]">No dietary requirements needed since no guests are joining.</p>
            )}
          </div>

          {events.length > 0 && (
            <div className="card p-6">
              <label className="label">Events you'll be joining</label>
              <p className="text-sm text-[#7b6a5f]">Your attendance has been counted for every RSVP-required celebration.</p>
              <ul className="mt-3 space-y-1.5">
                {events.map((e) => (
                  <li key={e.id} className="flex items-center gap-2 text-sm text-[#5a4b42]">
                    <span className="text-[#b98a5e]">✓</span> {e.title}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <button className="btn w-full py-3 text-base" style={{ background: "#b98a5e", color: "#fff" }} disabled={submitting} onClick={submit}>
            {submitting ? "Submitting…" : `Submit RSVP · ${attendingCount} joining`}
          </button>
        </div>
      )}

      {done && (
        <div className="mt-6 rounded-2xl border-2 border-[#d9b78d] bg-white p-10 text-center">
          <div className="text-5xl">💌</div>
          <h3 className="mt-4 font-display text-3xl text-[#2b2320]">Thank you!</h3>
          <p className="mx-auto mt-2 max-w-md text-[#6b5a50]">
            Your RSVP has been received. We can't wait to celebrate with you — don't forget to browse the registry and gallery.
          </p>
          <button className="btn btn-dark mt-6" onClick={() => setDone(false)}>Respond for someone else</button>
        </div>
      )}
    </div>
  );
}
