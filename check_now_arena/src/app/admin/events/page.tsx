import { db } from "@/db";
import { events } from "@/db/schema";
import { asc } from "drizzle-orm";
import PageHeader from "@/components/admin/PageHeader";
import EventsAdmin from "@/components/admin/EventsAdmin";

export const dynamic = "force-dynamic";

export default async function EventsAdminPage() {
  const evs = await db.select().from(events).orderBy(asc(events.date));
  return (
    <div className="p-6 sm:p-8">
      <PageHeader
        eyebrow="Itinerary"
        title="Events"
        desc="Plan the run of show — every event appears on the public site and can require an RSVP."
      />
      <EventsAdmin
        seed={evs.map((e) => ({
          id: e.id,
          title: e.title,
          kind: e.kind,
          date: e.date.toISOString(),
          location: e.location,
          description: e.description ?? "",
          dressCode: e.dressCode ?? "",
          rsvpRequired: e.rsvpRequired ?? true,
          orderIndex: e.orderIndex ?? 0,
        }))}
      />
    </div>
  );
}
