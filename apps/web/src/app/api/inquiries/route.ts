import { NextRequest, NextResponse } from "next/server";
import { addInquiry, type InquiryKind } from "@/lib/inquiries/store";
import { enforceRateLimit, readJsonLimited } from "@/lib/security/api-guard";
import { hydrateDocuments } from "@/lib/persist/file-store";

const KINDS: InquiryKind[] = [
  "partenaire",
  "temoignage",
  "piste",
  "contact",
  "soutien",
];

export async function POST(request: NextRequest) {
  await hydrateDocuments();
  const limited = enforceRateLimit(request, { key: "inquiries", limit: 12 });
  if (limited) return limited;

  const parsed = await readJsonLimited<{
    kind?: InquiryKind;
    name?: string;
    email?: string;
    message?: string;
  }>(request);
  if (!parsed.ok) return parsed.response;

  const { kind, name, email, message } = parsed.body;
  if (!kind || !KINDS.includes(kind) || !name?.trim() || !email?.trim() || !message?.trim()) {
    return NextResponse.json(
      { ok: false, message: "Tous les champs sont requis." },
      { status: 400 },
    );
  }

  await addInquiry({
    kind,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    message: message.trim(),
  });

  return NextResponse.json({
    ok: true,
    message:
      "Message enregistré pour la rédaction. Aucun e-mail automatique n’est envoyé.",
  });
}
