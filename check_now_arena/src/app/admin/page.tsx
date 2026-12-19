import Link from "next/link";
import { db } from "@/db";
import {
  guests,
  events,
  photos,
  messages,
  campaigns,
  registryItems,
  parties,
} from "@/db/schema";
import { desc, eq, asc } from "drizzle-orm";
import PageHeader, { StatCard } from "@/components/admin/PageHeader";
import { formatDate, formatTime } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [g, evs, ph, msgs, cmps, reg, partyRows] = await Promise.all([
    db.select().from(guests),
    db.select().from(events),
    db.select().from(photos),
    db.select().from(messages),
    db.select().from(campaigns),
    db.select().from(registryItems),
    db.select().from(parties),
  ]);

  const confirmed = g.filter((x) => x.rsvpStatus === "confirmed" && !x.isChild).length;
  const pending = g.filter((x) => x.rsvpStatus === "pending").length;
  const declined = g.filter((x) => x.rsvpStatus === "declined").length;
  const kids = g.filter((x) => x.isChild).length;
  const attending = g.filter((x) => x.attending).length;

  const msgsSent = msgs.filter((m) => m.status === "delivered").length;
  const curated = ph.filter((p) => p.curated).length;
  const regReserved = reg.reduce((s, i) => s + (i.quantityReserved ?? 0), 0);
  const regTotal = reg.reduce((s, i) => s + (i.quantity ?? 1), 0);
  const totalSms = msgs.filter((m) => m.channel === "sms").length;
  const totalEmail = msgs.filter((m) => m.channel === "email").length;

  const latest = await db.select().from(guests).orderBy(desc(guests.createdAt)).limit(5);

  return (
    <div className="p-6 sm:p-8">
      <PageHeader
        eyebrow="Dashboard"
        title="Your wedding at a glance"
        desc="Everything you need to run the celebration — from guest lists to campaign delivery — in one place."
        action={
          <div className="flex gap-2">
            <Link href="/admin/campaigns" className="btn btn-primary text-sm">New campaign</Link>
            <Link href="/admin/photos" className="btn btn-dark text-sm">Run AI on photos</Link>
          </div>
        }
      />

      {/* RSVP funnel */}
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-5">
        <StatCard label="Invited guests" value={g.length} sub={`${partyRows.length} parties`} tone="#2b2320" />
        <StatCard label="Attending" value={attending} sub={`${confirmed} confirmed adults`} tone="#2f8f5b" />
        <StatCard label="Awaiting reply" value={pending} sub="need a nudge?" tone="#c98a1b" />
        <StatCard label="Declined" value={declined} sub={`${kids} children in list`} tone="#b0483a" />
        <StatCard label="Registry" value={`${regReserved}/${regTotal}`} sub="gifts reserved" tone="#b98a5e" />
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Photos in album" value={ph.length} sub={`${curated} AI-curated`} />
        <StatCard label="Notifications" value={msgsSent} sub={`${totalEmail} email · ${totalSms} sms`} />
        <StatCard label="Campaigns" value={cmps.length} sub={cmps.filter((c) => c.status === "sent").length + " sent"} />
        <StatCard label="Events" value={evs.length} sub="on the itinerary" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* recent guest activity */}
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-[#eee5dc] px-5 py-4">
            <h3 className="font-display text-xl">Recent RSVPs</h3>
            <Link href="/admin/guests" className="text-sm text-[#b98a5e]">Manage →</Link>
          </div>
          <ul className="divide-y divide-[#f2ece4]">
            {latest.map((guest) => (
              <li key={guest.id} className="flex items-center gap-3 px-5 py-3">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    guest.rsvpStatus === "confirmed" ? "bg-[#2f8f5b]" : guest.rsvpStatus === "declined" ? "bg-[#b0483a]" : "bg-[#c9a86a]"
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{guest.name}</p>
                  <p className="text-xs text-[#9c8a7b]">{guest.partyRole === "lead" ? "Party lead" : guest.partyRole}</p>
                </div>
                <span className="chip capitalize" style={{ background: "#f1e5d5", color: "#8a6a46" }}>
                  {guest.rsvpStatus}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* upcoming events */}
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-[#eee5dc] px-5 py-4">
            <h3 className="font-display text-xl">Upcoming events</h3>
            <Link href="/admin/events" className="text-sm text-[#b98a5e]">Edit →</Link>
          </div>
          <ul className="divide-y divide-[#f2ece4]">
            {evs.slice(0, 4).map((e) => (
              <li key={e.id} className="flex items-center gap-3 px-5 py-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-semibold text-white" style={{ background: "#b98a5e" }}>
                  {new Date(e.date).getDate()}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{e.title}</p>
                  <p className="text-xs text-[#9c8a7b]">{formatDate(e.date)} · {formatTime(e.date)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* campaign status */}
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-[#eee5dc] px-5 py-4">
            <h3 className="font-display text-xl">Campaigns</h3>
            <Link href="/admin/campaigns" className="text-sm text-[#b98a5e]">Manage →</Link>
          </div>
          <ul className="divide-y divide-[#f2ece4]">
            {cmps.slice(0, 4).map((c) => (
              <li key={c.id} className="flex items-center gap-3 px-5 py-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{c.name}</p>
                  <p className="text-xs text-[#9c8a7b]">{c.channel} · {c.sentCount} sent</p>
                </div>
                <span className={`chip capitalize ${c.status === "sent" ? "" : ""}`} style={{ background: c.status === "sent" ? "#e4efe6" : c.status === "scheduled" ? "#fbf2df" : "#eee6de", color: c.status === "sent" ? "#2f8f5b" : c.status === "scheduled" ? "#c98a1b" : "#7b6a5f" }}>
                  {c.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
