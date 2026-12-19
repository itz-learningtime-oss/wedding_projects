/**
 * AI provider abstraction (spec §58) + structured-output discipline (§39).
 *
 * Three interchangeable providers implement the same `AIProvider` interface:
 *   - gemini       → Google Gemini via @google/genai (native JSON mode, vision)
 *   - openrouter   → OpenRouter chat completions (OpenAI-compatible, vision)
 *   - pollinations → Pollinations.ai OpenAI-compatible endpoint (keyless, vision)
 *
 * The platform remains fully usable when no model is reachable: every agent
 * has a deterministic fallback and the UI is told which path produced a result.
 * API keys live server-side only — never in the browser bundle.
 */
import type { z } from "zod";
import { db } from "@/db";
import { aiUsage } from "@/db/schema";
import { validate } from "@/lib/schemas";

export interface StructuredRequest<T> {
  agent: string;
  operation: string;
  schema: z.ZodType<T>;
  systemInstruction: string;
  prompt: string;
  /** Human-readable JSON contract appended to the prompt. */
  contract: string;
  images?: { mimeType: string; data: string }[];
  projectId?: string | null;
}

export interface StructuredResult<T> {
  ok: boolean;
  data?: T;
  provider: string;
  model: string;
  issues?: string[];
}

export interface AIProvider {
  readonly id: string;
  readonly model: string;
  readonly available: boolean;
  generateStructured<T>(req: StructuredRequest<T>): Promise<StructuredResult<T>>;
}

/* ------------------------------ shared helpers ----------------------------- */

export function stripFence(text: string): string {
  const trimmed = text.trim();
  if (trimmed.startsWith("```")) {
    return trimmed.replace(/^```[a-zA-Z]*\n?/, "").replace(/```$/, "").trim();
  }
  return trimmed;
}

function parseJsonText<T>(text: string, schema: z.ZodType<T>): { data?: T; issues?: string[] } {
  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(stripFence(text));
  } catch {
    // Last resort: extract the largest {...} or [...] block.
    const match = stripFence(text).match(/(\{[\s\S]*\}|\[[\s\S]*\])/);
    if (!match) return { issues: ["Model returned non-JSON output"] };
    try {
      parsedJson = JSON.parse(match[1]);
    } catch {
      return { issues: ["Model returned non-JSON output"] };
    }
  }
  const result = validate(schema, parsedJson);
  if (result.ok) return { data: result.data };
  return { issues: result.issues };
}

type ChatMessage = {
  role: "system" | "user";
  content:
    | string
    | (
        | { type: "text"; text: string }
        | { type: "image_url"; image_url: { url: string } }
      )[];
};

/**
 * Shared OpenAI-compatible chat completion with a controlled repair pass
 * (spec §39.1): validate → retry once with the validation issues → give up.
 */
async function openAiChatStructured<T>(params: {
  providerId: string;
  model: string;
  url: string;
  headers: Record<string, string>;
  req: StructuredRequest<T>;
  /** OpenRouter honours response_format; Pollinations ignores it. */
  jsonMode: boolean;
  timeoutMs?: number;
}): Promise<StructuredResult<T>> {
  const { providerId, model, url, headers, req } = params;
  const userParts: ChatMessage["content"] = [
    { type: "text", text: `${req.prompt}\n\nRespond with JSON only.\n${req.contract}` },
  ];
  if (Array.isArray(userParts)) {
    for (const img of req.images ?? []) {
      userParts.push({
        type: "image_url",
        image_url: { url: `data:${img.mimeType};base64,${img.data}` },
      });
    }
  }
  const baseMessages: ChatMessage[] = [
    { role: "system", content: `${req.systemInstruction}\n\nRespond with JSON only. No markdown fences, no commentary.` },
    { role: "user", content: userParts },
  ];

  const call = async (messages: ChatMessage[]): Promise<string> => {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.7,
        ...(params.jsonMode ? { response_format: { type: "json_object" } } : {}),
      }),
      signal: AbortSignal.timeout(params.timeoutMs ?? 90000),
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`${providerId} HTTP ${res.status}: ${text.slice(0, 300) || res.statusText}`);
    }
    const json = (await res.json()) as {
      choices?: { message?: { content?: string | { text?: string }[] } }[];
    };
    const content = json.choices?.[0]?.message?.content;
    if (!content) throw new Error(`${providerId} returned an empty response`);
    return typeof content === "string" ? content : content.map((p) => p.text ?? "").join("");
  };

  try {
    const first = await call(baseMessages);
    const parsed = parseJsonText(first, req.schema);
    if (parsed.data !== undefined) return { ok: true, data: parsed.data, provider: providerId, model };
    const repaired = await call([
      ...baseMessages,
      { role: "user", content: `Your previous answer failed validation: ${(parsed.issues ?? []).join("; ")}. Return corrected JSON only.` },
    ]);
    const second = parseJsonText(repaired, req.schema);
    if (second.data !== undefined) return { ok: true, data: second.data, provider: providerId, model };
    return { ok: false, provider: providerId, model, issues: second.issues };
  } catch (error) {
    return {
      ok: false,
      provider: providerId,
      model,
      issues: [error instanceof Error ? error.message : "AI request failed"],
    };
  }
}

/* ------------------------------- providers --------------------------------- */

