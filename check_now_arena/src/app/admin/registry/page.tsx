import { db } from "@/db";
import { registryItems } from "@/db/schema";
import { asc } from "drizzle-orm";
import PageHeader from "@/components/admin/PageHeader";
import RegistryAdmin from "@/components/admin/RegistryAdmin";

export const dynamic = "force-dynamic";

export default async function RegistryAdminPage() {
  const items = await db.select().from(registryItems).orderBy(asc(registryItems.id));
  return (
    <div className="p-6 sm:p-8">
      <PageHeader
        eyebrow="Gifts"
        title="Registry"
        desc="Track reservations and mark gifts as purchased as they arrive."
      />
      <RegistryAdmin
        seed={items.map((i) => ({
          id: i.id,
          name: i.name,
          category: i.category,
          price: i.price ?? 0,
          quantity: i.quantity ?? 1,
          reserved: i.quantityReserved ?? 0,
          purchased: i.purchased ?? false,
        }))}
      />
    </div>
  );
}
