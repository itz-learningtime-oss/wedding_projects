/**
 * Shared invitation data model (draft v1).
 *
 * Derived from the CMS collections of the heavy-channel Framer export
 * (Wedding details, Our story, Schedule, Guest information, Nearby, FAQ, Gallery)
 * and extended with sections seen in the other exports (wedding party, multi-step RSVP).
 *
 * Design rules:
 *  - Framework-neutral: imports only zod, so it can move to a shared package unchanged.
 *  - Content only. Colours, fonts and motion live in the theme (`theme.id`), never here.
 *  - Sections are optional except `couple`, `event` and `venue`; `sectionOrder` decides what renders.
 *  - Images reference platform media (`assetId`) or a direct `src`; both carry alt text.
 */
import { z } from "zod";

/* ------------------------------- primitives ------------------------------- */

const text = (max = 600) => z.string().trim().max(max);
const slug = z.string().min(1).max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "lowercase letters, digits and hyphens");
/** ISO 8601 with an explicit offset, e.g. 2027-06-12T16:00:00+02:00 */
const isoDateTime = z.iso.datetime({ offset: true });
const isoDate = z.iso.date();
const url = z.string().max(2000).refine((v) => v.startsWith("#") || /^(https?:|mailto:|tel:)/.test(v), {
  message: "must be an http(s), mailto, tel or #anchor link",
});

export const InvitationImageSchema = z
  .object({
    assetId: z.string().min(1).optional(),
    src: z.string().min(1).max(2000).optional(),
    alt: text(240).default(""),
    width: z.number().int().positive().optional(),
    height: z.number().int().positive().optional(),
    focalPoint: z.object({ x: z.number().min(0).max(1), y: z.number().min(0).max(1) }).optional(),
  })
  .refine((v) => Boolean(v.assetId || v.src), { message: "an image needs assetId or src" });
export type InvitationImage = z.infer<typeof InvitationImageSchema>;

export const InvitationLinkSchema = z.object({ label: text(60), url });
export type InvitationLink = z.infer<typeof InvitationLinkSchema>;

/* -------------------------------- sections -------------------------------- */

export const SECTION_KINDS = [
  "hero",
  "countdown",
  "story",
  "gallery",
  "schedule",
  "venue",
  "weddingParty",
  "guestInfo",
  "nearby",
  "rsvp",
  "gifts",
  "faq",
  "signOff",
] as const;
export type SectionKind = (typeof SECTION_KINDS)[number];

/** Order used by heavy-channel (gallery placement there is not confirmed; it follows the story here). */
export const DEFAULT_SECTION_ORDER: SectionKind[] = [
  "hero",
  "countdown",
  "story",
  "gallery",
  "schedule",
  "venue",
  "guestInfo",
  "nearby",
  "rsvp",
  "gifts",
  "faq",
  "signOff",
];

export const PartnerSchema = z.object({
  name: text(80),
  initial: text(2).optional(),
});

export const HeroSchema = z.object({
  /** "Together with their families, … request the pleasure of your company at their wedding" */
  invitationText: text(300).default(""),
  /** "Saturday · 12 June 2027 · Villa Aurelia, Lake Como" */
  dateLine: text(160).default(""),
  closingLine: text(120).default(""),
  closingHint: text(120).default(""),
  cardPhoto: InvitationImageSchema.optional(),
  cta: InvitationLinkSchema.optional(),
});

export const CountdownSchema = z.object({
  heading: text(80).default(""),
  photo: InvitationImageSchema.optional(),
});

export const StoryChapterSchema = z.object({
  id: z.string().min(1),
  title: text(120),
  year: text(12).optional(),
  text: text(800),
  photo: InvitationImageSchema.optional(),
});

/** Short headline + caption pairs ("Since 2019 / seven years together"), used for tickers and facts rows. */
export const HighlightSchema = z.object({ id: z.string().min(1), headline: text(80), caption: text(120) });

export const StorySchema = z.object({
  title: text(80).default(""),
  intro: text(300).default(""),
  chapters: z.array(StoryChapterSchema).default([]),
  /** Scroll-narrative beats (title + paragraph), e.g. heavy-channel's flower-opening sequence. */
  scrollBeats: z.array(z.object({ id: z.string().min(1), title: text(80), text: text(500) })).default([]),
  highlights: z.array(HighlightSchema).default([]),
  /** Small keepsake cards ("Mira's ring / the promise"). */
  keepsakes: z.array(HighlightSchema).default([]),
});

export const GalleryItemSchema = z.object({ id: z.string().min(1), title: text(80).default(""), photo: InvitationImageSchema });

export const ScheduleItemSchema = z.object({
  id: z.string().min(1),
  title: text(80),
  /** Display string as written by the couple ("4:00 pm"). */
  time: text(40),
  /** Optional machine-readable start for sorting and add-to-calendar. */
  startsAt: isoDateTime.optional(),
  description: text(300).default(""),
  icon: InvitationImageSchema.optional(),
});

export const VenueMomentSchema = z.object({
  kind: z.enum(["ceremony", "reception", "cocktail", "other"]),
  label: text(60),
  time: text(40),
  place: text(120).default(""),
});

export const VenueSchema = z.object({
  name: text(120),
  address: text(240).default(""),
  photo: InvitationImageSchema.optional(),
  moments: z.array(VenueMomentSchema).default([]),
  directions: InvitationLinkSchema.optional(),
  geo: z.object({ lat: z.number().min(-90).max(90), lng: z.number().min(-180).max(180) }).optional(),
});

export const WeddingPartyMemberSchema = z.object({
  id: z.string().min(1),
  name: text(80),
  role: text(80).default(""),
  bio: text(300).default(""),
  photo: InvitationImageSchema.optional(),
});

