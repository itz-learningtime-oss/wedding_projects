import { randomBytes } from "node:crypto";

export function createToken(length = 24): string {
  return randomBytes(length).toString("base64url");
}
