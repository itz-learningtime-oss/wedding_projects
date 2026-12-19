import { getCouple } from "@/lib/notify";

export interface CoupleView {
  partnerA: string;
  partnerB: string;
  monogram: string;
  tagline: string;
  weddingDate: Date;
  venue: string;
  city: string;
  address: string;
  hashtag: string;
  story: string;
  welcome: string;
  contactEmail: string;
  accent: string;
}

export const fallbackCouple: CoupleView = {
  partnerA: "Ava",
  partnerB: "Liam",
  monogram: "A + L",
  tagline: "Two hearts, one forever",
  weddingDate: new Date("2026-09-12T16:00:00Z"),
  venue: "Hacienda Sonoma",
  city: "Napa Valley, California",
  address: "410 Vintage Oak Lane, Napa Valley, CA",
  hashtag: "#AvaAndLiam2026",
  story:
    "Ava and Liam met on a rainy Tuesday at a corner café. Seven years and a thousand inside jokes later, he proposed beneath the wisteria. Now they can't wait to celebrate with everyone they love.",
  welcome:
    "Welcome to our wedding site — where our story, our people and our plans all live together.",
  contactEmail: "wedding@everafter.co",
  accent: "#b98a5e",
};

export async function getCoupleView(): Promise<CoupleView> {
  const row = await getCouple();
  if (!row) return fallbackCouple;
  return {
    partnerA: row.partnerA,
    partnerB: row.partnerB,
    monogram: row.monogram,
    tagline: row.tagline,
    weddingDate: row.weddingDate,
    venue: row.venue,
    city: row.city,
    address: row.address ?? "",
    hashtag: row.hashtag ?? "",
    story: row.story ?? fallbackCouple.story,
    welcome: row.welcome ?? fallbackCouple.welcome,
    contactEmail: row.contactEmail ?? fallbackCouple.contactEmail,
    accent: row.accent ?? fallbackCouple.accent,
  };
}
