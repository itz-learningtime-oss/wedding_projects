/**
 * AI provider manager — the link between provider configuration and the
 * agents (Media Analyst, Event Agent, Story Director).
 *
 * Resolution order for any AI operation:
 *   1. explicit per-request override (analyse/story APIs accept `providerId`)
 *   2. the creator's default provider (Settings → AI providers)
 *   3. first available keyed provider (gemini → openrouter)
 *   4. deterministic fallback (UnavailableProvider → heuristic result)
 *
 * With zero configuration every provider is unreachable, so agents use their
 * deterministic fallbacks and the UI says so — never surprise network calls.
 */
import { z } from "zod";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { aiProviderConfigs } from "@/db/schema";
import type { AIProviderId } from "@/lib/schemas";
import {
  GeminiProvider,
  OpenRouterProvider,
  PollinationsProvider,
  UnavailableProvider,
  type AIProvider,
} from "./provider";

export interface ProviderDefinition {
  id: AIProviderId;
  label: string;
  description: string;
  needsKey: boolean;
  envKey?: string;
  envModelKey?: string;
  defaultModel: string;
  defaultBaseUrl?: string;
  supportsVision: boolean;
  suggestedModels: string[];
  docsUrl: string;
}

export const PROVIDER_DEFS: ProviderDefinition[] = [
  {
    id: "gemini",
    label: "Google Gemini",
    description: "Native JSON mode with vision. Primary provider. Key from Google AI Studio.",
    needsKey: true,
    envKey: "GEMINI_API_KEY",
    envModelKey: "GEMINI_MODEL",
    defaultModel: "gemini-2.5-flash",
    supportsVision: true,
    suggestedModels: ["gemini-2.5-flash", "gemini-2.5-pro", "gemini-2.0-flash"],
    docsUrl: "https://aistudio.google.com/apikey",
  },
  {
    id: "openrouter",
    label: "OpenRouter",
    description: "One key for hundreds of models (OpenAI, Anthropic, Google, Meta…). OpenAI-compatible chat API.",
    needsKey: true,
    envKey: "OPENROUTER_API_KEY",
    envModelKey: "OPENROUTER_MODEL",
    defaultModel: "openai/gpt-4o-mini",
    defaultBaseUrl: "https://openrouter.ai/api/v1",
    supportsVision: true,
    suggestedModels: [
      "openai/gpt-4o-mini",
      "openai/gpt-4o",
      "anthropic/claude-3.5-sonnet",
      "google/gemini-2.0-flash-001",
      "meta-llama/llama-3.2-11b-vision-instruct",
    ],
    docsUrl: "https://openrouter.ai/keys",
  },
  {
    id: "pollinations",
    label: "Pollinations",
    description:
      "Keyless OpenAI-compatible text/vision API (poolshot-compatible base URL). No signup needed; optional key unlocks higher tiers.",
    needsKey: false,
    envKey: "POLLINATIONS_API_KEY",
    envModelKey: "POLLINATIONS_MODEL",
    defaultModel: "openai",
    defaultBaseUrl: "https://text.pollinations.ai/openai",
    supportsVision: true,
    suggestedModels: ["openai", "mistral", "claude", "gemini"],
    docsUrl: "https://github.com/pollinations/pollinations/blob/master/APIDOCS.md",
  },
];

export function getProviderDef(id: string): ProviderDefinition | undefined {
  return PROVIDER_DEFS.find((d) => d.id === id);
}

export interface ProviderView {
  id: AIProviderId;
  label: string;
  description: string;
  enabled: boolean;
  isDefault: boolean;
  model: string;
  baseUrl: string | null;
  hasKey: boolean;
  keySource: "db" | "env" | "none";
  keyFingerprint: string | null;
  available: boolean;
  supportsVision: boolean;
  suggestedModels: string[];
  docsUrl: string;
}

function fingerprint(key: string): string {
  if (key.length <= 8) return "••••";
  return `••••${key.slice(-4)}`;
}

function envKeyFor(def: ProviderDefinition): string | undefined {
  if (!def.envKey) return undefined;
  if (def.id === "gemini") {
    return (
      process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || process.env.GOOGLE_GENAI_API_KEY || undefined
    );
  }
  return process.env[def.envKey] || undefined;
}

