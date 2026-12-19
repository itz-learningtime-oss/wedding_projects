import { db } from "./index";
import {
  couple,
  parties,
  guests,
  events,
  registryItems,
  albums,
  photos,
  campaigns,
  messages,
} from "./schema";
import { eq } from "drizzle-orm";
import { analyzePhoto, type SubjectKind } from "@/lib/ai";
import { buildMessage, getCouple } from "@/lib/notify";

const WEDDING = new Date("2026-09-12T16:00:00Z");

async function seedCouple() {
  const existing = await db.select().from(couple).limit(1);
  if (existing.length) return existing[0];
  const [row] = await db
    .insert(couple)
    .values({
      partnerA: "Ava",
      partnerB: "Liam",
      monogram: "A + L",
      tagline: "Two hearts, one forever",
      weddingDate: WEDDING,
      venue: "Hacienda Sonoma",
      city: "Napa Valley, California",
      address: "410 Vintage Oak Lane, Napa Valley, CA",
      hashtag: "#AvaAndLiam2026",
      welcome:
        "Welcome to our wedding site — a little corner of the internet where our story, our people and our plans for September 12th all live together.",
      contactEmail: "wedding@everafter.co",
      story:
        "Ava and Liam met on a rainy Tuesday at a corner café in 2018 — she ordered the same lavender latte three times just to catch his eye. Seven years, two passports, and a thousand inside jokes later, he proposed under the wisteria at Hacienda Sonoma. Now they can't wait to celebrate with the people they love most.",
      accent: "#b98a5e",
    })
    .returning();
  return row;
}

const P = (u: string, w?: number, h?: number) => u;
const PH = {
  vows: "https://images.pexels.com/photos/30138413/pexels-photo-30138413.jpeg?auto=compress&cs=tinysrgb&w=940",
  rings1: "https://images.pexels.com/photos/17677831/pexels-photo-17677831.jpeg?auto=compress&cs=tinysrgb&w=940",
  grass: "https://images.pexels.com/photos/17653606/pexels-photo-17653606.jpeg?auto=compress&cs=tinysrgb&w=940",
  arch: "https://images.pexels.com/photos/35349365/pexels-photo-35349365.png?auto=compress&cs=tinysrgb&w=940",
  couple1: "https://images.pexels.com/photos/37055914/pexels-photo-37055914.jpeg?auto=compress&cs=tinysrgb&w=940",
  walk: "https://images.pexels.com/photos/13895153/pexels-photo-13895153.jpeg?auto=compress&cs=tinysrgb&w=940",
  path: "https://images.pexels.com/photos/38630291/pexels-photo-38630291.jpeg?auto=compress&cs=tinysrgb&w=940",
  couple2: "https://images.pexels.com/photos/37380420/pexels-photo-37380420.jpeg?auto=compress&cs=tinysrgb&w=940",
  forest: "https://images.pexels.com/photos/37407649/pexels-photo-37407649.jpeg?auto=compress&cs=tinysrgb&w=940",
  kiss: "https://images.pexels.com/photos/38963323/pexels-photo-38963323.jpeg?auto=compress&cs=tinysrgb&w=940",
  dance1: "https://images.pexels.com/photos/15536205/pexels-photo-15536205.jpeg?auto=compress&cs=tinysrgb&w=940",
  dance2: "https://images.pexels.com/photos/18220883/pexels-photo-18220883.jpeg?auto=compress&cs=tinysrgb&w=940",
  dance3: "https://images.pexels.com/photos/6032061/pexels-photo-6032061.jpeg?auto=compress&cs=tinysrgb&w=940",
  dance4: "https://images.pexels.com/photos/29002703/pexels-photo-29002703.jpeg?auto=compress&cs=tinysrgb&w=940",
  dance5: "https://images.pexels.com/photos/8063171/pexels-photo-8063171.jpeg?auto=compress&cs=tinysrgb&w=940",
  guests: "https://images.pexels.com/photos/10360901/pexels-photo-10360901.jpeg?auto=compress&cs=tinysrgb&w=940",
  dance6: "https://images.pexels.com/photos/13314561/pexels-photo-13314561.jpeg?auto=compress&cs=tinysrgb&w=940",
  floral: "https://images.pexels.com/photos/38102497/pexels-photo-38102497.jpeg?auto=compress&cs=tinysrgb&w=940",
  recp: "https://images.pexels.com/photos/35985211/pexels-photo-35985211.jpeg?auto=compress&cs=tinysrgb&w=940",
  venue: "https://images.pexels.com/photos/16120230/pexels-photo-16120230.jpeg?auto=compress&cs=tinysrgb&w=940",
  tables: "https://images.pexels.com/photos/16120244/pexels-photo-16120244.jpeg?auto=compress&cs=tinysrgb&w=940",
  setting: "https://images.pexels.com/photos/16120136/pexels-photo-16120136.jpeg?auto=compress&cs=tinysrgb&w=940",
  candles: "https://images.pexels.com/photos/29040917/pexels-photo-29040917.jpeg?auto=compress&cs=tinysrgb&w=940",
  outdoor: "https://images.pexels.com/photos/9644360/pexels-photo-9644360.jpeg?auto=compress&cs=tinysrgb&w=940",
  pinkfloral: "https://images.pexels.com/photos/37653658/pexels-photo-37653658.jpeg?auto=compress&cs=tinysrgb&w=940",
  bouquet: "https://images.pexels.com/photos/16529712/pexels-photo-16529712.jpeg?auto=compress&cs=tinysrgb&w=940",
  rings: "https://images.pexels.com/photos/34525883/pexels-photo-34525883.jpeg?auto=compress&cs=tinysrgb&w=940",
  ringsSat: "https://images.pexels.com/photos/27350422/pexels-photo-27350422.jpeg?auto=compress&cs=tinysrgb&w=940",
  roses: "https://images.pexels.com/photos/1115606/pexels-photo-1115606.jpeg?auto=compress&cs=tinysrgb&w=940",
};

