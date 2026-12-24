/**
 * Session admin — mot de passe et contrôle des requêtes API.
 * Aucun secret n’est exposé au public.
 */

import { timingSafeEqual } from "crypto";
import type { NextRequest } from "next/server";
import { ADMIN_COOKIE, verifyAdminSession } from "./session";

export { ADMIN_COOKIE, signAdminSession, verifyAdminSession } from "./session";

export function adminPasswordConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD);
}

export function expectedAdminPassword(): string | null {
  return process.env.ADMIN_PASSWORD ?? null;
}

export async function isAdminRequest(request: NextRequest): Promise<boolean> {
  const bearer = request.headers.get("authorization");
  const apiSecret = process.env.ADMIN_API_SECRET;
  if (apiSecret && bearer === `Bearer ${apiSecret}`) return true;
  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  return verifyAdminSession(token);
}

export function passwordMatches(input: string): boolean {
  const expected = expectedAdminPassword();
  if (!expected) return false;
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
