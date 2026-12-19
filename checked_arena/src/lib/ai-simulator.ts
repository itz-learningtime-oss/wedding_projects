// Simulated AI pipeline for photo curation, face detection, and narrative generation
// In production this would call real models (GPT-4V, CLIP, ResNet face recognition, etc.)

export interface PhotoAnalysis {
  aestheticScore: number;
  compositionScore: number;
  lightingScore: number;
  colorHarmony: number;
  detectedFaces: number;
  tags: string[];
  aiCaption: string;
}

export interface FaceDetection {
  name: string;
  confidence: number;
  bbox: { x: number; y: number; width: number; height: number };
}

// Known people in this wedding's dataset (simulated face-recognition database)
export const KNOWN_PEOPLE = [
  'Aarav', 'Priya', 'Rohan', 'Meera', 'Arjun',
  'Ananya', 'Vikram', 'Isha', 'Karan', 'Neha',
  'Aditya', 'Saanvi', 'Dev', 'Riya', 'Kabir',
];

const CAPTION_TEMPLATES = [
  "A tender exchange of vows beneath the golden hour light — the kind of moment that anchors an entire lifetime.",
  "Laughter, tears, and the soft hush of 'I do' — every frame tells a love story being written in real time.",
  "The bouquet catch: pure joy crystallized. Notice the way natural light wraps around every silhouette.",
  "An intimate first look — raw, unscripted, and perfectly composed. The couple's story begins here.",
  "Family, gathered. Notice how the composition leads the eye to the grandparents in the back row.",
  "The reception glows with candlelight. A masterclass in low-light photography and ambient warmth.",
  "Details matter: the embroidered veil, the heirloom ring, the handwritten note tucked in the groom's pocket.",
  "Dance floor magic — motion blur on the edges, razor-sharp focus on the couple. Technical and emotional in equal measure.",
  "Sunset silhouettes at the shoreline — a painterly palette that needs no filter.",
  "The cake cut: a study in anticipation, captured a heartbeat before the smile.",
];

const TAG_POOLS: Record<string, string[]> = {
  ceremony: ['vows', 'altar', 'ritual', 'traditional', 'sacred', 'processional'],
  reception: ['dancing', 'candlelight', 'toasts', 'first-dance', 'celebration'],
  portrait: ['couple', 'engagement', 'golden-hour', 'editorial', 'romantic'],
  family: ['generations', 'parents', 'grandparents', 'joy', 'togetherness'],
  details: ['rings', 'bouquet', 'stationery', 'florals', 'table-setting', 'invitation'],
  candid: ['laughter', 'motion', 'authentic', 'emotional', 'unscripted'],
  landscape: ['sunset', 'beach', 'garden', 'architecture', 'destination'],
};

function seededRandom(seed: number) {
  let x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export function analyzePhoto(photoId: number, category: string = 'candid'): PhotoAnalysis {
  const seed = photoId * 7 + 13;
  const categoryTags = TAG_POOLS[category] || TAG_POOLS.candid;

  // Deterministic pseudo-random scores biased by category
  const base = category === 'portrait' ? 82 : category === 'ceremony' ? 88 : 75;
  const jitter = (i: number) => Math.floor(seededRandom(seed + i) * 18) - 9;

  const aestheticScore = Math.min(99, Math.max(55, base + jitter(1)));
  const compositionScore = Math.min(99, Math.max(55, base + jitter(2)));
  const lightingScore = Math.min(99, Math.max(55, base + jitter(3)));
  const colorHarmony = Math.min(99, Math.max(55, base + jitter(4)));

  const detectedFaces = Math.floor(seededRandom(seed + 5) * 8);

  // Pick 4–6 tags
  const tagCount = 4 + Math.floor(seededRandom(seed + 6) * 3);
  const shuffled = [...categoryTags].sort(() => seededRandom(seed + Math.random()) - 0.5);
  const tags = shuffled.slice(0, Math.min(tagCount, categoryTags.length));
  tags.push(category, 'premium');

  const caption = CAPTION_TEMPLATES[Math.floor(seededRandom(seed + 7) * CAPTION_TEMPLATES.length)];

  return {
    aestheticScore,
    compositionScore,
    lightingScore,
    colorHarmony,
    detectedFaces,
    tags,
    aiCaption: caption,
  };
}

export function detectFaces(photoId: number, count: number): FaceDetection[] {
  const result: FaceDetection[] = [];
  for (let i = 0; i < count; i++) {
    const seed = photoId * 31 + i * 17;
    const nameIdx = Math.floor(seededRandom(seed) * KNOWN_PEOPLE.length);
    result.push({
      name: KNOWN_PEOPLE[nameIdx],
      confidence: 78 + Math.floor(seededRandom(seed + 1) * 20),
      bbox: {
        x: Math.floor(seededRandom(seed + 2) * 70),
        y: Math.floor(seededRandom(seed + 3) * 50),
        width: 15 + Math.floor(seededRandom(seed + 4) * 20),
        height: 20 + Math.floor(seededRandom(seed + 5) * 25),
      },
    });
  }
  return result;
}

export function generateAlbumNarrative(albumTitle: string, photoCount: number): string {
  return `${albumTitle} — a curated sequence of ${photoCount} frames, each scored and captioned by our multi-layered AI pipeline. Every photo has been evaluated for aesthetic quality, composition, lighting, and color harmony, then woven into a cohesive narrative arc that moves from anticipation to celebration. Ready for digital viewing or premium archival print.`;
}

export function scoreGalleryRanking<T extends { analysis: { aestheticScore: number; compositionScore: number; lightingScore: number; colorHarmony: number } }>(photos: T[]): T[] {
  return [...photos].sort((a, b) => {
    const aScore = a.analysis.aestheticScore * 0.4 + a.analysis.compositionScore * 0.25 + a.analysis.lightingScore * 0.2 + a.analysis.colorHarmony * 0.15;
    const bScore = b.analysis.aestheticScore * 0.4 + b.analysis.compositionScore * 0.25 + b.analysis.lightingScore * 0.2 + b.analysis.colorHarmony * 0.15;
    return bScore - aScore;
  });
}
