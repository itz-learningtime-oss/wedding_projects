import Link from "next/link";
import { db } from "@/db";
import { events } from "@/db/schema";
import { asc } from "drizzle-orm";
import { getCoupleView } from "@/lib/site";
import { formatDate, formatTime } from "@/lib/format";

export const dynamic = "force-dynamic";

const KIND_ICON: Record<string, string> = {
  rehearsal: "🥂",
  ceremony: "💍",
  reception: "🎉",
  brunch: "🥐",
  other: "🎈",
};

export default async function EventsPage() {
  const c = await getCoupleView();
  const evs = await db.select().from(events).orderBy(asc(events.date));

  return (
    <main className="min-h-screen">
      <header className="shell py-14 text-center">
        <p className="eyebrow text-[#b98a5e]">The celebration</p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl">Wedding Events</h1>
        <p className="mx-auto mt-4 max-w-xl text-[#6b5a50]">
          Every gathering on the road to {c.partnerA} &amp; {c.partnerB}'s big day — and everything you'll need to join in.
        </p>
      </header>

      <section className="shell max-w-4xl space-y-6 pb-10">
        {evs.map((e, idx) => (
          <article key={e.id} className="card overflow-hidden">
            <div className="grid sm:grid-cols-[220px_1fr]">
              <div className="relative bg-[#f1e5d5] p-6 sm:min-h-[220px]">
                <span className="text-4xl">{KIND_ICON[e.kind] ?? "🎈"}</span>
                <p className="mt-4 font-display text-3xl text-[#2b2320]">{String(idx + 1).padStart(2, "0")}</p>
                <p className="mt-1 text-[13px] text-[#8a7969]">
                  {new Date(e.date).toLocaleDateString("en-US", { month: "long", day: "numeric" })}
                </p>
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="chip" style={{ background: "#b98a5e", color: "#fff" }}>
                    {e.kind}
                  </span>
                  {e.rsvpRequired && (
                    <span className="chip bg-[#f1e5d5] text-[#8a6a46]">RSVP required</span>
                  )}
                </div>
                <h2 className="mt-3 font-display text-3xl text-[#2b2320]">{e.title}</h2>
                <div className="mt-3 space-y-1 text-sm text-[#6b5a50]">
                  <p>🗓 {formatDate(e.date)} · {formatTime(e.date)}</p>
                  <p>📍 {e.location}</p>
                  {e.dressCode && <p>👔 Dress code: <span className="text-[#2b2320]">{e.dressCode}</span></p>}
                </div>
                <p className="mt-4 text-[15px] text-[#5a4b42]">{e.description}</p>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="shell max-w-4xl pb-20">
        <div className="rounded-2xl p-8 text-center text-white" style={{ background: "linear-gradient(120deg,#b98a5e,#a97a50)" }}>
          <h3 className="font-display text-3xl">Ready to celebrate with us?</h3>
          <p className="mx-auto mt-2 max-w-md text-white/90">
            Kindly confirm your attendance and let us know about any dietary needs by August 1st.
          </p>
          <Link href="/rsvp" className="btn btn-dark mt-6">Complete your RSVP</Link>
        </div>
      </section>
    </main>
  );
}
