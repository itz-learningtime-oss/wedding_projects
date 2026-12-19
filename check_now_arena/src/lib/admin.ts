import { cookies } from "next/headers";

export const ADMIN_COOKIE = "ea_admin";
export const DEFAULT_PASSWORD = "everafter";

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || DEFAULT_PASSWORD;
}

/** Read-only helper for server components/layouts. */
export async function isAdminAuthed(): Promise<boolean> {
  const store = await cookies();
  return store.get(ADMIN_COOKIE)?.value === "1";
}
