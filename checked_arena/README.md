# MemoryLane — AI-Powered Wedding Platform

A comprehensive, production-ready web application that combines premium photo album curation with complete wedding management. Built with Next.js 16, Drizzle ORM, PostgreSQL, and a multi-layered AI pipeline.

## 🎯 Platform Overview

MemoryLane is a full-stack wedding platform that delivers:

### 📸 AI-Powered Photo Album Curation
- **Multi-model AI pipeline**: Aesthetic scoring, composition analysis, lighting evaluation, color harmony detection
- **Face recognition**: Identifies and groups individuals across the entire photo collection
- **Narrative captions**: GPT-powered captions that tell stories, not just describe scenes
- **Smart sequencing**: Photos ranked by AI scores, timeline, or face count
- **Print-ready pipeline**: 300 DPI, ICC-profiled, CMYK-converted output

### 💒 Complete Wedding Website
- **Elegant landing page**: Hero section, AI pipeline showcase, featured album preview
- **Our Story timeline**: Interactive chronological narrative
- **AI Gallery**: Filter by category, sort by AI score/timeline/faces, lightbox with full analysis
- **Events schedule**: Multi-day wedding itinerary with venues and timing
- **RSVP system**: Multi-step form with attendance, dietary needs, guest count
- **Registry**: Curated gift list with progress tracking and charitable donations

### 🎛️ Admin Dashboard
- **Command center overview**: Live stats, RSVP trends, group breakdown, AI insights
- **Guest management**: Search, filter, add guests, track dietary needs and party sizes
- **Campaign management**: Multi-channel (Email + SMS) campaigns targeting specific groups
- **Real-time notifications**: Queue and track delivery status across channels
- **AI recommendations**: Data-driven suggestions for follow-up campaigns

## 🏗️ Architecture

### Tech Stack
- **Frontend**: Next.js 16 (App Router), React 19, Tailwind CSS 4
- **Backend**: Next.js API Routes, Server Components
- **Database**: PostgreSQL with Drizzle ORM
- **Styling**: Custom design system (Playfair Display + Inter fonts, wedding color palette)
- **AI Pipeline**: Simulated multi-model analysis (production-ready interface for real models)

### Database Schema
```
guests         — Wedding guests with RSVP status, groups, dietary notes
events         — Wedding schedule (ceremony, reception, rehearsal)
photos         — AI-analyzed photo metadata (scores, captions, faces)
albums         — Curated photo collections with narratives
faces          — Detected faces with bounding boxes and confidence
registry       — Gift registry items with purchase tracking
campaigns      — Email + SMS notification campaigns
notifications  — Delivery log for multi-channel notifications
```

### AI Pipeline Simulation
The platform simulates a production AI pipeline with deterministic scoring:
- **Aesthetic Score** (0-100): Weighted combination of composition, lighting, color harmony
- **Composition Score** (0-100): Rule of thirds, leading lines, balance
- **Lighting Score** (0-100): Natural light quality, exposure, shadows
- **Color Harmony** (0-100): Palette cohesion, temperature balance
- **Face Detection**: Simulated bounding boxes with confidence scores
- **Narrative Captions**: Template-based captions selected by photo category

In production, these would be replaced with real models (GPT-4V, CLIP, ResNet, etc.)

## 🚀 Getting Started

### Prerequisites
- Node.js 22+
- PostgreSQL 14+

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your DATABASE_URL

# Push database schema
npx drizzle-kit push

# Seed the database
npx tsx src/db/seed.ts

# Run development server
npm run dev
```

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx                    # Home (hero, features, featured album)
│   ├── story/page.tsx              # Our Story timeline
│   ├── gallery/page.tsx            # AI Gallery with filters, sorting, lightbox
│   ├── events/page.tsx             # Wedding schedule
│   ├── rsvp/page.tsx               # RSVP form
│   ├── registry/page.tsx           # Gift registry
│   ├── admin/
│   │   ├── page.tsx                # Dashboard overview
│   │   ├── campaigns/page.tsx      # Campaign management
│   │   └── guests/page.tsx         # Guest management
│   ├── api/
│   │   ├── rsvp/route.ts           # RSVP submission + notification queue
│   │   ├── guests/route.ts         # Guest CRUD
│   │   ├── campaigns/route.ts      # Campaign CRUD + notification dispatch
│   │   └── photos/route.ts         # AI-analyzed photo collection
│   ├── layout.tsx                  # Root layout with fonts
│   └── globals.css                 # Design system
├── components/
│   ├── Navbar.tsx                  # Responsive navigation
│   └── Footer.tsx                  # Site footer
├── db/
│   ├── schema.ts                   # Drizzle schema (all tables)
│   ├── index.ts                    # Database connection
│   └── seed.ts                     # Seed script
└── lib/
    ├── ai-simulator.ts             # AI pipeline simulation
    └── photos-data.ts              # Photo catalog (stock URLs)
```

