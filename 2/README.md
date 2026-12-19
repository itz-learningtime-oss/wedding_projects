# Wedding Experience Studio

> **AI-Powered Cinematic Memory Experience Generator**  
> An automated, reusable creative production platform transforming raw wedding photography and videography into interactive, museum-grade cinematic digital stories.

---

## 🏛️ Executive Summary

Wedding Experience Studio is not a static wedding website or a generic photo grid. It is an **experience generator** built for studios and creative directors. It processes hundreds or thousands of raw visual assets, employs multimodal AI to discover chronology, people, emotions, and milestone events, proposes emotionally paced narrative storyboards, and translates them into fluid 3D/DOM cinematic scenes.

### Core Architecture Workflow
```
CLIENT ➔ PROJECT ➔ MEDIA IMPORT ➔ MEDIA INTELLIGENCE ➔ STORY ➔ SCENES ➔ DESIGN ➔ EXPERIENCE ➔ QA ➔ PUBLISH
```

---

## 🚀 Key Features

- **Data-Driven Core**: Completely decoupled from specific couples, dates, or assets. Generates limitless unique client experiences.
- **Client & Project Management**: Multi-project tracking with end-to-end lifecycle states (`NEW` to `PUBLISHED`).
- **High-Throughput Media Engine**: Instant drag-and-drop batch upload, EXIF/metadata extraction (dimensions, orientation, video resolution, duration), canvas thumbnail generation, and perceptual hash deduplication.
- **Durable Local Persistence**: Powered by IndexedDB for binary storage, surviving reloads and browser sessions with zero data loss.
- **Cinematic Scene Registry**: 15 signature scene archetypes including `CinematicHero`, `PhotoToVideo`, `MemoryTunnel`, `PhotoStack`, `FloatingMemories`, and `FinalMemory`.
- **Adaptive Design Engine**: 6 built-in themes (`Cinematic`, `Luxury`, `Royal`, `Dream`, `Modern`, `Heritage`) with strict typography ratios and color physics.
- **Human Creative Control**: Strict approval gates (`AI recommends, human approves`).

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Motion (Framer Motion)
- **Runtime**: Node.js, Express, Vite
- **Storage**: IndexedDB (Blobs + Structured Entities)
- **AI Intelligence**: Gemini 2.5 Flash API via `@google/genai` (structured outputs)
- **Graphics & Animation**: Three.js / React Three Fiber / GSAP ready
