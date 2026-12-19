import type { ReactNode } from "react";
import Link from "next/link";
import { getCoupleView } from "@/lib/site";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/registry", label: "Registry" },
];

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const c = await getCoupleView();
  const init = `${c.partnerA[0]}${c.partnerB[0]}`;

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-[#eee5dc]/70 bg-[#fbf8f4]/85 backdrop-blur">
        <div className="shell flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span
              className="grid h-10 w-10 place-items-center rounded-full text-sm font-semibold text-white"
              style={{ background: c.accent }}
            >
              {init}
            </span>
            <span className="hidden sm:block">
              <span className="block font-display text-lg leading-none tracking-wide">{c.monogram}</span>
              <span className="block text-[11px] uppercase tracking-[0.2em] text-[#9c8a7b]">{c.city}</span>
            </span>
          </Link>
          <nav className="flex items-center gap-1 sm:gap-2">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="rounded-full px-3 py-2 text-sm text-[#5a4b42] transition hover:bg-white hover:text-[#2b2320] sm:px-4"
              >
                {n.label}
              </Link>
            ))}
            <Link href="/rsvp" className="btn btn-dark ml-1 px-4 py-2 text-sm">
              RSVP
            </Link>
          </nav>
        </div>
      </header>
      {children}
      <Footer c={c} />
    </div>
  );
}

async function Footer({ c }: { c: Awaited<ReturnType<typeof getCoupleView>> }) {
  return (
    <footer className="mt-24 border-t border-[#eee5dc] bg-[#f6f0e8]">
      <div className="shell py-12 text-center">
        <div className="font-display text-2xl tracking-wide" style={{ color: c.accent }}>
          {c.monogram}
        </div>
        <p className="mt-3 text-sm text-[#7b6a5f]">
          {c.partnerA} &amp; {c.partnerB} · {new Date(c.weddingDate).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </p>
        <p className="mt-1 text-sm" style={{ color: c.accent }}>
          {c.hashtag}
        </p>
        <div className="mx-auto mt-6 flex max-w-xs items-center justify-center gap-6 text-sm text-[#7b6a5f]">
          <Link href="/registry" className="hover:text-[#2b2320]">Registry</Link>
          <Link href="/gallery" className="hover:text-[#2b2320]">Gallery</Link>
          <Link href="/events" className="hover:text-[#2b2320]">Events</Link>
          <Link href="/rsvp" className="hover:text-[#2b2320]">RSVP</Link>
        </div>
        <div className="mx-auto mt-8 h-px w-40 bg-[#e2d2be]" />
        <p className="mt-6 text-xs text-[#a49484]">
          Powered by <span className="font-semibold" style={{ color: c.accent }}>EverAfter</span> — the AI photo-album &amp; wedding suite.
          <Link href="/admin-login" className="ml-1 underline-offset-2 hover:underline">Admin</Link>
        </p>
      </div>
    </footer>
  );
}