async function seedAlbumsAndPhotos() {
  if ((await db.select().from(albums)).length) return;

  const albumDefs = [
    {
      title: "The Ceremony",
      description: "The aisle, the arch, and the exact moment forever began.",
      cover: PH.arch,
      photos: [
        { url: PH.vows, subject: "bride-groom" as SubjectKind },
        { url: PH.arch, subject: "ceremony" as SubjectKind },
        { url: PH.grass, subject: "portrait" as SubjectKind },
        { url: PH.walk, subject: "ceremony" as SubjectKind },
        { url: PH.path, subject: "ceremony" as SubjectKind },
      ],
    },
    {
      title: "Portraits",
      description: "Golden-hour portraits of the couple and the family tree.",
      cover: PH.forest,
      photos: [
        { url: PH.couple1, subject: "portrait" as SubjectKind },
        { url: PH.forest, subject: "portrait" as SubjectKind },
        { url: PH.kiss, subject: "bride-groom" as SubjectKind },
        { url: PH.couple2, subject: "portrait" as SubjectKind },
        { url: PH.rings1, subject: "bride-groom" as SubjectKind },
      ],
    },
    {
      title: "The Reception",
      description: "Toasts, lanterns and a dance floor that never slowed down.",
      cover: PH.dance1,
      photos: [
        { url: PH.dance1, subject: "first-dance" as SubjectKind },
        { url: PH.dance2, subject: "first-dance" as SubjectKind },
        { url: PH.dance3, subject: "first-dance" as SubjectKind },
        { url: PH.guests, subject: "guests" as SubjectKind },
        { url: PH.dance5, subject: "reception" as SubjectKind },
      ],
    },
    {
      title: "The Details",
      description: "Rings, roses and all the small loves that made the day.",
      cover: PH.rings,
      photos: [
        { url: PH.bouquet, subject: "bouquet" as SubjectKind },
        { url: PH.rings, subject: "rings" as SubjectKind },
        { url: PH.ringsSat, subject: "rings" as SubjectKind },
        { url: PH.floral, subject: "details" as SubjectKind },
        { url: PH.candles, subject: "details" as SubjectKind },
        { url: PH.roses, subject: "bouquet" as SubjectKind },
      ],
    },
  ];

  for (const def of albumDefs) {
    const [album] = await db
      .insert(albums)
      .values({ title: def.title, description: def.description, coverUrl: def.cover })
      .returning();
    const rows: any[] = [];
    def.photos.forEach((ph, i) => {
      const res = analyzePhoto({ url: ph.url, knownSubject: ph.subject });
      rows.push({
        albumId: album.id,
        url: ph.url,
        caption: res.caption,
        aestheticScore: res.aestheticScore,
        faceCount: res.faceCount,
        peopleTags: JSON.stringify(res.peopleTags),
        groupName: res.groupName,
        subject: ph.subject,
        curated: res.curated,
        aiProcessed: true,
        aiElapsedMs: 300 + i * 40,
        aiRaw: res.breakdown,
      });
    });
    await db.insert(photos).values(rows);
  }
}

