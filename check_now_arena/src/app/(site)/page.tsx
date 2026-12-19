import Link from "next/link";
import { db } from "@/db";
import { events, photos, registryItems, guests } from "@/db/schema";
import { asc, desc, eq, sql } from "drizzle-orm";
import { getCoupleView } from "@/lib/site";
import { formatDate, formatTime, formatMoney } from "@/lib/format";
import Countdown from "@/components/Countdown";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const c = await getCoupleView();
  const evs = await db.select().from(events).orderBy(asc(events.date));
  const featured = await db.select().from(photos).where(eq(photos.curated, true)).orderBy(desc(sql`random()`)).limit(6);
  const registry = await db.select().from(registryItems).limit(5);
  const confirmedCount = await db.select().from(guests).where(eq(guests.rsvpStatus, "confirmed"));

  const hero = featured[0]?.url ?? "https://images.pexels.com/photos/35349365/pexels-photo-35349365.png?auto=compress&cs=tinysrgb&w=1600";
  const confirmed = confirmedCount.filter((g) => !g.isChild).length;

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[88vh] overflow-hidden">
        <img src={hero} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/70" />
        <div className="relative z-10 flex min-h-[88vh] flex-col items-center justify-center px-6 text-center text-white">
          <p className="eyebrow fade-up tracking-[0.4em] text-amber-100">{formatDate(c.weddingDate)}</p>
          <h1 className="fade-up mt-4 font-display text-[clamp(3rem,9vw,7rem)] font-medium leading-[0.95]" style={{ animationDelay: ".05s" }}>
            {c.monogram}
          </h1>
          <p className="fade-up mt-5 max-w-xl font-display text-2xl italic text-amber-50 sm:text-3xl" style={{ animationDelay: ".12s" }}>
            {c.tagline}
          </p>
          <p className="fade-up mt-2 text-sm uppercase tracking-[0.3em] text-white/80" style={{ animationDelay: ".18s" }}>
            {c.venue} · {c.city}
          </p>
          <div className="fade-up mt-10" style={{ animationDelay: ".25s" }}>
            <Countdown date={c.weddingDate} />
          </div>
          <div className="fade-up mt-10 flex flex-wrap justify-center gap-3" style={{ animationDelay: ".32s" }}>
            <Link href="#story" className="btn btn-ghost-light">Our Story</Link>
            <Link href="/rsvp" className="btn" style={{ background: c.accent, color: "#fff" }}>
              RSVP to Join Us
            </Link>
          </div>
        </div>
      </section>

      {/* INVITATION / WELCOME */}
      <section className="shell py-20 text-center">
        <p className="eyebrow text-[#b98a5e]">Together with their families</p>
        <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl leading-tight text-[#2b2320] sm:text-6xl">
          {c.partnerA} <span style={{ color: c.accent }}>&amp;</span> {c.partnerB}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-[#6b5a50]">{c.welcome}</p>
        <div className="mx-auto mt-10 grid max-w-3xl gap-6 sm:grid-cols-3">
          <InfoCard icon="🗓" label="The Date" value={formatDate(c.weddingDate)} sub={formatDate(c.weddingDate, { weekday: undefined })} />
          <InfoCard icon="📍" label="The Venue" value={c.venue} sub={c.city} />
          <InfoCard icon="🤍" label="Respond By" value="August 1, 2026" sub="Kindly RSVP online" />
        </div>
      </section>

      {/* STORY */}
      <section id="story" className="border-y border-[#eee5dc] bg-white py-20">
        <div className="shell grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-[#b98a5e]">Our Story</p>
            <h3 className="mt-3 font-display text-4xl sm:text-5xl">How we got here</h3>
            <p className="prose-copy mt-6">{c.story}</p>
            <div className="mt-8 flex items-center gap-4">
              <div className="h-px w-12" style={{ background: c.accent }} />
              <p className="font-display text-xl italic" style={{ color: c.accent }}>
                — the two of us, {c.partnerA} &amp; {c.partnerB}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {featured.slice(0, 4).map((p) => (
              <img key={p.id} src={p.url} alt="" className="h-48 w-full rounded-2xl object-cover sm:h-64" loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      {/* EVENTS PREVIEW */}
      <section className="shell py-20">
        <div className="mb-10 text-center">
          <p className="eyebrow text-[#b98a5e]">Mark your calendar</p>
          <h3 className="mt-3 font-display text-4xl sm:text-5xl">The Celebration</h3>
        </div>
        <div className="mx-auto grid max-w-4xl gap-4">
          {evs.slice(0, 3).map((e, i) => (
            <Link
              key={e.id}
              href="/events"
              className="group flex flex-wrap items-center gap-4 rounded-2xl border border-[#eee5dc] bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg sm:flex-nowrap"
            >
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full text-white" style={{ background: i === 0 ? "#b98a5e" : "#d8c3aa" }}>
                <span className="font-display text-lg">{i + 1}</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-[#2b2320]">{e.title}</p>
                <p className="text-sm text-[#8a7969]">{formatDate(e.date)} · {formatTime(e.date)} · {e.location}</p>
              </div>
              <span className="text-sm text-[#b98a5e] group-hover:translate-x-1">View schedule →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="border-y border-[#eee5dc] bg-white py-20">
        <div className="shell">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-[#b98a5e]">Curated by our AI album engine</p>
              <h3 className="mt-3 font-display text-4xl sm:text-5xl">Moments, already captioned</h3>
            </div>
            <Link href="/gallery" className="btn btn-ghost">Open the gallery</Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {featured.map((p) => (
              <div key={p.id} className="group relative overflow-hidden rounded-xl">
                <img src={p.url} alt="" className="h-52 w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition group-hover:opacity-100" />
                <p className="absolute inset-x-0 bottom-0 p-3 text-[11px] text-white opacity-0 transition group-hover:opacity-100">
                  {p.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REGISTRY TEASER */}
      <section className="shell py-20 text-center">
        <p className="eyebrow text-[#b98a5e]">Gifts of love</p>
        <h3 className="mt-3 font-display text-4xl sm:text-5xl">Registry</h3>
        <p className="mx-auto mt-4 max-w-xl text-[#6b5a50]">
          The greatest gift is your presence, but if you wish to contribute to our new life together, here are a few things we're dreaming about.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {registry.map((r) => (
            <div key={r.id} className="card px-5 py-4 text-center">
              <p className="font-display text-lg text-[#2b2320]">{r.name}</p>
              <p className="mt-1 text-sm text-[#b98a5e]">{formatMoney(r.price)}</p>
            </div>
          ))}
        </div>
        <Link href="/registry" className="btn btn-dark mt-8">View full registry</Link>
      </section>

      {/* TRAVEL / VENUE CTA */}
      <section className="relative overflow-hidden py-20 text-white">
        <img src="https://images.pexels.com/photos/16120230/pexels-photo-16120230.jpeg?auto=compress&cs=tinysrgb&w=1600" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[#2b2320]/75" />
        <div className="relative z-10 shell text-center">
          <h3 className="font-display text-4xl sm:text-5xl">{c.venue}</h3>
          <p className="mt-3 text-amber-100">{c.address || c.city}</p>
          <p className="mx-auto mt-5 max-w-2xl text-white/85">
            Nestled among the vines of Napa Valley, Hacienda Sonoma is where the day begins and the party carries on late into the night.
          </p>
          <p className="mt-8 text-lg" style={{ color: "#e6cda6" }}>
            {confirmed} confirmed guests so far · we can't wait to see you there
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link href="/events" className="btn" style={{ background: c.accent, color: "#fff" }}>See the schedule</Link>
            <Link href="/rsvp" className="btn btn-ghost-light">RSVP now</Link>
          </div>
        </div>
      </section>
    </>
  );
}

function InfoCard({ icon, label, value, sub }: { icon: string; label: string; value: string; sub: string }) {
  return (
    <div className="rounded-2xl border border-[#eee5dc] bg-white p-6">
      <div className="text-2xl">{icon}</div>
      <p className="eyebrow mt-3 text-[#b98a5e]">{label}</p>
      <p className="mt-1 font-display text-xl text-[#2b2320]">{value}</p>
      <p className="text-sm text-[#8a7969]">{sub}</p>
    </div>
  );
}
