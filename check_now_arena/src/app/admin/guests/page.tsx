import { db } from "@/db";
import { guests, parties } from "@/db/schema";
import { asc } from "drizzle-orm";
import PageHeader from "@/components/admin/PageHeader";
import GuestManager from "@/components/admin/GuestManager";
import { getCoupleView } from "@/lib/site";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function GuestsPage() {
  const [guestRows, partyRows] = await Promise.all([
    db.select().from(guests).orderBy(asc(guests.name)),
    db.select().from(parties),
  ]);
  const c = await getCoupleView();
  const partyName = (id: number | null) => partyRows.find((p) => p.id === id)?.name ?? null;

  return (
    <div className="p-6 sm:p-8">
      <PageHeader
        eyebrow="Guest list"
        title="Guests & RSVPs"
        desc="Build your invitation list, track who's joining, and keep dietary notes organised by party."
        action={<Link href="/admin/campaigns" className="btn btn-dark text-sm">Send invite reminders</Link>}
      />
      <div className="mb-6 flex flex-wrap items-center gap-3 rounded-2xl border border-[#eee5dc] bg-white p-4 text-sm">
        <span className="text-[#7b6a5f]">Invitation link:</span>
        <code className="rounded bg-[#f6efe6] px-2 py-1 text-[#b98a5e]">{`${process.env.NEXT_PUBLIC_BASE_URL ?? "https://everafter.example"}/rsvp`}</code>
        <span className="ml-auto text-xs text-[#9c8a7b]">{c.monogram} · {c.hashtag}</span>
      </div>
      <GuestManager
        seedGuests={guestRows.map((g) => ({
          id: g.id,
          name: g.name,
          email: g.email ?? "",
          phone: g.phone ?? "",
          party: partyName(g.partyId),
          role: g.partyRole ?? "guest",
          child: g.isChild ?? false,
          rsvp: g.rsvpStatus,
          dietary: g.dietary ?? "",
        }))}
        parties={partyRows.map((p) => ({
          id: p.id,
          name: p.name,
          lead: "",
          count: guestRows.filter((g) => g.partyId === p.id).length,
        }))}
      />
    </div>
  );
}
