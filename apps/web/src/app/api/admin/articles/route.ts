import { NextRequest, NextResponse } from "next/server";
import {
  changeArticleStatus,
  deleteArticle,
  getArticleBySlug,
  listAllArticlesForAdmin,
  setHomepageConfig,
  upsertArticle,
} from "@/lib/cms";
import type { CmsArticle, ContentLabel, PublicationStatus, RubricSlug } from "@/lib/cms/types";
import { requireApiViewer, readJsonLimited } from "@/lib/security/api-guard";
import { hydrateDocuments } from "@/lib/persist/file-store";

export async function GET(request: NextRequest) {
  const auth = await requireApiViewer(request);
  if (auth instanceof Response) return auth;
  await hydrateDocuments();
  return NextResponse.json({ articles: listAllArticlesForAdmin() });
}

export async function POST(request: NextRequest) {
  await hydrateDocuments();
  const auth = await requireApiViewer(request);
  if (auth instanceof Response) return auth;
  const parsed = await readJsonLimited<{
    action?: "create" | "update" | "delete" | "status" | "une";
    article?: Partial<CmsArticle> & { id?: string };
    id?: string;
    status?: PublicationStatus;
    uneArticleId?: string;
  }>(request, 80_000);
  if (!parsed.ok) return parsed.response;
  const body = parsed.body;

  if (body.action === "delete" && body.id) {
    return NextResponse.json({ ok: await deleteArticle(body.id) });
  }
  if (body.action === "status" && body.id && body.status) {
    const article = await changeArticleStatus(body.id, body.status);
    return NextResponse.json({ ok: Boolean(article), article });
  }
  if (body.action === "une" && body.uneArticleId) {
    await setHomepageConfig({ uneArticleId: body.uneArticleId });
    return NextResponse.json({ ok: true });
  }

  const incoming = body.article;
  if (!incoming?.title || !incoming.slug) {
    return NextResponse.json({ ok: false, message: "Titre et slug requis." }, { status: 400 });
  }
  if (getArticleBySlug(incoming.slug) && body.action === "create") {
    return NextResponse.json({ ok: false, message: "Slug déjà utilisé." }, { status: 409 });
  }

  const now = new Date().toISOString();
  const article: CmsArticle = {
    id: incoming.id ?? `art-${Date.now()}`,
    slug: incoming.slug,
    title: incoming.title,
    dek: incoming.dek ?? "",
    body: incoming.body ?? "",
    rubricSlug: (incoming.rubricSlug ?? "histoire") as RubricSlug,
    status: (incoming.status ?? "BROUILLON") as PublicationStatus,
    contentLabel: (incoming.contentLabel ?? "hypothese_documentaire") as ContentLabel,
    readingTimeMin: incoming.readingTimeMin ?? 5,
    authorName: incoming.authorName ?? "Rédaction",
    sourceIds: incoming.sourceIds ?? [],
    publishedAt: incoming.publishedAt ?? null,
    updatedAt: now,
    scheduledAt: incoming.scheduledAt ?? null,
    une: incoming.une ?? false,
    youtubeId: incoming.youtubeId ?? null,
    isDemo: false,
  };
  await upsertArticle(article);
  return NextResponse.json({ ok: true, article });
}
