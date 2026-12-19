# AI architecture

## Provider abstraction

`src/services/ai/provider.ts` defines `AIProvider`. Three interchangeable
implementations share one structured-output contract:

| ID | Label | Key | Vision | Notes |
| --- | --- | --- | --- | --- |
| `gemini` | Google Gemini | required (`GEMINI_API_KEY` or studio-saved) | yes | Native JSON mode via `@google/genai` |
| `openrouter` | OpenRouter | required (`OPENROUTER_API_KEY` or studio-saved) | yes | OpenAI-compatible `chat/completions`, `response_format: json_object` |
| `pollinations` | Pollinations | optional (keyless works) | yes | OpenAI-compatible endpoint `POST https://text.pollinations.ai/openai`; base URL is configurable so any poolshot-compatible endpoint can be pointed at |

`src/services/ai/manager.ts` stores per-provider configuration in
`ai_provider_configs` (model, base URL, enabled, default, server-side key) and
resolves which provider an agent uses:

1. explicit per-request override (`providerId` on the analyse/story APIs)
2. the creator's default (Settings → AI providers, or `POST /api/ai/active`)
3. first available keyed provider (gemini → openrouter)
4. deterministic fallback (`UnavailableProvider` → heuristic result)

Pollinations is keyless, so it is only auto-selected when the creator sets it
as the default or passes it as an override — zero configuration always means
deterministic output labelled as such, never surprise network calls.

## API endpoints (all server-side; keys never leave the server)

| Endpoint | Purpose |
| --- | --- |
| `GET /api/ai/providers` | Active provider + masked config for all three providers |
| `PATCH /api/ai/providers` | Save key / model / base URL / enabled flag |
| `POST /api/ai/active` | Set the default provider for analysis + story |
| `POST /api/ai/test` | Live structured round-trip check with latency |
| `GET /api/ai/models?provider=` | Remote model catalogue (best-effort, falls back to suggestions) |
| `providerId` on analyse/story | Per-run override without changing the default |

API responses expose only a key fingerprint (`••••abcd`) and source
(`db` | `env` | `none`).

## Agents

| Agent | Deterministic core | Model use |
| --- | --- | --- |
| Quality Agent | classical metrics at ingest | none (never pay a model for maths) |
| Media Analyst | statistics-only description, `confidence 0.25`, `uncertain: true` | vision description, emotion, objects, tags |
| Event Agent | time-gap clustering with adaptive threshold | renaming only — it may never regroup assets |
| People Agent | manual person records | `NOT IMPLEMENTED` (needs face embeddings) |
| Story Director | chronological arc from clusters + importance | chapter structure via **cluster indices** |
| Scene Director | rule-based template selection from the registry | none (consistency by design) |
| Design Director | theme recommendation from creative direction | none |
| QA Agent | deterministic checks | none |
| Publishing Agent | readiness validation | none |

## Anti-hallucination rules

* Models never receive or return asset ids; they reference cluster indices. Assets are resolved
  deterministically afterwards.
* Every schema carries `confidence` and `uncertain`; low-evidence output is displayed as uncertain.
* Prompts explicitly forbid inventing people, events, places or relationships.
* Validation failure → repair pass → fall back to the deterministic result. Project state is never
  corrupted by a bad generation.

## Cost control

`ai_usage` records agent, provider, model, success and call count. Analysis defaults to
"only new media"; a single chapter or scene can be regenerated in isolation.
