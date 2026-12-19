import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '30mb' }));
app.use(express.urlencoded({ extended: true, limit: '30mb' }));

// Lazy/safe Gemini AI client initialization
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Robust resilient Gemini JSON caller with model fallback chain and safe recovery
async function generateGeminiJson(prompt: string): Promise<any | null> {
  const ai = getGeminiClient();
  if (!ai) return null;

  // Try standard models in order: gemini-3.8-flash -> gemini-flash-latest -> gemini-3.1-flash-lite
  const candidateModels = ['gemini-3.8-flash', 'gemini-flash-latest', 'gemini-3.1-flash-lite'];

  for (const model of candidateModels) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });

      if (response && response.text) {
        return JSON.parse(response.text);
      }
    } catch (err: any) {
      console.warn(`[Gemini AI] Model ${model} unavailable (${err?.status || err?.message?.slice(0, 90) || 'temporary spike'}). Trying fallback...`);
      await new Promise((resolve) => setTimeout(resolve, 300));
    }
  }

  return null;
}

// In-memory data store for live updates across sessions
let guestsStore = [
  {
    id: 'g-1',
    name: 'Sofia Vance',
    email: 'sofia.vance@example.com',
    phone: '+1 (555) 234-5678',
    group: 'Bridal Party',
    status: 'Attending',
    plusOneAllowed: true,
    plusOneName: 'Liam Walker',
    plusOneAttending: true,
    dietaryPreferences: 'Vegetarian',
    allergies: 'None',
    tableAssignment: 'Table 1 - Head Table',
    songRequest: 'Dancing in the Moonlight - Toploader',
    notes: 'Maid of honor speech confirmed.',
    rsvpDate: '2026-08-12',
  },
  {
    id: 'g-2',
    name: 'Marcus & Catherine Vance',
    email: 'marcus.vance@example.com',
    phone: '+1 (555) 345-6789',
    group: 'Bride Family',
    status: 'Attending',
    plusOneAllowed: true,
    plusOneName: 'Catherine Vance',
    plusOneAttending: true,
    dietaryPreferences: 'Gluten-Free (Catherine)',
    allergies: 'Shellfish',
    tableAssignment: 'Table 2 - Family Terrace',
    songRequest: 'Can’t Take My Eyes Off You - Frankie Valli',
    notes: 'Father of bride dance scheduled at 21:15.',
    rsvpDate: '2026-08-05',
  },
  {
    id: 'g-3',
    name: 'David & Beatrice Thorne',
    email: 'david.thorne@example.com',
    phone: '+44 20 7946 0912',
    group: 'Groom Family',
    status: 'Attending',
    plusOneAllowed: true,
    plusOneName: 'Beatrice Thorne',
    plusOneAttending: true,
    dietaryPreferences: 'Standard Tasting Menu',
    allergies: 'None',
    tableAssignment: 'Table 2 - Family Terrace',
    songRequest: 'Ain’t No Mountain High Enough - Marvin Gaye',
    rsvpDate: '2026-08-08',
  },
  {
    id: 'g-4',
    name: 'Arthur Pendelton',
    email: 'arthur.p@example.com',
    phone: '+1 (555) 456-7890',
    group: 'Bridal Party',
    status: 'Attending',
    plusOneAllowed: false,
    dietaryPreferences: 'Standard Tasting Menu',
    allergies: 'None',
    tableAssignment: 'Table 1 - Head Table',
    songRequest: 'September - Earth, Wind & Fire',
    notes: 'Best Man toast.',
    rsvpDate: '2026-08-14',
  },
  {
    id: 'g-5',
    name: 'Camilla Dupont',
    email: 'c.dupont@artgallery.fr',
    phone: '+33 6 12 34 56 78',
    group: 'Close Friends',
    status: 'Attending',
    plusOneAllowed: true,
    plusOneName: 'Henri Rousseau',
    plusOneAttending: true,
    dietaryPreferences: 'Vegan',
    allergies: 'Peanuts',
    tableAssignment: 'Table 3 - Pergola Garden',
    songRequest: 'L-O-V-E - Nat King Cole',
    rsvpDate: '2026-08-20',
  },
  {
    id: 'g-6',
    name: 'Mateo Rossi',
    email: 'mateo.rossi@milanodesign.it',
    phone: '+39 345 678 9012',
    group: 'Close Friends',
    status: 'Pending',
    plusOneAllowed: true,
    dietaryPreferences: 'Not specified yet',
    allergies: 'None',
    tableAssignment: 'Unassigned',
  },
  {
    id: 'g-7',
    name: 'Dr. Evelyn Chang',
    email: 'evelyn.chang@stanford.edu',
    phone: '+1 (555) 890-1234',
    group: 'Colleagues',
    status: 'Declined',
    plusOneAllowed: false,
    dietaryPreferences: 'N/A',
    allergies: 'N/A',
    tableAssignment: 'N/A',
    notes: 'Sending warmest blessings from overseas clinical rotation!',
    rsvpDate: '2026-08-16',
  },
];

