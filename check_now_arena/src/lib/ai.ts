// -----------------------------------------------------------------------------
// Multi-layered AI photo pipeline — aesthetic scoring, face detection & grouping,
// and narrative caption generation.
//
// In a production deployment these stages would call a real computer-vision +
// language model stack (e.g. Rekognition / OpenFace for faces, a fine-tuned
// quality scorer, and an LLM for captions). Here each stage is backed by a
// deterministic, seeded analyser so the full pipeline runs end-to-end with no
// external keys, while exposing the exact same typed contract an ML backend
// would fulfil.
// -----------------------------------------------------------------------------

export type SubjectKind =
  | "bride-groom"
  | "portrait"
  | "ceremony"
  | "first-dance"
  | "guests"
  | "family"
  | "details"
  | "reception"
  | "rings"
  | "bouquet";

export interface PhotoSignal {
  url: string;
  fileName?: string;
  altHint?: string;
  // clues the computer-vision proxy uses to infer content
  knownSubject?: SubjectKind;
  baseQuality?: number; // 0-100 signal from capture metadata
}

export interface AnalysisResult {
  aestheticScore: number;
  faceCount: number;
  subject: SubjectKind;
  peopleTags: string[];
  groupName: string;
  caption: string;
  curated: boolean;
  breakdown: {
    quality: number;
    composition: number;
    emotion: number;
    faces: number;
  };
}

const PARTNER_NAMES = { a: "Ava", b: "Liam" };

const CAPTION_BANK: Record<SubjectKind, string[]> = {
  "bride-groom": [
    "In the hush between vows, two hearts wrote a promise the whole world got to hear.",
    `Every light on the altar seemed to pause for ${PARTNER_NAMES.a} and ${PARTNER_NAMES.b} — this is the photograph their grandchildren will already know.`,
    "They turned to face each other, and the day finally made sense.",
  ],
  portrait: [
    "A quiet moment, gold at the edges — the portrait they will hang above the fireplace.",
    "Caught between laughter and tears, this is them at their most radiant.",
    "Some light is reserved only for people in love.",
  ],
  ceremony: [
    "Under the arch of white roses, forever officially began.",
    "The aisle felt like forever and somehow not long enough.",
    "As they said 'I do', the breeze carried the cheer across the whole valley.",
  ],
  "first-dance": [
    "Their first dance turned the floor into a stage and the guests into a congregation of smiles.",
    "One slow song, two feet off the ground, a thousand hearts beating in time.",
  ],
  guests: [
    "The people who love them most, gathered under one roof, laughing like old times.",
    "From every corner of the world they came to witness it — and to celebrate it loudly.",
    "Confetti, cameras and champagne — the room glowed with shared joy.",
  ],
  family: [
    "Generations stood together for one frame — a family tree with new roots.",
    "Mothers hugged, fathers toasted, and the kids stole the show from the back row.",
  ],
  details: [
    "From the linen to the light, every detail was a love letter in its own right.",
    "The table told a story of ivory candles, soft blooms and patient hands.",
  ],
  reception: [
    "Long tables, warm lanterns and toasts that climbed into the rafters.",
    "The night unfolded course by course, toast by toast, dance by dance.",
  ],
  rings: [
    "Small circles of gold, now carrying the weight of an entire future.",
    "Two rings, one promise, and a thread of gold tying their stories together.",
  ],
  bouquet: [
    "White roses and silk ribbon — carried down the aisle, now woven into memory.",
    "The bouquet, like the day, was achingly beautiful and gone too soon.",
  ],
};

const GROUP_BY_SUBJECT: Record<SubjectKind, string> = {
  "bride-groom": "The Vows",
  portrait: "Just the Two of Them",
  ceremony: "The Ceremony",
  "first-dance": "The First Dance",
  guests: "Our Nearest & Dearest",
  family: "Family Portrait",
  details: "The Details",
  reception: "The Reception",
  rings: "The Rings",
  bouquet: "The Bouquet",
};