async function seedGuests() {
  if ((await db.select().from(guests)).length) return;
  const defs = [
    { party: "The Martins", guests: [
      { name: "Elena Martin", email: "elena.martin@example.com", phone: "+14155550123", role: "lead" },
      { name: "Marcus Martin", email: "marcus.martin@example.com", phone: "+14155550124", role: "guest" },
      { name: "Sofia Martin", email: "", phone: "", role: "guest", child: true },
    ], status: "confirmed" },
    { party: "The Chens", guests: [
      { name: "Wei Chen", email: "wei.chen@example.com", phone: "+14155550234", role: "lead" },
      { name: "Mei-Ling Chen", email: "meiling.chen@example.com", phone: "", role: "guest" },
    ], status: "confirmed" },
    { party: "Olivia & Josh", guests: [
      { name: "Olivia Reyes", email: "olivia.reyes@example.com", phone: "+14155550345", role: "lead" },
      { name: "Josh Reyes", email: "josh.reyes@example.com", phone: "", role: "guest" },
    ], status: "confirmed" },
    { party: "Grandma Ruth", guests: [
      { name: "Ruth Bennett", email: "ruth.bennett@example.com", phone: "+14155550456", role: "lead" },
    ], status: "pending" },
    { party: "Best Man Ben", guests: [
      { name: "Benjamin Cole", email: "ben.cole@example.com", phone: "+14155550567", role: "lead" },
      { name: "Priya Cole", email: "priya.cole@example.com", phone: "", role: "plus-one" },
    ], status: "confirmed" },
    { party: "The Patels", guests: [
      { name: "Arjun Patel", email: "arjun.patel@example.com", phone: "+14155550678", role: "lead" },
      { name: "Neha Patel", email: "neha.patel@example.com", phone: "", role: "guest" },
      { name: "Aarav Patel", email: "", phone: "", role: "guest", child: true },
      { name: "Isha Patel", email: "", phone: "", role: "guest", child: true },
    ], status: "pending" },
    { party: "The O'Briens", guests: [
      { name: "Sean O'Brien", email: "sean.obrien@example.com", phone: "+14155550789", role: "lead" },
      { name: "Clara O'Brien", email: "clara.obrien@example.com", phone: "", role: "guest" },
    ], status: "declined" },
    { party: "Tori & Friends", guests: [
      { name: "Victoria Lin", email: "victoria.lin@example.com", phone: "+14155550890", role: "lead" },
    ], status: "pending" },
    { party: "Uncle Sam", guests: [
      { name: "Samuel Torres", email: "sam.torres@example.com", phone: "", role: "lead" },
    ], status: "confirmed" },
    { party: "Work Crew", guests: [
      { name: "Dana Whitfield", email: "dana.whitfield@example.com", phone: "", role: "lead" },
      { name: "Kevin Park", email: "kevin.park@example.com", phone: "+14155550901", role: "guest" },
    ], status: "pending" },
  ];

  const dietary: Record<string, string> = {
    "Ruth Bennett": "Vegetarian",
    "Neha Patel": "Vegetarian",
    "Priya Cole": "Gluten-free",
  };

  for (const d of defs) {
    const [party] = await db.insert(parties).values({ name: d.party }).returning();
    let leadId: number | null = null;
    for (const g of d.guests) {
      const [row] = await db
        .insert(guests)
        .values({
          name: g.name,
          email: g.email || null,
          phone: g.phone || null,
          partyId: party.id,
          partyRole: g.role,
          isChild: g.child ?? false,
          rsvpStatus: d.status,
          attending: d.status === "confirmed",
          dietary: dietary[g.name] ?? "",
          invitedAt: new Date(),
          respondedAt: d.status !== "pending" ? new Date() : null,
        })
        .returning();
      if (g.role === "lead") leadId = row.id;
    }
    if (leadId) await db.update(parties).set({ leadGuestId: leadId }).where(eq(parties.id, party.id));
  }
}