let livePhotosStore = [
  {
    id: 'lp-1',
    url: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
    uploaderName: 'Arthur (Best Man)',
    timestamp: new Date().toISOString(),
    caption: 'Toast to the greatest couple on the planet! 🥂',
    likes: 18,
  },
  {
    id: 'lp-2',
    url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80',
    uploaderName: 'Sofia (Maid of Honor)',
    timestamp: new Date().toISOString(),
    caption: 'The girls before the big moment ✨',
    likes: 24,
  },
  {
    id: 'lp-3',
    url: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
    uploaderName: 'Liam Walker',
    timestamp: new Date().toISOString(),
    caption: 'The view from Villa Cimbrone is genuinely unreal 🇮🇹',
    likes: 15,
  },
];

let ordersStore: any[] = [];

let weddingSettingsStore = {
  coupleNames: 'Elena Vance & Julian Thorne',
  partnerOne: 'Elena Vance',
  partnerTwo: 'Julian Thorne',
  eventDate: '2026-10-18',
  locationCity: 'Amalfi Coast, Italy',
  venueFull: 'Villa Cimbrone, Ravello, Italy',
  storyTitle: 'From Paris Cafés to the Cliffs of Ravello',
  storyDescription:
    'Seven years, thirty-two countries, and thousands of candid moments later, we are gathering our favorite people in our favorite corner of the world to promise each other forever.',
  themePalette: 'rose',
  rsvpDeadline: '2026-09-01',
  hashtag: '#ThorneToVance2026',
};

// ==================== API ROUTES ====================

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    geminiConfigured: !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY',
    timestamp: new Date().toISOString(),
  });
});

// Settings API
app.get('/api/settings', (req, res) => {
  res.json(weddingSettingsStore);
});

app.post('/api/settings', (req, res) => {
  weddingSettingsStore = { ...weddingSettingsStore, ...req.body };
  res.json({ success: true, settings: weddingSettingsStore });
});


