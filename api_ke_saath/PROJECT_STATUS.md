# PROJECT STATUS

_Machine-readable status for future agents. Update whenever architecture changes._

```yaml
milestone: "Phase 0–2 complete, Phase 3–10 first robust version in place"
last_updated: "auto — see git history"
runtime:
  framework: "Next.js 16 App Router (adapted from the spec's Vite/Firebase suggestion)"
  database: "PostgreSQL + Drizzle ORM"
  storage: "LocalStorageProvider (.data/media) behind StorageProvider"
  ai_provider: "Gemini via @google/genai — inactive in this sandbox (no GEMINI_API_KEY)"
  ffmpeg: "not available in this runtime"

completed:
  - "Phase 0 — architecture, data model, zod schemas, lifecycle state machine, service interfaces, docs"
  - "Phase 1 — studio shell: dashboard, clients, projects, 5-step project wizard, lifecycle, settings"
  - "Phase 2 — media engine: batched upload, originals preserved, adaptive derivatives, EXIF, dHash, SHA-256 dedupe, media browser + inspector"
  - "Phase 3 — media intelligence: quality scoring, semantic analysis (AI or deterministic), time-gap event clustering, similar-set recommendations with reasons"
  - "Phase 4 — story engine: versioned stories, chapter storyboard, per-chapter regeneration, reorder/delete, approval gate, restore-forward versioning"
  - "Phase 5 — scene engine: registry of 16 templates (8 live DOM, 8 registered PLANNED with fallbacks), deterministic scene director, scene editor"
  - "Phase 6 (partial) — experience engine: validated self-contained experience document, scroll-driven DOM cinematic renderer, device preview"
  - "Phase 7 — theme engine: 6 data-driven themes, design director recommendation, theme applied through CSS custom properties"
  - "Phase 9 (partial) — QA engine: deterministic asset/story/performance/mobile/accessibility checks + advisory creative quality score"
  - "Phase 10 — publishing: readiness agent, private/password/public visibility, build history, portable JSON artifact, project export"

in_progress: []

not_implemented:
  - id: "webgl-tier"
    what: "Three.js/R3F rendering, texture pooling, LRU disposal, device render profiles"
    where: "src/rendering/ — templates registered as PLANNED with DOM fallbacks"
  - id: "face-grouping"
    what: "Face detection/embedding + person clustering"
    where: "persons + person_appearances tables exist; UI labelled NOT IMPLEMENTED"
  - id: "video-processing"
    what: "Poster frames, transcoding, frame-sequence scrubbing (needs ffmpeg)"
    where: "src/services/media/pipeline.ts — container parsing only, labelled MOCK"
  - id: "audio-engine"
    what: "Music playback, per-chapter audio, mute/volume"
    where: "music mood is stored per story; no player"
  - id: "playwright-qa"
    what: "Headless runtime + visual QA"
    where: "QA reports these checks as skipped, never as passed"
  - id: "auth"
    what: "Authentication / multi-user"
    where: "studios + users tables ready; single-creator sandbox today"
  - id: "billing-marketplace-analytics"
    what: "Deliberately out of scope until the production engine is proven"

known_issues:
  - "Background analysis runs in-process; a serverless/multi-instance deployment needs a real queue."
  - "Media is served through an authenticated-by-existence route; per-viewer ACLs are not enforced yet."
  - "Story chapter titles from the deterministic director are structural placeholders — the creator is expected to rename them."

architectural_decisions:
  - "AI references cluster indices, never asset ids, so it cannot hallucinate a photograph."
  - "Every agent has a deterministic fallback; the platform is fully usable with no AI key."
  - "Scene templates are registry data; AI selects and parameterises, it never writes code."
  - "Experience document is self-contained so the client route ships no studio code."
  - "Restore = duplicate-forward; approved versions are never destroyed."

next:
  - "Three.js scene tier behind the existing registry (start with PhotoTunnel + FloatingMemories)."
  - "ffmpeg-backed video derivatives (poster, web-optimised, storyboard frames)."
  - "Playwright QA harness feeding real values into the existing skipped checks."
  - "Face embedding service to populate persons/person_appearances."
  - "Client portal: feedback + change requests against a published experience."
```
