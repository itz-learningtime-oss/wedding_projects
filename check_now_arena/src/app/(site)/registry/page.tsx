import { db } from "@/db";
import { registryItems } from "@/db/schema";
import { asc } from "drizzle-orm";
import { getCoupleView } from "@/lib/site";
import RegistryClient from "@/components/RegistryClient";
import { formatMoney } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function RegistryPage() {
  const c = await getCoupleView();
  const items = await db.select().from(registryItems).orderBy(asc(registryItems.id));

  const total = items.reduce((s, i) => s + (i.price ?? 0) * i.quantity, 0);
  const reserved = items.reduce((s, i) => s + (i.price ?? 0) * (i.quantityReserved ?? 0), 0);
  const pct = total ? Math.round((reserved / total) * 100) : 0;

  return (
    <main className="min-h-screen">
      <header className="py-14 text-center">
        <p className="eyebrow text-[#b98a5e]">{c.hashtag}</p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl">Wedding Registry</h1>
        <p className="mx-auto mt-4 max-w-xl text-[#6b5a50]">
          Your presence is the present — but if you'd like to help {c.partnerA} &amp; {c.partnerB} start their new life, we'd be so grateful.
        </p>
        <div className="mx-auto mt-7 max-w-md">
          <div className="mb-2 flex justify-between text-sm text-[#7b6a5f]">
            <span>{formatMoney(reserved)} gifted</span>
            <span>{pct}% of {formatMoney(total)}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white">
            <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "#b98a5e" }} />
          </div>
        </div>
      </header>

      <section className="shell pb-20">
        <RegistryClient
          items={items.map((i) => ({
            id: i.id,
            name: i.name,
            category: i.category,
            description: i.description ?? "",
            image: i.image,
            price: i.price ?? 0,
            quantity: i.quantity ?? 1,
            quantityReserved: i.quantityReserved ?? 0,
            purchased: i.purchased ?? false,
          }))}
        />
      </section>
    </main>
  );
}
