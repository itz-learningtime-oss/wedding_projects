# Wedding Experience Studio

An AI-assisted **creative production platform**. It ingests a client's real photographs and
videos, understands and organises them, helps a human Creative Director shape a story, and
generates a cinematic interactive memory website.

The product is **the generator**, not any single wedding site.

```
CLIENT → PROJECT → MEDIA IMPORT → MEDIA INTELLIGENCE → STORY → SCENES → DESIGN → EXPERIENCE → QA → PUBLISH
```

## Running it

```bash
npm install
npx drizzle-kit push     # apply the schema
npm run dev              # or: npm run build && npm start
```

Environment (`.env`):

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | yes | PostgreSQL connection |
| `GEMINI_API_KEY` | no | Enables the Gemini agents (vision analysis, AI story director). Server-side only. |
| `GEMINI_MODEL` | no | Default `gemini-2.5-flash` |
| `MEDIA_ROOT` | no | Local storage root, default `.data/media` |

**Without an AI key the platform is fully usable.** Every agent has a deterministic fallback,
and any output produced that way is labelled as such in the UI.

## Docs

`ARCHITECTURE.md` · `PRODUCT_SPEC.md` · `AI_ARCHITECTURE.md` · `MEDIA_PIPELINE.md` ·
`SCENE_ENGINE.md` · `THEME_ENGINE.md` · `DATABASE.md` · `DEPLOYMENT.md` · `TESTING.md` ·
`PROJECT_STATUS.md` (machine-readable status — read this first).

## Non-negotiable rules

1. Nothing about a specific wedding is hard-coded. All content is project data.
2. AI may analyse, rank, group and propose. It may never invent memories, people or events.
3. AI recommends, the human approves. Four explicit approval gates.
4. AI selects registry templates + parameters. It never writes rendering code.
5. Unfinished functionality is labelled `PLANNED`, `MOCK` or `NOT IMPLEMENTED` — never faked.
