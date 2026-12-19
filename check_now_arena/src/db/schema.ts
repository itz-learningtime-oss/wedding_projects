import {
  pgTable,
  serial,
  text,
  timestamp,
  integer,
  boolean,
  doublePrecision,
  jsonb,
} from "drizzle-orm/pg-core";

// ---------------------------------------------------------------------------
// Couple profile — singleton settings for the wedding website
// ---------------------------------------------------------------------------
export const couple = pgTable("couple", {
  id: serial("id").primaryKey(),
  partnerA: text("partner_a").notNull().default("Ava"),
  partnerB: text("partner_b").notNull().default("Liam"),
  monogram: text("monogram").notNull().default("A + L"),
  tagline: text("tagline").notNull().default("We are getting married!"),
  weddingDate: timestamp("wedding_date", { withTimezone: true }).notNull(),
  venue: text("venue").notNull().default("The Grand Rose Pavilion"),
  city: text("city").notNull().default("Napa Valley, California"),
  address: text("address").default(""),
  hashtag: text("hashtag").default("#AvaAndLiam2026"),
  story: text("story").default(""),
  welcome: text("welcome").default(""),
  contactEmail: text("contact_email").default("wedding@everafter.co"),
  accent: text("accent").default("#b98a5e"),
});

// ---------------------------------------------------------------------------
// Guests & parties
// ---------------------------------------------------------------------------
export const parties = pgTable("parties", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  leadGuestId: integer("lead_guest_id"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const guests = pgTable("guests", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email"),
  phone: text("phone"),
  partyId: integer("party_id"),
  partyRole: text("party_role").default("guest"), // lead | plus-one | guest
  isChild: boolean("is_child").default(false),
  rsvpStatus: text("rsvp_status").notNull().default("pending"), // pending | confirmed | declined
  attending: boolean("attending"),
  dietary: text("dietary").default(""),
  address: text("address").default(""),
  notes: text("notes").default(""),
  invitedAt: timestamp("invited_at", { withTimezone: true }),
  respondedAt: timestamp("responded_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

// RSVP responses keyed per guest per event (which events each guest joins)
export const rsvps = pgTable("rsvps", {
  id: serial("id").primaryKey(),
  guestId: integer("guest_id").notNull(),
  eventId: integer("event_id"),
  attending: boolean("attending").notNull().default(false),
  eventType: text("event_type").default("main"), // main | optional
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

// ---------------------------------------------------------------------------
// Events
// ---------------------------------------------------------------------------
export const events = pgTable("events", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  kind: text("kind").notNull().default("ceremony"), // ceremony | reception | brunch | rehearsal | other
  date: timestamp("date", { withTimezone: true }).notNull(),
  location: text("location").notNull(),
  description: text("description").default(""),
  dressCode: text("dress_code").default(""),
  rsvpRequired: boolean("rsvp_required").default(true),
  orderIndex: integer("order_index").default(0),
});

// ---------------------------------------------------------------------------
// Registry
// ---------------------------------------------------------------------------
export const registryItems = pgTable("registry_items", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull().default("Gifts"),
  description: text("description").default(""),
  image: text("image").default(""),
  price: doublePrecision("price").notNull().default(0),
  url: text("url").default(""),
  quantity: integer("quantity").notNull().default(1),
  quantityReserved: integer("quantity_reserved").notNull().default(0),
  purchased: boolean("purchased").default(false),
});

// Registry contributions left by guests
export const registryContributions = pgTable("registry_contributions", {
  id: serial("id").primaryKey(),
  itemId: integer("item_id").notNull(),
  guestId: integer("guest_id"),
  name: text("name").default(""),
  amount: doublePrecision("amount").notNull().default(0),
  message: text("message").default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

// ---------------------------------------------------------------------------
// Albums & photos (AI pipeline output)
// ---------------------------------------------------------------------------
export const albums = pgTable("albums", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").default(""),
  coverUrl: text("cover_url").default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const photos = pgTable("photos", {
  id: serial("id").primaryKey(),
  albumId: integer("album_id"),
  url: text("url").notNull(),
  // AI analysis results
  caption: text("caption").default(""),
  aestheticScore: doublePrecision("aesthetic_score").default(0),
  faceCount: integer("face_count").default(0),
  peopleTags: text("people_tags").default("[]"), // JSON string array of names
  groupName: text("group_name").default(""),
  subject: text("subject").default(""), // Bride & Groom | Portrait | Guests | Details | Dance | Ceremony
  curated: boolean("curated").default(false),
  aiProcessed: boolean("ai_processed").default(false),
  aiRaw: jsonb("ai_raw"),
  aiElapsedMs: integer("ai_elapsed_ms").default(0),
  uploadedBy: text("uploaded_by").default("admin"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

// ---------------------------------------------------------------------------
// Notifications & campaigns
// ---------------------------------------------------------------------------
export const campaigns = pgTable("campaigns", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  templateType: text("template_type").notNull().default("custom"),
  audience: text("audience").notNull().default("all"), // all | pending | confirmed | declined | event:<id>
  channel: text("channel").notNull().default("all"), // email | sms | all
  subject: text("subject").default(""),
  body: text("body").default(""),
  scheduleAt: timestamp("schedule_at", { withTimezone: true }),
  status: text("status").notNull().default("draft"), // draft | scheduled | sending | sent
  sentCount: integer("sent_count").notNull().default(0),
  sendAt: timestamp("send_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  guestId: integer("guest_id"),
  campaignId: integer("campaign_id"),
  to: text("to").notNull(), // email address or phone number
  channel: text("channel").notNull(), // email | sms
  subject: text("subject").default(""),
  body: text("body").notNull(),
  provider: text("provider").default("log"), // log | resend | twilio | ...
  status: text("status").notNull().default("delivered"), // queued | delivered | failed
  deliveredAt: timestamp("delivered_at", { withTimezone: true }).defaultNow(),
  raw: jsonb("raw"),
});

// ---------------------------------------------------------------------------
// AI pipeline job audit trail
// ---------------------------------------------------------------------------
export const aiJobs = pgTable("ai_jobs", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  kind: text("kind").notNull().default("album"), // album | caption | face_group | curation
  scope: text("scope").default(""),
  status: text("status").notNull().default("pending"), // pending | running | done | failed
  startedAt: timestamp("started_at", { withTimezone: true }),
  finishedAt: timestamp("finished_at", { withTimezone: true }),
  elapsedMs: integer("elapsed_ms").default(0),
  result: jsonb("result"),
  error: text("error"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});