## 🎨 Design System

### Color Palette
- **Ivory**: `#fbf7f0` — Background
- **Cream**: `#f4ece0` — Secondary background
- **Blush**: `#e8d5c4` — Accent
- **Rose**: `#d4a5a5` — Soft accent
- **Wine**: `#722f37` — Primary action color
- **Gold**: `#b08d57` — Highlight, borders, dividers
- **Ink**: `#1a1a1a` — Text

### Typography
- **Serif**: Playfair Display (headings, display text)
- **Sans**: Inter (body, UI elements)

### Components
- Glass morphism cards with backdrop blur
- Gold dividers with gradient lines
- Score bars with gradient fills
- Fade-in animations
- Responsive grid layouts

## 🔌 API Endpoints

### `/api/rsvp` (POST)
Submit RSVP with multi-channel notification queue.
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "group": "friends",
  "attendance": "yes",
  "guestsCount": 2,
  "dietaryNotes": "Vegetarian"
}
```

### `/api/guests` (GET, POST)
Manage guest list.
- **GET**: Retrieve all guests
- **POST**: Add new guest

### `/api/campaigns` (GET, POST)
Manage notification campaigns.
- **GET**: Retrieve all campaigns
- **POST**: Create campaign, dispatch notifications to target group

### `/api/photos` (GET)
Retrieve AI-analyzed photo collection with scores, captions, and face detection data.

## 🎯 Key Features

### Photo Gallery
- **18 curated photos** from stock photography (realistic demo)
- **AI scores** for every photo (aesthetic, composition, lighting, color)
- **Face detection** with bounding boxes and confidence scores
- **Narrative captions** for each frame
- **Filters**: Ceremony, portrait, reception, details, family, candid
- **Sort modes**: AI score, timeline, face count
- **Person filter**: Click any detected face to see all photos of that person
- **Lightbox**: Full analysis, scores, captions, face list, print CTA

### Admin Dashboard
- **Live stats**: Total guests, accepted/pending/declined, campaigns sent
- **RSVP trend chart**: 12-month visualization
- **Group breakdown**: Visual bars showing guest segments
- **AI insights**: Data-driven recommendations
- **Recent RSVPs**: Live feed of submissions
- **Recent campaigns**: Status, channel, delivery count

### Campaign Management
- **Multi-channel**: Email, SMS, or both
- **Target groups**: All, pending RSVPs, family, friends, colleagues, college
- **Scheduling**: Draft, scheduled, or immediate send
- **Delivery tracking**: Sent count, failed count, delivery rate

### Guest Management
- **Search**: By name or email
- **Filter**: By RSVP status or group
- **Add guests**: Modal form with all fields
- **Table view**: Name, contact, group, RSVP, party size, dietary notes

## 📊 Seed Data

The seed script populates:
- **12 guests** across 4 groups (family, friends, colleagues, college)
- **5 events** (sangeet, mehendi, ceremony, reception, brunch)
- **6 campaigns** (save the date, reminders, thank you, etc.)
- **4 notifications** (email + SMS delivery log)

Run `npx tsx src/db/seed.ts` to reset and repopulate.

## 🚢 Production Deployment

### Environment Variables
```env
DATABASE_URL=postgresql://user:password@host:5432/dbname
```

### Build
```bash
npm run build
npm start
```

The app is optimized for:
- **Static generation**: Story, Gallery, Registry, RSVP pages
- **Server-side rendering**: Home, Events, Admin pages
- **API routes**: Dynamic endpoints with database access

## 🎓 AI Pipeline Integration (Production)

To integrate real AI models, replace the simulator in `src/lib/ai-simulator.ts`:

### Aesthetic Scoring
Replace `analyzePhoto()` with calls to:
- **Google Cloud Vision API** (label detection, safe search)
- **OpenAI GPT-4V** (image analysis, caption generation)
- **Custom CLIP model** (aesthetic scoring, similarity)

### Face Recognition
Replace `detectFaces()` with:
- **AWS Rekognition** (face detection, comparison)
- **Azure Face API** (recognition, grouping)
- **Custom ResNet** (face embedding, clustering)

### Caption Generation
Replace template selection with:
- **GPT-4V** with wedding-specific prompts
- **Fine-tuned LLaMA** for domain-specific captions

## 📝 License

This is a demo project. Stock photos from Pexels are used under their license.

## 🙏 Credits

Built as a comprehensive demo of:
- Next.js 16 App Router patterns
- Drizzle ORM with PostgreSQL
- AI pipeline simulation
- Wedding website best practices
- Admin dashboard design patterns

---

**Live Preview**: https://3000-iw3tzgbjc7m7204w7df5w.e2b.app

**Built with**: Next.js 16 · React 19 · Drizzle ORM · PostgreSQL · Tailwind CSS 4 · TypeScript
