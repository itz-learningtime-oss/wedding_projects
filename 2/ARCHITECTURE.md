# ARCHITECTURE.md
Wedding Experience Studio - Technical Architecture

## 1. System Topology

```
┌──────────────────────────────────────────────────────────────┐
│                    CREATOR STUDIO (UI)                       │
│  Navigation • Dashboard • Media Browser • Story/Scene Editor │
└──────────────────────────────┬───────────────────────────────┘
                               │
            ┌──────────────────┴──────────────────┐
            ▼                                     ▼
┌───────────────────────┐             ┌─────────────────────────┐
│     CLIENT STORAGE    │             │      BACKEND SERVICES   │
│  IndexedDB (Blobs)    │             │  Express API (Node.js)  │
│  Media Metadata Cache │             │  Gemini AI Orchestrator │
│  Client / Project DB  │             │  Publishing Pipeline    │
└───────────────────────┘             └─────────────────────────┘
            │                                     │
            ▼                                     ▼
┌──────────────────────────────────────────────────────────────┐
│                  CINEMATIC EXPERIENCE ENGINE                 │
│    Hybrid WebGL (Three.js) + GSAP + Accessible DOM Overlays  │
│        Dynamic Audio Engine • Adaptive Mobile Fallback       │
└──────────────────────────────────────────────────────────────┘
```

## 2. Core Subsystems

### Media Engine (`/src/services/media`)
- **Ingestion**: Drag-and-drop batch upload supporting thousands of assets.
- **Analysis**: Client-side canvas/video extraction for instantaneous metadata (dimensions, orientation, video duration, resolution).
- **Optimization**: On-the-fly thumbnail generation, aspect-ratio computation, and perceptual hashing for duplicate detection.
- **Persistence**: Binary Blobs saved directly into IndexedDB, rehydrated into valid Object URLs on reload.

### AI Story & Intelligence (`/src/services/ai`)
- Specialized agents: Media Analyst, People Agent, Event Cluster Agent, Story Director, Scene Director, QA Agent.
- Strictly validated JSON structured output schemas.
- Non-fabrication rule: AI analyzes and proposes; it never invents people or events.

### Scene Engine (`/src/services/scenes`)
- 15 scene templates configured purely via parameters (durations, camera motions, transitions).
- Signature `PhotoToVideo` transition where still photographs smoothly awaken into moving video.

### Theme Engine (`/src/services/themes`)
- Standardized color contrasts, typography scaling, lighting ambient/key values, and particle densities.
