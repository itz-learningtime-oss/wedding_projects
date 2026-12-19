# Database

PostgreSQL via Drizzle ORM (`src/db/schema.ts`). Apply with `npx drizzle-kit push`.

| Table | Purpose |
| --- | --- |
| `studios` | White-label root (one row today). Future multi-tenant boundary. |
| `users` | Creator accounts (auth provider agnostic). |
| `clients` | Client directory, owned by a studio. |
| `projects` | The production unit: type, lifecycle status, theme, publish state, creative direction (jsonb `settings`). |
| `media_assets` | One row per original file: metadata, hashes, measured scores, grade, semantic `intelligence`, tags. |
| `media_variants` | Adaptive derivatives (thumb/medium/large). Originals are never modified. |
| `persons`, `person_appearances` | People model + asset links (manual today, face clustering planned). |
| `event_clusters` | Chronological clusters with confidence + uncertainty flag. |
| `stories`, `chapters` | Versioned narrative. Old versions are retained. |
| `scenes` | Template + parameters + asset ids + transition + audio. |
| `themes` | Custom themes (built-ins live in the registry). |
| `experiences` | Built, validated experience documents (versioned, approvable). |
| `builds` | Publish attempts with logs/errors/url. |
| `qa_reports` | Check list, errors, warnings, creative quality score. |
| `jobs` | Long-running work with progress, per-item errors, logs. |
| `approvals` | The four human gates. |
| `ai_usage` | Per-agent model call accounting. |
| `activity_log` | Plain-language observability trail. |

Enums: `project_status`, `publish_status`, `asset_kind`, `analysis_status`, `media_grade`,
`job_status`, `story_status`.
