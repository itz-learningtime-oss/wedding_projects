import { pgTable, text, integer, boolean, timestamp, jsonb, serial } from 'drizzle-orm/pg-core';

// Guests table
export const guests = pgTable('guests', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email'),
  phone: text('phone'),
  group: text('group').default('General'), // family, friends, colleagues, etc.
  rsvpStatus: text('rsvp_status').default('pending'), // pending, accepted, declined
  guestsCount: integer('guests_count').default(1),
  dietaryNotes: text('dietary_notes'),
  createdAt: timestamp('created_at').defaultNow(),
});

// Events table
export const events = pgTable('events', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description'),
  date: timestamp('date').notNull(),
  location: text('location').notNull(),
  address: text('address'),
  eventType: text('event_type').default('ceremony'), // ceremony, reception, rehearsal, etc.
});

// Photos table with AI analysis data
export const photos = pgTable('photos', {
  id: serial('id').primaryKey(),
  url: text('url').notNull(),
  thumbnail: text('thumbnail'),
  title: text('title'),
  description: text('description'),
  aestheticScore: integer('aesthetic_score'), // 0-100 AI-generated score
  compositionScore: integer('composition_score'),
  lightingScore: integer('lighting_score'),
  colorHarmony: integer('color_harmony'),
  aiCaption: text('ai_caption'),
  tags: jsonb('tags'), // array of tags
  detectedFaces: integer('detected_faces').default(0),
  albumId: integer('album_id'),
  capturedAt: timestamp('captured_at'),
  createdAt: timestamp('created_at').defaultNow(),
});

// Photo Albums
export const albums = pgTable('albums', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description'),
  coverImage: text('cover_image'),
  narrative: text('narrative'),
  printReady: boolean('print_ready').default(false),
  createdAt: timestamp('created_at').defaultNow(),
});

// Detected Faces (AI face grouping)
export const faces = pgTable('faces', {
  id: serial('id').primaryKey(),
  photoId: integer('photo_id').notNull(),
  personName: text('person_name'),
  confidence: integer('confidence'), // 0-100
  bboxX: integer('bbox_x'),
  bboxY: integer('bbox_y'),
  bboxWidth: integer('bbox_width'),
  bboxHeight: integer('bbox_height'),
  createdAt: timestamp('created_at').defaultNow(),
});

// Registry items
export const registry = pgTable('registry', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  price: integer('price'), // in cents
  url: text('url'),
  image: text('image'),
  purchased: boolean('purchased').default(false),
  purchasedBy: text('purchased_by'),
  createdAt: timestamp('created_at').defaultNow(),
});

// Campaigns (for notifications)
export const campaigns = pgTable('campaigns', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  subject: text('subject'),
  message: text('message').notNull(),
  channel: text('channel').notNull(), // email, sms, both
  targetGroup: text('target_group'),
  scheduledAt: timestamp('scheduled_at'),
  sentAt: timestamp('sent_at'),
  status: text('status').default('draft'), // draft, scheduled, sent
  sentCount: integer('sent_count').default(0),
  createdAt: timestamp('created_at').defaultNow(),
});

// Notifications log
export const notifications = pgTable('notifications', {
  id: serial('id').primaryKey(),
  campaignId: integer('campaign_id'),
  guestId: integer('guest_id'),
  channel: text('channel').notNull(),
  recipient: text('recipient').notNull(),
  status: text('status').default('pending'), // pending, sent, delivered, failed
  sentAt: timestamp('sent_at'),
  errorMessage: text('error_message'),
});

export type Guest = typeof guests.$inferSelect;
export type NewGuest = typeof guests.$inferInsert;
export type Event = typeof events.$inferSelect;
export type NewEvent = typeof events.$inferInsert;
export type Photo = typeof photos.$inferSelect;
export type NewPhoto = typeof photos.$inferInsert;
export type Album = typeof albums.$inferSelect;
export type NewAlbum = typeof albums.$inferInsert;
export type Face = typeof faces.$inferSelect;
export type RegistryItem = typeof registry.$inferSelect;
export type Campaign = typeof campaigns.$inferSelect;
export type NewCampaign = typeof campaigns.$inferInsert;
export type Notification = typeof notifications.$inferSelect;
