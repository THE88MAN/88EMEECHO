/**
 * CMS persistant (fichier JSON local). Seed initial conservé.
 * Pas de suppression silencieuse des contenus existants.
 */

import { readJsonFile, writeJsonFile } from "@/lib/persist/file-store";
import { editorialArticles } from "./editorial-articles";
import { launchArticles } from "./launch-articles";
import { launchDossiers } from "./launch-library";
import { launchSources } from "./launch-sources";
import {
  cmsArticles as seedArticles,
  cmsCorrections as seedCorrections,
  cmsSources as seedSources,
  libraryDossiers as seedDossiers,
  libraryFacets as seedFacets,
} from "./seed";
import type {
  CmsArticle,
  CmsCorrection,
  CmsSource,
  LibraryDossier,
  LibraryFacet,
  PublicationStatus,
} from "./types";

export type CmsSnapshot = {
  articles: CmsArticle[];
  dossiers: LibraryDossier[];
  sources: CmsSource[];
  corrections: CmsCorrection[];
  facets: LibraryFacet[];
  homepage: {
    uneArticleId: string | null;
    featuredDossierId: string | null;
  };
};

const FILE = "cms.json";

const g = globalThis as unknown as { __echoCms?: CmsSnapshot };

function seedSnapshot(): CmsSnapshot {
  return reconcile({
    articles: [
      ...structuredClone(launchArticles),
      ...structuredClone(editorialArticles),
      ...structuredClone(seedArticles),
    ],
    dossiers: [...structuredClone(launchDossiers), ...structuredClone(seedDossiers)],
    sources: [...structuredClone(launchSources), ...structuredClone(seedSources)],
    corrections: structuredClone(seedCorrections),
    facets: structuredClone(seedFacets),
    homepage: {
      uneArticleId: "news-ghana-route-noel",
      featuredDossierId: "dos-haiti",
    },
  });
}

/** Les contenus sans corps réel restent en base, hors de la une publique. */
function reconcile(snap: CmsSnapshot): CmsSnapshot {
  for (const article of snap.articles) {
    if (article.isDemo && article.status === "PUBLIE") {
      article.status = "BROUILLON";
    }
  }
  for (const dossier of snap.dossiers) {
    if (dossier.isDemo && dossier.status === "PUBLIE") {
      dossier.status = "BROUILLON";
    }
  }
  for (const correction of snap.corrections) {
    const article = snap.articles.find((a) => a.id === correction.articleId);
    if (article?.isDemo) correction.isPublic = false;
  }
  for (const article of editorialArticles) {
    const index = snap.articles.findIndex((a) => a.id === article.id);
    if (index < 0) {
      snap.articles.unshift(structuredClone(article));
    } else {
      snap.articles[index] = {
        ...snap.articles[index],
        ...structuredClone(article),
      };
    }
  }
  for (const article of launchArticles) {
    const index = snap.articles.findIndex((a) => a.id === article.id);
    if (index < 0) snap.articles.unshift(structuredClone(article));
    else snap.articles[index] = { ...snap.articles[index], ...structuredClone(article) };
  }
  for (const source of launchSources) {
    if (!snap.sources.some((s) => s.id === source.id)) {
      snap.sources.push(structuredClone(source));
    }
  }
  for (const dossier of launchDossiers) {
    const index = snap.dossiers.findIndex((d) => d.id === dossier.id);
    if (index < 0) snap.dossiers.unshift(structuredClone(dossier));
    else snap.dossiers[index] = structuredClone(dossier);
  }
  const une = snap.articles.find((a) => a.id === snap.homepage.uneArticleId);
  if (!une || une.isDemo || une.institutional || une.status !== "PUBLIE") {
    snap.homepage.uneArticleId = "news-ghana-route-noel";
  }
  const featured = snap.dossiers.find(
    (d) => d.id === snap.homepage.featuredDossierId,
  );
  if (!featured || featured.isDemo || featured.status !== "PUBLIE") {
    snap.homepage.featuredDossierId = "dos-haiti";
  }
  return snap;
}

function load(): CmsSnapshot {
  if (g.__echoCms) return g.__echoCms;
  const fallback = seedSnapshot();
  const stored = readJsonFile<CmsSnapshot | null>(FILE, null);
  g.__echoCms = reconcile(stored?.articles?.length ? stored : fallback);
  return g.__echoCms;
}

async function save(): Promise<void> {
  await writeJsonFile(FILE, load());
}

export function getCmsSnapshot(): CmsSnapshot {
  return load();
}

export function listStoreArticles(): CmsArticle[] {
  return load().articles;
}

export function listStoreDossiers(): LibraryDossier[] {
  return load().dossiers;
}

export function listStoreSources(): CmsSource[] {
  return load().sources;
}

export function listStoreCorrections(): CmsCorrection[] {
  return load().corrections;
}

export function listStoreFacets(): LibraryFacet[] {
  return load().facets;
}

export function getHomepageConfig() {
  return load().homepage;
}

export async function setHomepageConfig(next: Partial<CmsSnapshot["homepage"]>) {
  const snap = load();
  snap.homepage = { ...snap.homepage, ...next };
  await save();
  return snap.homepage;
}

export async function upsertArticle(article: CmsArticle): Promise<CmsArticle> {
  const snap = load();
  const i = snap.articles.findIndex((a) => a.id === article.id);
  if (i >= 0) snap.articles[i] = article;
  else snap.articles.unshift(article);
  await save();
  return article;
}

export async function deleteArticle(id: string): Promise<boolean> {
  const snap = load();
  const before = snap.articles.length;
  snap.articles = snap.articles.filter((a) => a.id !== id);
  if (snap.homepage.uneArticleId === id) snap.homepage.uneArticleId = null;
  await save();
  return snap.articles.length < before;
}

export async function changeArticleStatus(
  id: string,
  status: PublicationStatus,
): Promise<CmsArticle | null> {
  const snap = load();
  const article = snap.articles.find((a) => a.id === id);
  if (!article) return null;
  article.status = status;
  article.updatedAt = new Date().toISOString();
  if (status === "PUBLIE" && !article.publishedAt) {
    article.publishedAt = new Date().toISOString();
  }
  await save();
  return article;
}

export async function upsertSource(source: CmsSource): Promise<CmsSource> {
  const snap = load();
  if (source.isForbidden) {
    throw new Error("Une source interdite ne peut pas être réécrite ici.");
  }
  const i = snap.sources.findIndex((s) => s.id === source.id);
  if (i >= 0) {
    if (snap.sources[i].isForbidden) {
      throw new Error("Source interdite verrouillée.");
    }
    snap.sources[i] = source;
  } else {
    snap.sources.push(source);
  }
  await save();
  return source;
}

export async function upsertDossier(dossier: LibraryDossier): Promise<LibraryDossier> {
  const snap = load();
  const i = snap.dossiers.findIndex((d) => d.id === dossier.id);
  if (i >= 0) snap.dossiers[i] = dossier;
  else snap.dossiers.unshift(dossier);
  await save();
  return dossier;
}
