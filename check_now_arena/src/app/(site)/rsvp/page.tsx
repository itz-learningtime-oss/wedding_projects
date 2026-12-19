import { getCoupleView } from "@/lib/site";
import { formatDate } from "@/lib/format";
import RsvpClient from "@/components/RsvpClient";

export const dynamic = "force-dynamic";

export default async function RsvpPage() {
  const c = await getCoupleView();
  return (
    <main className="min-h-screen pb-20">
      <header className="shell py-14 text-center">
        <p className="eyebrow text-[#b98a5e]">{formatDate(c.weddingDate)}</p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl">RSVP</h1>
        <p className="mx-auto mt-4 max-w-xl text-[#6b5a50]">
          Please respond by <span className="font-semibold text-[#b98a5e]">August 1, 2026</span>. Search for your name or family name below.
        </p>
      </header>
      <section className="shell">
        <RsvpClient />
      </section>
    </main>
  );
}