function envModelFor(def: ProviderDefinition): string | undefined {
  if (!def.envModelKey) return undefined;
  return process.env[def.envModelKey] || undefined;
}

export async function ensureProviderConfigs(): Promise<void> {
  const rows = await db.select().from(aiProviderConfigs);
  const have = new Set(rows.map((r) => r.providerId));
  const missing = PROVIDER_DEFS.filter((d) => !have.has(d.id));
  if (!missing.length) return;
  const anyDefault = rows.some((r) => r.isDefault);
  await db.insert(aiProviderConfigs).values(
    missing.map((d, i) => ({
      providerId: d.id,
      enabled: true,
      isDefault: !anyDefault && i === 0 && rows.length === 0,
      model: envModelFor(d) ?? d.defaultModel,
      baseUrl: d.defaultBaseUrl ?? null,
      apiKey: null,
      options: {},
    })),
  );
}

export async function listProviders(): Promise<ProviderView[]> {
  await ensureProviderConfigs();
  const rows = await db.select().from(aiProviderConfigs);
  const map = new Map(rows.map((r) => [r.providerId, r]));
  return PROVIDER_DEFS.map((def) => {
    const row = map.get(def.id);
    const dbKey = row?.apiKey || undefined;
    const key = dbKey ?? envKeyFor(def);
    const model = row?.model ?? envModelFor(def) ?? def.defaultModel;
    const enabled = row?.enabled ?? true;
    return {
      id: def.id,
      label: def.label,
      description: def.description,
      enabled,
      isDefault: row?.isDefault ?? false,
      model,
      baseUrl: row?.baseUrl ?? def.defaultBaseUrl ?? null,
      hasKey: Boolean(key),
      keySource: dbKey ? "db" : envKeyFor(def) ? "env" : "none",
      keyFingerprint: key ? fingerprint(key) : null,
      available: enabled && (def.needsKey ? Boolean(key) : true),
      supportsVision: def.supportsVision,
      suggestedModels: def.suggestedModels,
      docsUrl: def.docsUrl,
    };
  });
}

export async function saveProviderConfig(patch: {
  providerId: AIProviderId;
  apiKey?: string;
  model?: string;
  baseUrl?: string | null;
  enabled?: boolean;
}): Promise<ProviderView> {
  await ensureProviderConfigs();
  const def = getProviderDef(patch.providerId);
  if (!def) throw new Error("Unknown provider");
  const update: Record<string, unknown> = { updatedAt: new Date() };
  // apiKey: undefined = keep, "" = clear, value = set.
  if (patch.apiKey !== undefined) update.apiKey = patch.apiKey === "" ? null : patch.apiKey;
  if (patch.model !== undefined) update.model = patch.model;
  if (patch.baseUrl !== undefined) update.baseUrl = patch.baseUrl;
  if (patch.enabled !== undefined) update.enabled = patch.enabled;
  await db.update(aiProviderConfigs).set(update).where(eq(aiProviderConfigs.providerId, patch.providerId));
  const views = await listProviders();
  const view = views.find((v) => v.id === patch.providerId);
  if (!view) throw new Error("Provider not found");
  return view;
}

export async function setDefaultProvider(providerId: AIProviderId): Promise<void> {
  await ensureProviderConfigs();
  if (!getProviderDef(providerId)) throw new Error("Unknown provider");
  const rows = await db.select().from(aiProviderConfigs);
  for (const row of rows) {
    await db
      .update(aiProviderConfigs)
      .set({ isDefault: row.providerId === providerId, updatedAt: new Date() })
      .where(eq(aiProviderConfigs.providerId, row.providerId));
  }
}

function buildInstance(view: ProviderView, key: string | undefined): AIProvider {
  switch (view.id) {
    case "gemini":
      return new GeminiProvider(key ?? "", view.model);
    case "openrouter":
      return new OpenRouterProvider(key ?? "", view.model, view.baseUrl ?? undefined);
    case "pollinations":
      return new PollinationsProvider(view.model, view.baseUrl ?? undefined, key);
  }
}

