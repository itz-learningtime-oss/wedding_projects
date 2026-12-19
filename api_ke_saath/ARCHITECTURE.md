# Architecture

## Deviation from the spec's suggested stack

The spec suggests Vite + Firebase. This deployment target provides **Next.js (App Router) +
PostgreSQL**, so the same layering is implemented with those primitives. Domain separation is
preserved and nothing is coupled to the framework:

| Spec layer | Here |
| --- | --- |
| Frontend | `src/app/studio/**` (server components) + `src/features/**` (client islands) |
| Server | `src/app/api/**` route handlers, thin — all logic in `src/services/**` |
| Processing | `src/services/media/**` (sharp, hashing, EXIF, container parsing) |
| Auth/DB | Drizzle + PostgreSQL (`src/db`), Firebase Auth replaced by a studio/user table ready for any provider |
| Storage | `StorageProvider` interface (`src/services/storage`), local-fs implementation |
| Deployment | `DeploymentProvider` interface (`src/services/publishing`) |
| AI | `AIProvider` interface (`src/services/ai/provider.ts`), Gemini implementation via `@google/genai` |

## Engine map

```
CREATOR
  ↓  src/app/studio                     Studio shell (dashboard, editors)
PROJECT ENGINE   src/services/projects  lifecycle, summaries, gates
MEDIA ENGINE     src/services/media     ingest, derivatives, metrics, dedupe
AI MEMORY ENGINE src/services/ai        MediaAnalyst, EventAgent (+ providers)
STORY ENGINE     src/services/story     versioned stories, chapters
EXPERIENCE ENGINE src/services/experience  scene plan → experience document
RENDER ENGINE    src/rendering/player   DOM cinematic renderer (WebGL tier planned)
QA ENGINE        src/services/qa        deterministic checks + creative score
PUBLISH ENGINE   src/services/publishing readiness, deployment, export
```

## Code organisation

```
src/
  app/          routes: /studio (creator), /experience/[slug] (client), /api
  components/   shared UI primitives + studio chrome
  features/     domain UI islands (clients, projects, media, preview, publishing)
  rendering/    scenes registry, themes registry, player
  services/     ai, analysis, media, storage, projects, story, experience, qa, publishing, jobs
  lib/          schemas (zod), lifecycle state machine, api helpers, formatting, urls
  db/           drizzle schema + client
```

## Key invariants

* **Project isolation** — every media, story, scene, cluster and experience row carries
  `projectId`; every query filters on it. Deleting a project deletes its storage prefix.
* **Structured AI only** — model output is parsed against a Zod schema, repaired once, then
  discarded if still invalid. Application state is never free-form text.
* **Asset resolution is deterministic** — the story director references *cluster indices*, never
  asset ids, so a model cannot hallucinate a photograph that does not exist.
* **Self-contained experience document** — the published page reads one validated JSON document;
  it never queries studio tables or ships studio code.
* **Incremental cost** — analysis only touches assets without stored intelligence; a single
  chapter or scene can be regenerated without reprocessing the project.