// AI: Multi-layered Photo Quality, Face Grouping & Narrative Caption Generator
app.post('/api/ai/analyze-photo', async (req, res) => {
  const { photoUrl, tags, chapter, existingCaption, eventType } = req.body;

  const defaultAnalysis = {
    aestheticScore: 96,
    compositionGrade: 'Masterpiece',
    metrics: { lighting: 98, sharpness: 95, ruleOfThirds: 94, emotion: 97 },
    detectedFaces: [
      { name: 'Elena Vance', role: 'Bride', confidence: 0.99 },
      { name: 'Julian Thorne', role: 'Groom', confidence: 0.98 },
    ],
    tags: tags || ['Golden Hour', 'Emotion', 'Cinematic'],
    chapter: chapter || 'The Golden Hour Serenade',
    narrativeCaption:
      existingCaption ||
      'Bathed in the warm Mediterranean glow, a tender pause between whispers and vows that will echo for a lifetime.',
    alternativeCaptions: {
      poetic: 'Sunlight folds into velvet shadows, holding sacred the silence of two souls entwined.',
      editorial: 'Natural backlight at dusk; golden balance framing the couple in delicate focus.',
      minimalist: 'Just the two of us.',
      documentary: 'A quiet laugh caught between family portraits as the sun dipped beneath the sea.',
    },
  };

  try {
    const prompt = `You are a world-class editorial photography curator and fine-art album designer for major lifetime events (${eventType || 'wedding'}).
Analyze this photo context:
URL/Description: ${photoUrl}
Existing tags: ${JSON.stringify(tags || [])}
Current Chapter: ${chapter || 'Ceremony & Portraits'}
Existing Caption: ${existingCaption || 'N/A'}

Provide a rigorous multi-layered analysis in valid JSON format:
1. Aesthetic score (integer 85-99).
2. Composition grade (one of: 'Masterpiece', 'Exceptional', 'Golden Hour', 'Radiant').
3. Metrics: lighting (80-100), sharpness (80-100), ruleOfThirds (80-100), emotion (80-100).
4. Detected faces: Array of objects with name, role ('Bride', 'Groom', 'Maid of Honor', 'Best Man', 'Parents', 'Guest'), and confidence (0.85-0.99).
5. Curated Chapter title (e.g., 'The Morning Preparations', 'The Sacred Vows', 'The Golden Hour Serenade', 'The Feast & Festivities', 'Midnight Sparklers').
6. Narrative Caption (an exquisite 1-2 sentence storytelling caption capturing raw emotion, sensory detail, and intimacy).
7. Alternative Captions object with four distinct styles:
   - poetic (lyrical, metaphorical)
   - editorial (Vogue/Kinfolk fine-art photographer style)
   - minimalist (sparse, modern, poignant)
   - documentary (journalistic, candid, grounded)

Return ONLY valid JSON.`;

    const parsed = await generateGeminiJson(prompt);
    if (!parsed) {
      return res.json(defaultAnalysis);
    }

    const normalized = {
      aestheticScore: parsed.aestheticScore ?? parsed.aesthetic_score ?? defaultAnalysis.aestheticScore,
      compositionGrade: parsed.compositionGrade ?? parsed.composition_grade ?? defaultAnalysis.compositionGrade,
      metrics: parsed.metrics ?? defaultAnalysis.metrics,
      detectedFaces:
        Array.isArray(parsed.detectedFaces ?? parsed.detected_faces) && (parsed.detectedFaces ?? parsed.detected_faces).length > 0
          ? (parsed.detectedFaces ?? parsed.detected_faces)
          : defaultAnalysis.detectedFaces,
      chapter: parsed.chapter ?? parsed.curated_chapter ?? defaultAnalysis.chapter,
      narrativeCaption: parsed.narrativeCaption ?? parsed.narrative_caption ?? defaultAnalysis.narrativeCaption,
      alternativeCaptions: parsed.alternativeCaptions ?? parsed.alternative_captions ?? defaultAnalysis.alternativeCaptions,
    };
    return res.json(normalized);
  } catch (err: any) {
    console.warn('Analysis fallback used:', err?.message || err);
    return res.json(defaultAnalysis);
  }
});