export const GUEST_INFO_KINDS = ["accommodation", "dressCode", "foodAndDrink", "transport", "parking", "other"] as const;

export const GuestInfoItemSchema = z.object({
  id: z.string().min(1),
  kind: z.enum(GUEST_INFO_KINDS).default("other"),
  title: text(60),
  heading: text(80).default(""),
  text: text(700),
  photo: InvitationImageSchema.optional(),
  photoCaption: text(120).default(""),
});

export const NearbyItemSchema = z.object({
  id: z.string().min(1),
  title: text(80),
  text: text(300).default(""),
  link: InvitationLinkSchema.optional(),
});

export const FaqItemSchema = z.object({ id: z.string().min(1), question: text(160), answer: text(600) });

/**
 * RSVP presentation and form configuration. Not present in the heavy-channel export
 * (its form posts to Framer); modelled on the multi-step form seen in famous-motivation.
 */
export const RsvpConfigSchema = z.object({
  title: text(80).default(""),
  photo: InvitationImageSchema.optional(),
  replyBy: isoDate.optional(),
  steps: z.array(z.enum(["attendance", "guests", "details", "confirmation"])).default(["attendance", "guests", "details", "confirmation"]),
  allowPlusOnes: z.boolean().default(false),
  maxPartySize: z.number().int().min(1).max(20).default(1),
  mealOptions: z.array(text(60)).default([]),
  askDietary: z.boolean().default(true),
  askMessage: z.boolean().default(true),
  thankYouText: text(200).default(""),
});

export const GiftsSchema = z.object({ title: text(80).default(""), text: text(400).default(""), registry: InvitationLinkSchema.optional() });

export const SignOffSchema = z.object({
  title: text(120).default(""),
  button: text(60).default(""),
  photo: InvitationImageSchema.optional(),
  footerLine: text(160).default(""),
});

/* -------------------------------- document -------------------------------- */

export const InvitationSchema = z.object({
  schemaVersion: z.literal(1),
  slug,
  locale: text(12).default("en"),
  direction: z.enum(["ltr", "rtl"]).default("ltr"),
  couple: z.object({
    displayName: text(120),
    partnerA: PartnerSchema,
    partnerB: PartnerSchema,
    monogram: text(12).default(""),
  }),
  event: z.object({
    startsAt: isoDateTime,
    endsAt: isoDateTime.optional(),
    timeZone: text(60).optional(),
  }),
  venue: VenueSchema,
  theme: z.object({
    id: z.string().min(1).default("luxury"),
    /** Per-invitation palette tweaks, same keys as theme.palette. */
    paletteOverrides: z.record(z.string(), z.string()).default({}),
  }),
  /** Which sections render, in order. Sections listed here but missing content are skipped. */
  sectionOrder: z.array(z.enum(SECTION_KINDS)).default(DEFAULT_SECTION_ORDER),
  hero: HeroSchema.default({ invitationText: "", dateLine: "", closingLine: "", closingHint: "" }),
  countdown: CountdownSchema.optional(),
  story: StorySchema.optional(),
  gallery: z.object({ title: text(80).default(""), items: z.array(GalleryItemSchema).default([]) }).optional(),
  schedule: z.object({ title: text(80).default(""), items: z.array(ScheduleItemSchema).default([]) }).optional(),
  weddingParty: z.object({ title: text(80).default(""), members: z.array(WeddingPartyMemberSchema).default([]) }).optional(),
  guestInfo: z.object({ title: text(80).default(""), items: z.array(GuestInfoItemSchema).default([]) }).optional(),
  nearby: z.object({ title: text(80).default(""), items: z.array(NearbyItemSchema).default([]) }).optional(),
  rsvp: RsvpConfigSchema.optional(),
  gifts: GiftsSchema.optional(),
  faq: z.object({ title: text(80).default(""), items: z.array(FaqItemSchema).default([]) }).optional(),
  signOff: SignOffSchema.optional(),
});
export type Invitation = z.infer<typeof InvitationSchema>;
export type InvitationInput = z.input<typeof InvitationSchema>;

/* ------------------------------ RSVP response ----------------------------- */

export const RsvpResponseSchema = z.object({
  invitationSlug: slug,
  guestName: text(120).min(1),
  email: z.email().max(200).optional(),
  attending: z.enum(["yes", "no", "maybe"]),
  partySize: z.number().int().min(1).max(20).default(1),
  guestNames: z.array(text(120)).max(20).default([]),
  meal: text(60).optional(),
  dietary: text(300).default(""),
  message: text(1000).default(""),
  submittedAt: isoDateTime.optional(),
});
export type RsvpResponse = z.infer<typeof RsvpResponseSchema>;

/** Sections that will actually render: ordered, deduplicated, and backed by content. */
export function resolveSections(inv: Invitation): SectionKind[] {
  const has: Record<SectionKind, boolean> = {
    hero: true,
    countdown: Boolean(inv.countdown),
    story: Boolean(inv.story),
    gallery: Boolean(inv.gallery?.items.length),
    schedule: Boolean(inv.schedule?.items.length),
    venue: true,
    weddingParty: Boolean(inv.weddingParty?.members.length),
    guestInfo: Boolean(inv.guestInfo?.items.length),
    nearby: Boolean(inv.nearby?.items.length),
    rsvp: Boolean(inv.rsvp),
    gifts: Boolean(inv.gifts),
    faq: Boolean(inv.faq?.items.length),
    signOff: Boolean(inv.signOff),
  };
  return [...new Set(inv.sectionOrder)].filter((k) => has[k]);
}
