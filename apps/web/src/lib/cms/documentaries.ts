/**
 * Catalogue documentaire.
 * Les productions du 88ème Écho n’apparaissent que si le lien YouTube
 * a été vérifié. Les documentaires recommandés restent dans une liste séparée.
 */

import { originalDocs, recommendedDocs } from "./launch-av";
import { listStoreArticles, listStoreDossiers } from "./store";
import type { CmsArticle, GeoRegion } from "./types";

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
  region: GeoRegion | null;
  coverSrc: string | null;
  coverCredit: string | null;
  coverSourceUrl: string | null;
  recommended: boolean;
  director: string | null;
  year: number | null;
  legalWatchUrl: string | null;
  referenceUrl: string | null;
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
    country: article.country ?? null,
    period: null,
    sourceIds: article.sourceIds,
    articleSlug: article.slug,
    relatedSlugs: [],
    region: article.region ?? null,
    coverSrc: article.coverSrc ?? null,
    coverCredit: article.coverCredit ?? null,
    coverSourceUrl: article.coverSourceUrl ?? null,
    recommended: false,
    director: null,
    year: null,
    legalWatchUrl: null,
    referenceUrl: null,
  };
}

export function listOriginalDocumentaries(): Documentary[] {
  return originalDocs.map((doc) => ({
    id: `orig-${doc.youtubeId}`,
    slug: doc.slug,
    title: doc.title,
    synopsis: doc.synopsis,
    publishedAt: null,
    updatedAt: "2026-12-24T04:00:00Z",
    youtubeId: doc.youtubeId,
    season: null,
    episode: null,
    theme: doc.theme,
    country: doc.country,
    period: null,
    sourceIds: ["src-youtube-88"],
    articleSlug: null,
    relatedSlugs: [],
    region: doc.region,
    coverSrc: `/media/docs/${doc.youtubeId}.jpg`,
    coverCredit: "Miniature officielle YouTube · Le 88 ème écho",
    coverSourceUrl: `https://www.youtube.com/watch?v=${doc.youtubeId}`,
    recommended: false,
    director: "Le 88ème Écho",
    year: null,
    legalWatchUrl: `https://www.youtube.com/watch?v=${doc.youtubeId}`,
    referenceUrl: `https://www.youtube.com/watch?v=${doc.youtubeId}`,
  }));
}

export function listRecommendedDocumentaries(): Documentary[] {
  return recommendedDocs.map((doc) => ({
    id: `reco-${doc.slug}`,
    slug: doc.slug,
    title: doc.originalTitle,
    synopsis: doc.synopsis,
    publishedAt: null,
    updatedAt: "2026-12-24T04:00:00Z",
    youtubeId: null,
    season: null,
    episode: null,
    theme: "Le regard de la rédaction",
    country: doc.country,
    period: String(doc.year),
    sourceIds: [],
    articleSlug: null,
    relatedSlugs: [],
    region: doc.region,
    coverSrc: doc.photo.src,
    coverCredit: `${doc.photo.caption} · ${doc.photo.credit} · ${doc.photo.license}`,
    coverSourceUrl: doc.photo.sourceUrl,
    recommended: true,
    director: doc.director,
    year: doc.year,
    legalWatchUrl: doc.legalWatchUrl,
    referenceUrl: doc.wikipediaUrl,
  }));
}

export function listDocumentaries(): Documentary[] {
  const originals = listOriginalDocumentaries();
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
      if (
        originals.some((d) => d.slug === slug) ||
        fromCms.some((d) => d.slug === slug) ||
        extras.some((d) => d.slug === slug)
      ) {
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
        country: dossier.country ?? null,
        period: null,
        sourceIds: dossier.sourceIds,
        articleSlug: null,
        relatedSlugs: dossier.articleIds,
        region: dossier.region ?? null,
        coverSrc: null,
        coverCredit: null,
        coverSourceUrl: null,
        recommended: false,
        director: null,
        year: null,
        legalWatchUrl: null,
        referenceUrl: null,
      });
    }
  }

  return [...originals, ...fromCms, ...extras];
}

export function getDocumentaryBySlug(slug: string): Documentary | undefined {
  return (
    listDocumentaries().find((d) => d.slug === slug) ??
    listRecommendedDocumentaries().find((d) => d.slug === slug)
  );
}

export function filterDocumentaries(opts: {
  theme?: string;
  country?: string;
  period?: string;
  region?: string;
}): Documentary[] {
  return listDocumentaries().filter((d) => {
    if (opts.theme && d.theme.toLowerCase() !== opts.theme.toLowerCase()) {
      return false;
    }
    if (opts.country && d.country !== opts.country) return false;
    if (opts.period && d.period !== opts.period) return false;
    if (opts.region && d.region !== opts.region) return false;
    return true;
  });
}