/** Used when no provider is reachable. Always reports failure. */
export class UnavailableProvider implements AIProvider {
  readonly id = "none";
  readonly model = "none";
  readonly available = false;
  async generateStructured<T>(req: StructuredRequest<T>): Promise<StructuredResult<T>> {
    return {
      ok: false,
      provider: this.id,
      model: this.model,
      issues: [`No AI provider configured — ${req.agent} used its deterministic fallback.`],
    };
  }
}

export class GeminiProvider implements AIProvider {
  readonly id = "gemini";
  readonly model: string;
  readonly available = true;
  private apiKey: string;

  constructor(apiKey: string, model: string) {
    this.apiKey = apiKey;
    this.model = model;
  }

  async generateStructured<T>(req: StructuredRequest<T>): Promise<StructuredResult<T>> {
    const { GoogleGenAI } = await import("@google/genai");
    const ai = new GoogleGenAI({ apiKey: this.apiKey });
    const parts: Record<string, unknown>[] = [{ text: `${req.prompt}\n\nRespond with JSON only.\n${req.contract}` }];
    for (const img of req.images ?? []) {
      parts.push({ inlineData: { mimeType: img.mimeType, data: img.data } });
    }

    const attempt = async (extra?: string): Promise<StructuredResult<T>> => {
      const response = await ai.models.generateContent({
        model: this.model,
        contents: [{ role: "user", parts: extra ? [...parts, { text: extra }] : parts }],
        config: {
          systemInstruction: req.systemInstruction,
          responseMimeType: "application/json",
          temperature: 0.7,
        },
      });
      const parsed = parseJsonText(response.text ?? "", req.schema);
      if (parsed.data !== undefined) return { ok: true, data: parsed.data, provider: this.id, model: this.model };
      return { ok: false, provider: this.id, model: this.model, issues: parsed.issues };
    };

    try {
      const first = await attempt();
      if (first.ok) return first;
      const repaired = await attempt(
        `Your previous answer failed validation: ${(first.issues ?? []).join("; ")}. Return corrected JSON only.`,
      );
      return repaired;
    } catch (error) {
      return {
        ok: false,
        provider: this.id,
        model: this.model,
        issues: [error instanceof Error ? error.message : "AI request failed"],
      };
    }
  }
}

export class OpenRouterProvider implements AIProvider {
  readonly id = "openrouter";
  readonly model: string;
  readonly available = true;
  private apiKey: string;
  private baseUrl: string;

  constructor(apiKey: string, model: string, baseUrl = "https://openrouter.ai/api/v1") {
    this.apiKey = apiKey;
    this.model = model;
    this.baseUrl = baseUrl.replace(/\/$/, "");
  }

  async generateStructured<T>(req: StructuredRequest<T>): Promise<StructuredResult<T>> {
    return openAiChatStructured({
      providerId: this.id,
      model: this.model,
      url: `${this.baseUrl}/chat/completions`,
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL ?? "http://127.0.0.1:3000",
        "X-Title": "Wedding Experience Studio",
      },
      req,
      jsonMode: true,
    });
  }
}

export class PollinationsProvider implements AIProvider {
  readonly id = "pollinations";
  readonly model: string;
  readonly available = true;
  private apiKey?: string;
  private endpoint: string;

  constructor(model: string, endpoint = "https://gen.pollinations.ai/v1", apiKey?: string) {
    this.model = model;
    this.endpoint = endpoint;
    this.apiKey = apiKey;
  }

  async generateStructured<T>(req: StructuredRequest<T>): Promise<StructuredResult<T>> {
    const base = this.endpoint.replace(/\/$/, "");
    // Legacy base URLs stored as the full /openai path keep working as-is.
    const url = base.endsWith("/openai") ? base : `${base}/chat/completions`;
    return openAiChatStructured({
      providerId: this.id,
      model: this.model,
      url,
      headers: this.apiKey ? { Authorization: `Bearer ${this.apiKey}` } : {},
      req,
      jsonMode: false,
      timeoutMs: 120000,
    });
  }
}

/* ------------------------- legacy sync accessors --------------------------- */
/* Kept for backwards compatibility. New code uses resolveAIProvider() in
   ./manager, which honours the stored provider configuration. */

let cached: AIProvider | null = null;

/** @deprecated Use `resolveAIProvider()` from `./manager` instead. */
export function getAIProvider(): AIProvider {
  if (cached) return cached;
  const key = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || process.env.GOOGLE_GENAI_API_KEY;
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  cached = key ? new GeminiProvider(key, model) : new UnavailableProvider();
  return cached;
}

/** @deprecated Use `getAIStatus()` from `./manager` instead. */
export function aiStatus(): { available: boolean; provider: string; model: string } {
  const p = getAIProvider();
  return { available: p.available, provider: p.id, model: p.model };
}

/** Cost tracking (spec §104). */
export async function recordUsage(params: {
  projectId: string | null;
  agent: string;
  operation: string;
  provider: string;
  model: string;
  succeeded: boolean;
  cached?: boolean;
  requestCount?: number;
  estimatedUnits?: number;
}): Promise<void> {
  try {
    await db.insert(aiUsage).values({
      projectId: params.projectId,
      agent: params.agent,
      operation: params.operation,
      provider: params.provider,
      model: params.model,
      succeeded: params.succeeded,
      cached: params.cached ?? false,
      requestCount: params.requestCount ?? 1,
      estimatedUnits: params.estimatedUnits ?? 0,
    });
  } catch {
    /* usage tracking must never break a workflow */
  }
}