/** Resolve the provider an agent should use right now. */
export async function resolveAIProvider(preferredId?: string | null): Promise<{
  provider: AIProvider;
  resolvedId: AIProviderId | "none";
  model: string;
}> {
  const views = await listProviders();
  const keyFor = (v: ProviderView): string | undefined => {
    if (v.keySource === "db") return undefined; // loaded below
    const def = getProviderDef(v.id);
    return def ? envKeyFor(def) : undefined;
  };

  const candidates: ProviderView[] = [];
  if (preferredId) {
    const v = views.find((p) => p.id === preferredId && p.available);
    if (v) candidates.push(v);
  }
  const def = views.find((p) => p.isDefault && p.available);
  if (def && !candidates.includes(def)) candidates.push(def);
  for (const v of views) {
    if (v.available && getProviderDef(v.id)?.needsKey && !candidates.includes(v)) candidates.push(v);
  }
  // Keyless providers only via explicit preference or default (handled above).

  const chosen = candidates[0];
  if (!chosen) {
    return { provider: new UnavailableProvider(), resolvedId: "none", model: "none" };
  }

  let key = keyFor(chosen);
  if (chosen.keySource === "db") {
    const [row] = await db
      .select({ apiKey: aiProviderConfigs.apiKey })
      .from(aiProviderConfigs)
      .where(eq(aiProviderConfigs.providerId, chosen.id))
      .limit(1);
    key = row?.apiKey ?? undefined;
  }
  return { provider: buildInstance(chosen, key), resolvedId: chosen.id, model: chosen.model };
}

export interface AIStatus {
  available: boolean;
  provider: AIProviderId | "none";
  model: string;
  providers: ProviderView[];
}

/** Full status for studio chrome (replaces the old sync aiStatus). */
export async function getAIStatus(): Promise<AIStatus> {
  const providers = await listProviders();
  const { resolvedId, model } = await resolveAIProvider();
  return { available: resolvedId !== "none", provider: resolvedId, model, providers };
}

const TestSchema = z.object({ ok: z.boolean(), echo: z.string() });

/** Live round-trip check used by the "Test" button in Settings. */
export async function testProvider(
  providerId: AIProviderId,
): Promise<{ ok: boolean; provider: string; model: string; latencyMs: number; issues?: string[] }> {
  const views = await listProviders();
  const view = views.find((v) => v.id === providerId);
  if (!view) throw new Error("Unknown provider");
  if (!view.available) {
    return {
      ok: false,
      provider: providerId,
      model: view.model,
      latencyMs: 0,
      issues: [view.enabled ? "No API key configured for this provider." : "Provider is disabled."],
    };
  }
  let key: string | undefined;
  if (view.keySource === "db") {
    const [row] = await db
      .select({ apiKey: aiProviderConfigs.apiKey })
      .from(aiProviderConfigs)
      .where(eq(aiProviderConfigs.providerId, providerId))
      .limit(1);
    key = row?.apiKey ?? undefined;
  } else {
    const def = getProviderDef(providerId);
    key = def ? envKeyFor(def) : undefined;
  }
  const started = Date.now();
  const result = await buildInstance(view, key).generateStructured({
    agent: "ProviderTest",
    operation: "test",
    schema: TestSchema,
    systemInstruction: "You are a connectivity probe. Answer exactly what is asked.",
    prompt: 'Reply with {"ok": true, "echo": "wedding-studio"}.',
    contract: 'Schema: { "ok": boolean, "echo": string }',
  });
  return {
    ok: result.ok,
    provider: providerId,
    model: view.model,
    latencyMs: Date.now() - started,
    issues: result.ok ? undefined : result.issues,
  };
}

/** Public model catalogues (used by the model picker, best-effort). */
export async function listRemoteModels(providerId: AIProviderId): Promise<string[]> {
  if (providerId === "openrouter") {
    const res = await fetch("https://openrouter.ai/api/v1/models", { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`OpenRouter HTTP ${res.status}`);
    const json = (await res.json()) as { data?: { id?: string }[] };
    return (json.data ?? []).map((m) => m.id ?? "").filter(Boolean).slice(0, 200);
  }
  if (providerId === "pollinations") {
    const res = await fetch("https://text.pollinations.ai/models", { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`Pollinations HTTP ${res.status}`);
    const json = (await res.json()) as unknown;
    if (Array.isArray(json)) {
      return json
        .map((m) => (typeof m === "string" ? m : (m as { id?: string; name?: string }).id ?? (m as { name?: string }).name ?? ""))
        .filter(Boolean)
        .slice(0, 200);
    }
    return [];
  }
  return getProviderDef("gemini")?.suggestedModels ?? [];
}
