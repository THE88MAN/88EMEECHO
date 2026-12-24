import { NextRequest, NextResponse } from "next/server";
import {
  confirmSubscriber,
  subscribeNewsletter,
  unsubscribeByEmail,
} from "@/lib/distribution";
import {
  enforceRateLimit,
  readJsonLimited,
  requireApiViewer,
} from "@/lib/security/api-guard";
import { hydrateDocuments } from "@/lib/persist/file-store";

export async function POST(request: NextRequest) {
  await hydrateDocuments();
  const limited = enforceRateLimit(request, { key: "newsletter", limit: 20 });
  if (limited) return limited;

  const parsed = await readJsonLimited<{
    action?: "subscribe" | "confirm" | "unsubscribe";
    email?: string;
    source?: string;
    id?: string;
  }>(request);
  if (!parsed.ok) return parsed.response;

  const body = parsed.body;
  const action = body.action ?? "subscribe";

  if (action === "subscribe") {
    if (!body.email) {
      return NextResponse.json({ ok: false, message: "E-mail requis" }, { status: 400 });
    }
    return NextResponse.json(
      await subscribeNewsletter(body.email, body.source ?? "api"),
    );
  }
  if (action === "confirm" || action === "unsubscribe") {
    const auth = await requireApiViewer(request);
    if (auth instanceof Response) return auth;
  }
  if (action === "confirm") {
    if (!body.id) {
      return NextResponse.json({ ok: false, message: "id requis" }, { status: 400 });
    }
    return NextResponse.json(await confirmSubscriber(body.id));
  }
  if (action === "unsubscribe") {
    if (!body.email) {
      return NextResponse.json({ ok: false, message: "E-mail requis" }, { status: 400 });
    }
    return NextResponse.json(await unsubscribeByEmail(body.email));
  }

  return NextResponse.json({ ok: false, message: "Action inconnue" }, { status: 400 });
}
