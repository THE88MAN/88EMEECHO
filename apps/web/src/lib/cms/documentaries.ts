/**
 * Catalogue documentaire dérivé des contenus déjà présents.
 * Aucun identifiant YouTube n’est inventé : youtubeId reste null
 * tant qu’un lien réel n’existe pas dans le projet.
 */

import { listStoreArticles, listStoreDossiers } from "./store";
import type { CmsArticle } from "./types";

export type Documentary = {
  id: string;
  slug: string;
  title: string;
  synopsis: string;
  publishedAt: string | null;
  updatedAt: string;
  youtubeId: string | null;
  season: string | null;
  episode: string | null;
  theme: string;
  country: string | null;
  period: string | null;
  sourceIds: string[];
  articleSlug: string | null;
  relatedSlugs: string[];
};

function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function fromArticle(article: CmsArticle): Documentary {
  return {
    id: `doc-${article.id}`,
    slug: article.slug,
    title: article.title,
    synopsis: article.dek,
    publishedAt: article.publishedAt,
    updatedAt: article.updatedAt,
    youtubeId: article.youtubeId ?? null,
    season: null,
    episode: null,
    theme: "Documentaires",
    country: null,
    period: null,
    sourceIds: article.sourceIds,
    articleSlug: article.slug,
    relatedSlugs: [],
  };
}

export function listDocumentaries(): Documentary[] {
  const fromCms = listStoreArticles()
    .filter(
      (a) =>
        a.rubricSlug === "documentaires" &&
        a.status === "PUBLIE" &&
        !a.isDemo,
    )
    .map(fromArticle);

  const extras: Documentary[] = [];
  for (const dossier of listStoreDossiers()) {
    if (dossier.status !== "PUBLIE" || dossier.isDemo) continue;
    for (const title of dossier.videoTitles) {
      const slug = slugify(title);
      if (fromCms.some((d) => d.slug === slug) || extras.some((d) => d.slug === slug)) {
        continue;
      }
      extras.push({
        id: `doc-${dossier.id}-${slug}`,
        slug,
        title,
        synopsis: dossier.summary,
        publishedAt: dossier.publishedAt,
        updatedAt: dossier.publishedAt ?? new Date().toISOString(),
        youtubeId: null,
        season: null,
        episode: null,
        theme: "Archives",
        country: null,
        period: null,
        sourceIds: dossier.sourceIds,
        articleSlug: null,
        relatedSlugs: dossier.articleIds,
      });
    }
  }

  return [...fromCms, ...extras];
}

export function getDocumentaryBySlug(slug: string): Documentary | undefined {
  return listDocumentaries().find((d) => d.slug === slug);
}

export function filterDocumentaries(opts: {
  theme?: string;
  country?: string;
  period?: string;
}): Documentary[] {
  return listDocumentaries().filter((d) => {
    if (opts.theme && d.theme.toLowerCase() !== opts.theme.toLowerCase()) {
      return false;
    }
    if (opts.country && d.country !== opts.country) return false;
    if (opts.period && d.period !== opts.period) return false;
    return true;
  });
}