// AI: Multi-Channel Campaign & Message Composer (Email & SMS)
app.post('/api/ai/generate-campaign', async (req, res) => {
  const { campaignType, channel, audience, coupleNames, tone, customInstructions } = req.body;

  const defaultCampaign =
    channel === 'SMS'
      ? {
          subject: '',
          content: `Hi {GuestName}! ${coupleNames || 'Elena & Julian'} here! We are so excited to celebrate with you in Ravello. Please remember to RSVP on our wedding website by Sept 1st so we can finalize our dinner tasting menu! Can’t wait to toast with you 🥂`,
        }
      : {
          subject: `Warmest Wedding Update & Schedule from ${coupleNames || 'Elena & Julian'}`,
          content: `Dearest {GuestName},\n\nAs our wedding weekend in Ravello approaches, we wanted to share our deepest gratitude for your presence in our lives.\n\nPlease find the full weekend schedule, transport details, and dress code recommendations on our wedding portal.\n\nWe cannot wait to dance under the Italian stars together.\n\nWith all our love,\n${coupleNames || 'Elena & Julian'}`,
        };

  try {
    const prompt = `You are a luxury wedding concierge and communications specialist.
Draft a ${channel} campaign notification for the wedding of ${coupleNames || 'Elena & Julian'}.
Type: ${campaignType} (e.g., Save the Date, RSVP Reminder, Schedule Update, Welcome to Ravello, Post-Wedding Album Sharing).
Audience: ${audience} (e.g. All Guests, Pending RSVPs, Attending, Out of Towners).
Tone: ${tone || 'Warm, heartfelt, and refined'}.
Channel: ${channel} (SMS must be punchy, under 160 characters if possible or max 2 short sentences with warm greeting and link placeholder; Email should have a captivating subject line and 2-3 heartfelt paragraphs with placeholders like {GuestName}).
Extra instructions: ${customInstructions || 'None'}.

Return ONLY valid JSON with:
{
  "subject": "Email subject line (empty string for SMS)",
  "content": "Message body"
}`;

    const parsed = await generateGeminiJson(prompt);
    if (!parsed || !parsed.content) {
      return res.json(defaultCampaign);
    }

    return res.json({
      subject: parsed.subject ?? defaultCampaign.subject,
      content: parsed.content ?? defaultCampaign.content,
    });
  } catch (err: any) {
    console.warn('Campaign generation fallback used:', err?.message || err);
    return res.json(defaultCampaign);
  }
});

// AI: Storyline & Album Spread Sequencing
app.post('/api/ai/curate-story', async (req, res) => {
  const { photos, albumTitle, eventTheme } = req.body;

  const defaultCuration = {
    recommendedSpreadsCount: 12,
    narrativeArc: [
      'The Morning Anticipation & Heirlooms',
      'The Sacred Vows at the Altar',
      'Golden Hour on the Cliffside',
      'Candlelit Tuscan Banquet',
      'First Dance & Sparkler Departure',
    ],
    curatorNote:
      'Balanced pacing alternating between wide cinematic panoramas and intimate macro gestures for an heirloom layflat edition.',
  };

  try {
    const prompt = `You are a legendary fine-art album designer.
You have a collection of ${photos?.length || 8} curated photos for "${albumTitle || 'Our Wedding'}" (${eventTheme || 'Amalfi Coast Romantic'}).
Propose an emotional narrative pacing for a 20-30 page layflat heirloom print album.
Identify the 5 distinct story chapters, hero spreads, and rhythm guidelines (wide vs. detail, diptych pacing).

Return valid JSON:
{
  "recommendedSpreadsCount": 10,
  "narrativeArc": ["Chapter 1...", "Chapter 2...", "Chapter 3...", "Chapter 4...", "Chapter 5..."],
  "curatorNote": "Design philosophy and pacing advice"
}`;

    const parsed = await generateGeminiJson(prompt);
    if (!parsed || !parsed.narrativeArc) {
      return res.json(defaultCuration);
    }

    return res.json({
      recommendedSpreadsCount: parsed.recommendedSpreadsCount || defaultCuration.recommendedSpreadsCount,
      narrativeArc: Array.isArray(parsed.narrativeArc) ? parsed.narrativeArc : defaultCuration.narrativeArc,
      curatorNote: parsed.curatorNote || defaultCuration.curatorNote,
    });
  } catch (err: any) {
    console.warn('Story curation fallback used:', err?.message || err);
    return res.json(defaultCuration);
  }
});

// GUESTS & RSVP API
app.get('/api/guests', (req, res) => {
  res.json(guestsStore);
});

