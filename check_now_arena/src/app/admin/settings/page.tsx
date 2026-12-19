import { getCoupleView } from "@/lib/site";
import PageHeader from "@/components/admin/PageHeader";
import SettingsForm from "@/components/admin/SettingsForm";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const c = await getCoupleView();
  return (
    <div className="p-6 sm:p-8">
      <PageHeader
        eyebrow="Configuration"
        title="Site Settings"
        desc="Edit the couple, venue and story that appear across the public wedding site and in every notification template."
      />
      <SettingsForm
        seed={{
          partnerA: c.partnerA,
          partnerB: c.partnerB,
          monogram: c.monogram,
          tagline: c.tagline,
          weddingDate: c.weddingDate.toISOString(),
          venue: c.venue,
          city: c.city,
          address: c.address,
          hashtag: c.hashtag,
          welcome: c.welcome,
          story: c.story,
          contactEmail: c.contactEmail,
          accent: c.accent,
        }}
      />
    </div>
  );
}
