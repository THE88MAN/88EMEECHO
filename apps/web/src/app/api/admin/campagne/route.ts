import { NextRequest, NextResponse } from "next/server";
import { readUluleClicks } from "@/lib/campaign/analytics";
import { campaignSaveError, getCampaignSettings, saveCampaignSettings } from "@/lib/campaign/settings";
import { hydrateDocuments } from "@/lib/persist/file-store";
import { readJsonLimited, requireApiViewer } from "@/lib/security/api-guard";

export async function GET(request: NextRequest) {
  const auth = await requireApiViewer(request);
  if (auth instanceof Response) return auth;
  await hydrateDocuments();
  return NextResponse.json({
    settings: getCampaignSettings(),
    clicks: readUluleClicks(),
  });
}

export async function POST(request: NextRequest) {
  await hydrateDocuments();
  const auth = await requireApiViewer(request);
  if (auth instanceof Response) return auth;
  const parsed = await readJsonLimited<Record<string, unknown>>(request, 40_000);
  if (!parsed.ok) return parsed.response;
  const error = campaignSaveError(parsed.body);
  if (error) {
    return NextResponse.json({ ok: false, message: error }, { status: 400 });
  }
  const settings = await saveCampaignSettings(parsed.body);
  return NextResponse.json({ ok: true, settings });
}
