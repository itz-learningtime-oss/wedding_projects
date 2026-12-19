import { NextResponse } from "next/server";
import type { z } from "zod";
import { validate } from "./schemas";

export function ok<T>(data: T, init?: number): NextResponse {
  return NextResponse.json({ ok: true, data }, { status: init ?? 200 });
}

export function fail(message: string, status = 400, issues?: string[]): NextResponse {
  return NextResponse.json({ ok: false, error: message, issues }, { status });
}

export async function guard(fn: () => Promise<NextResponse>): Promise<NextResponse> {
  try {
    return await fn();
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected server error";
    return fail(message, 500);
  }
}

export async function parseBody<T>(request: Request, schema: z.ZodType<T>): Promise<{ data?: T; response?: NextResponse }> {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return { response: fail("Request body must be valid JSON") };
  }
  const result = validate(schema, raw);
  if (!result.ok) return { response: fail("Validation failed", 422, result.issues) };
  return { data: result.data as T };
}
