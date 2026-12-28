import { NextRequest, NextResponse } from "next/server";
import { isUlulePlacement, MEASURE_COOKIE, recordUluleClick } from "@/lib/campaign/analytics";
import { hydrateDocuments } from "@/lib/persist/file-store";
import { enforceRateLimit, readJsonLimited } from "@/lib/security/api-guard";

export async function POST(request: NextRequest) {
  const limited = enforceRateLimit(request, { key: "ulule-click", limit: 30 });
  if (limited) return limited;

  if (request.cookies.get(MEASURE_COOKIE)?.value !== "1") {
    return NextResponse.json({ ok: false, message: "Mesure non consentie." }, { status: 403 });
  }

  const parsed = await readJsonLimited<{ placement?: string }>(request, 2_000);
  if (!parsed.ok) return parsed.response;
  const placement = parsed.body.placement ?? "";
  if (!isUlulePlacement(placement)) {
    return NextResponse.json({ ok: false, message: "Emplacement inconnu." }, { status: 400 });
  }

  await hydrateDocuments();
  await recordUluleClick(placement);
  return NextResponse.json({ ok: true });
}