async function seedEvents() {
  if ((await db.select().from(events)).length) return;
  const date = new Date("2026-09-12T00:00:00Z");
  const defs = [
    {
      title: "Welcome Drinks & Rehearsal Dinner",
      kind: "rehearsal",
      date: new Date("2026-09-11T18:30:00Z"),
      location: "The Barrel Room, Hacienda Sonoma",
      dressCode: "Smart casual",
      description: "An intimate evening to toast the couple before the big day — dinner and drinks for those who've travelled far.",
      orderIndex: 0,
    },
    {
      title: "Wedding Ceremony",
      kind: "ceremony",
      date: new Date("2026-09-12T16:00:00Z"),
      location: "Wisteria Garden, Hacienda Sonoma",
      dressCode: "Black-tie optional",
      description: "The main event — Ava and Liam exchange vows beneath the wisteria arch as the valley turns to gold.",
      orderIndex: 1,
    },
    {
      title: "Cocktail Hour & Reception",
      kind: "reception",
      date: new Date("2026-09-12T18:30:00Z"),
      location: "The Grand Barn, Hacienda Sonoma",
      dressCode: "Black-tie optional",
      description: "Dinner, toasts, and dancing until the last lantern goes out. Followed by the evening's fireworks.",
      orderIndex: 2,
    },
    {
      title: "Farewell Brunch",
      kind: "brunch",
      date: new Date("2026-09-13T10:00:00Z"),
      location: "The Courtyard, Hacienda Sonoma",
      dressCode: "Casual",
      description: "Bloody Marys, croissants and one last round of goodbye hugs before everyone heads home.",
      orderIndex: 3,
    },
  ];
  await db.insert(events).values(defs);
}

async function seedRegistry() {
  if ((await db.select().from(registryItems)).length) return;
  const items = [
    { name: "Signature Espresso Machine", category: "Kitchen", description: "For the mornings when three cups just isn't enough.", price: 649, image: PH.candles, quantity: 1 },
    { name: "Dutch Oven in Sage", category: "Kitchen", description: "The centerpiece of Sunday slow-cook suppers.", price: 249, image: "", quantity: 2 },
    { name: "Honeymoon to Tuscany", category: "Experiences", description: "A week of hills, wine and long dinners in the Val d'Orcia.", price: 1500, image: "", quantity: 1 },
    { name: "Brass Bedside Lamps", category: "Home", description: "Soft light for late-night reading and early-morning coffees.", price: 120, image: "", quantity: 2 },
    { name: "Artisan Dinnerware Set", category: "Tabletop", description: "Hand-thrown plates for twelve, dinner parties await.", price: 320, image: "", quantity: 1 },
    { name: "Memory Lane Photo Book", category: "Honeymoon", description: "The first of many printed albums from our platform, for our own memories.", price: 89, image: "", quantity: 3 },
    { name: "Smart Luggage Set", category: "Travel", description: "For the passports that keep getting stamped together.", price: 420, image: "", quantity: 1 },
    { name: "Gardening Starter Kit", category: "Home", description: "Seeds, tools and gloves to start the little garden we dream about.", price: 95, image: "", quantity: 1 },
  ];
  await db.insert(registryItems).values(items);
}

async function seedCampaigns() {
  if ((await db.select().from(campaigns)).length) return;
  const defs = [
    {
      name: "Save the Date — Email",
      templateType: "save-the-date",
      audience: "all",
      channel: "email",
      subject: "You're invited — {{partner_a}} & {{partner_b}} on {{event}}",
      body: "Dear {{first_name}},\n\nWe couldn't imagine the day without you. Join us as we say 'I do' in Napa Valley on September 12, 2026. Save the date — formal invitation and RSVP to follow.\n\nWith love,\n{{partner_a}} & {{partner_b}}",
      status: "sent",
      sentCount: 12,
    },
    {
      name: "Invitation + RSVP Reminder",
      templateType: "rsvp",
      audience: "pending",
      channel: "all",
      subject: "RSVP for the wedding of {{partner_a}} & {{partner_b}}",
      body: "Dear {{first_name}},\n\nWe'd love for you to join us on September 12 in Napa Valley. Please RSVP on our wedding website at everafter.co/rsvp by August 1st.\n\n{{partner_a}} & {{partner_b}}",
      status: "scheduled",
    },
    {
      name: "Thank You After the Day",
      templateType: "thankyou",
      audience: "confirmed",
      channel: "email",
      subject: "A note from {{partner_a}} & {{partner_b}} 💌",
      body: "Dear {{first_name}},\n\nThank you for the gift of your presence on the happiest day of our lives. The photos are live at everafter.co/gallery.\n\nWith all our love,\n{{partner_a}} & {{partner_b}}",
      status: "draft",
    },
  ];
  for (const d of defs) {
    await db.insert(campaigns).values(d);
  }
}

async function main() {
  const c = await seedCouple();
  await seedAlbumsAndPhotos();
  await seedGuests();
  await seedEvents();
  await seedRegistry();
  await seedCampaigns();
  console.log("Seeded couple:", c.monogram);
  console.log("Seed complete.");
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