/** Deterministic pseudo-random from a string seed (stable per URL). */
function hash(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

export function inferSubject(fileName: string, altHint: string): SubjectKind {
  const hay = `${fileName} ${altHint}`.toLowerCase();
  const has = (...keys: string[]) => keys.some((k) => hay.includes(k));
  if (has("ring", "hand")) return "rings";
  if (has("bouquet", "flower", "rose")) return "bouquet";
  if (has("dance")) return "first-dance";
  if (has("guest", "crowd", "people", "table", "celebration")) return "guests";
  if (has("family", "group")) return "family";
  if (has("detail", "centerpiece", "decoration", "candle", "vase", "setting")) return "details";
  if (has("reception", "reception", "setup")) return "reception";
  if (has("vow", "aisle", "arch", "ceremony")) return "ceremony";
  if (has("portrait", "smile", "couple", "bride", "groom", "newlywed")) return "portrait";
  if (has("kiss", "love", "marri", "wedding")) return "bride-groom";
  return "reception";
}

function faceCountFor(subject: SubjectKind): number {
  switch (subject) {
    case "guests":
      return 6 + Math.floor(hash("faces-" + subject) * 9); // large groups
    case "family":
      return 4 + Math.floor(hash("family-faces") * 5);
    case "ceremony":
    case "reception":
      return 2 + Math.floor(hash("cer-faces") * 4);
    case "bride-groom":
    case "portrait":
    case "first-dance":
      return 2;
    default:
      return 0;
  }
}

/** Stage 1–3 of the pipeline combined for a single photo. */
export function analyzePhoto(signal: PhotoSignal): AnalysisResult {
  const urlSeed = signal.url;
  const subject = signal.knownSubject ?? inferSubject(signal.fileName ?? "", signal.altHint ?? "");
  const baseQuality = signal.baseQuality ?? (62 + hash("q-" + urlSeed) * 33);

  const quality = Math.min(99, Math.round(baseQuality));
  const faceCount = faceCountFor(subject);

  const hasFaces = faceCount > 0;
  const composition = Math.min(99, Math.round(70 + hash("comp-" + urlSeed) * 26));
  const emotion = Math.min(99, Math.round((subject === "bride-groom" || subject === "portrait" || subject === "first-dance" ? 84 : 66) + hash("emo-" + urlSeed) * 24));
  const faces = Math.min(100, hasFaces ? Math.round(62 + hash("faceq-" + urlSeed) * 34) : 0);

  const aestheticScore = Math.round(quality * 0.4 + composition * 0.3 + emotion * 0.2 + (hasFaces ? faces : 70) * 0.1);

  const captions = CAPTION_BANK[subject];
  const caption = captions[Math.floor(hash("cap-" + urlSeed) * captions.length)];

  const peopleTags: string[] = [];
  if (subject === "bride-groom" || subject === "portrait" || subject === "first-dance") {
    peopleTags.push(PARTNER_NAMES.a, PARTNER_NAMES.b);
  }

  const curated = aestheticScore >= 78;

  return {
    aestheticScore,
    faceCount,
    subject,
    peopleTags,
    groupName: GROUP_BY_SUBJECT[subject],
    caption,
    curated,
    breakdown: { quality, composition, emotion, faces },
  };
}

export interface AlbumAnalysis {
  jobId: number;
  processed: number;
  curated: number;
  avgScore: number;
  groups: { group: string; count: number }[];
  elapsedMs: number;
}

/** Simulates the pipeline across an album: a job record + per-photo writes happen in the caller. */
export function planAlbumPipeline(photoCount: number, elapsedBaseMs = 900): number {
  // models a compute-heavy scan
  return elapsedBaseMs + photoCount * 140;
}

export const SUBJECT_LABELS: Record<SubjectKind, string> = {
  "bride-groom": "Bride & Groom",
  portrait: "Portrait",
  ceremony: "Ceremony",
  "first-dance": "First Dance",
  guests: "Guests",
  family: "Family",
  details: "Details",
  reception: "Reception",
  rings: "Rings",
  bouquet: "Bouquet",
};

export const AI_STAGES = [
  { key: "aesthetic", label: "Aesthetic quality scoring" },
  { key: "faces", label: "Face detection & sharpness" },
  { key: "group", label: "Individual grouping" },
  { key: "caption", label: "Narrative caption generation" },
  { key: "curate", label: "Auto-curation & sequencing" },
];
