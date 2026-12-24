import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  adminPasswordConfigured,
  passwordMatches,
  signAdminSession,
} from "@/lib/admin/auth";
import { enforceRateLimit, readJsonLimited } from "@/lib/security/api-guard";

export async function POST(request: NextRequest) {
  const limited = enforceRateLimit(request, { key: "admin-login", limit: 8 });
  if (limited) return limited;

  if (!adminPasswordConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Administration verrouillée : aucun mot de passe n’est configuré.",
      },
      { status: 503 },
    );
  }

  const parsed = await readJsonLimited<{ password?: string }>(request);
  if (!parsed.ok) return parsed.response;
  if (!parsed.body.password || !passwordMatches(parsed.body.password)) {
    return NextResponse.json(
      { ok: false, message: "Identifiants refusés." },
      { status: 401 },
    );
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, await signAdminSession(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return res;
}