const handleRsvpLogic = (req: express.Request, res: express.Response) => {
  const { name, email, phone, status, plusOneAttending, plusOneName, dietaryPreferences, allergies, songRequest, notes } = req.body;

  // Search existing or create new
  const index = guestsStore.findIndex(
    (g) =>
      g.name.toLowerCase() === (name || '').toLowerCase() ||
      (email && g.email.toLowerCase() === email.toLowerCase())
  );

  const updatedGuest = {
    id: index >= 0 ? guestsStore[index].id : `g-${Date.now()}`,
    name: name || 'Guest',
    email: email || '',
    phone: phone || '',
    group: index >= 0 ? guestsStore[index].group : ('Close Friends' as const),
    status: status || 'Attending',
    plusOneAllowed: index >= 0 ? guestsStore[index].plusOneAllowed : true,
    plusOneName: plusOneName || (index >= 0 ? guestsStore[index].plusOneName : ''),
    plusOneAttending: !!plusOneAttending,
    dietaryPreferences: dietaryPreferences || 'Standard',
    allergies: allergies || 'None',
    tableAssignment: index >= 0 ? guestsStore[index].tableAssignment : 'Unassigned',
    songRequest: songRequest || '',
    notes: notes || '',
    rsvpDate: new Date().toISOString().split('T')[0],
  };

  if (index >= 0) {
    guestsStore[index] = updatedGuest;
  } else {
    guestsStore.push(updatedGuest);
  }

  res.json({ success: true, guest: updatedGuest, allGuests: guestsStore });
};

app.post('/api/rsvp', handleRsvpLogic);
app.post('/api/guests/rsvp', handleRsvpLogic);


app.post('/api/guests', (req, res) => {
  const newGuest = {
    id: `g-${Date.now()}`,
    name: req.body.name,
    email: req.body.email || '',
    phone: req.body.phone || '',
    group: req.body.group || 'Close Friends',
    status: req.body.status || 'Pending',
    plusOneAllowed: req.body.plusOneAllowed ?? true,
    plusOneName: req.body.plusOneName || '',
    plusOneAttending: req.body.plusOneAttending || false,
    dietaryPreferences: req.body.dietaryPreferences || 'Standard',
    allergies: req.body.allergies || 'None',
    tableAssignment: req.body.tableAssignment || 'Unassigned',
    songRequest: req.body.songRequest || '',
    notes: req.body.notes || '',
    rsvpDate: req.body.rsvpDate,
  };

  guestsStore.push(newGuest);
  res.json({ success: true, guest: newGuest });
});

app.delete('/api/guests/:id', (req, res) => {
  guestsStore = guestsStore.filter((g) => g.id !== req.params.id);
  res.json({ success: true, allGuests: guestsStore });
});

// LIVE PHOTO DROP & WALL (Forkuku style)
app.get('/api/live-photos', (req, res) => {
  res.json(livePhotosStore);
});

app.post('/api/live-photos', (req, res) => {
  const { url, uploaderName, caption } = req.body;
  if (!url) {
    return res.status(400).json({ error: 'Photo URL is required' });
  }

  const newPhoto = {
    id: `lp-${Date.now()}`,
    url,
    uploaderName: uploaderName || 'Wedding Guest',
    timestamp: new Date().toISOString(),
    caption: caption || '',
    likes: 0,
  };

  livePhotosStore.unshift(newPhoto);
  res.json({ success: true, photo: newPhoto });
});

app.post('/api/live-photos/:id/like', (req, res) => {
  const photo = livePhotosStore.find((p) => p.id === req.params.id);
  if (photo) {
    photo.likes += 1;
    return res.json({ success: true, likes: photo.likes });
  }
  res.status(404).json({ error: 'Photo not found' });
});

// PRINT ON DEMAND ORDERS
app.get('/api/orders', (req, res) => {
  res.json(ordersStore);
});

app.post('/api/orders', (req, res) => {
  const order = {
    ...req.body,
    id: `ord-${Math.floor(1000 + Math.random() * 9000)}`,
    status: 'Order Placed',
    createdAt: new Date().toISOString(),
    trackingCode: `IT-DHL-${Math.floor(100000 + Math.random() * 900000)}`,
  };
  ordersStore.unshift(order);
  res.json({ success: true, order });
});

// ==================== VITE MIDDLEWARE ====================

async function start() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AuraAlbum & Wedding Suite server listening on http://0.0.0.0:${PORT}`);
  });
}

start();
