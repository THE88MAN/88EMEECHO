import { rubricsMeta } from "@/lib/demo/content";
import { listDocumentaries, listRecommendedDocumentaries } from "./documentaries";
import { films } from "./launch-av";
import { adminRoles } from "./seed";
import {
  getHomepageConfig,
  listStoreArticles,
  listStoreCorrections,
  listStoreDossiers,
  listStoreFacets,
  listStoreSources,
} from "./store";
import type {
  CmsArticle,
  CmsCorrection,
  CmsSource,
  LibraryDossier,
  LibraryFacet,
  LibraryFacetKind,
  PublicationStatus,
  RubricSlug,
} from "./types";

export * from "./types";
export * from "./labels";
export { adminRoles };
export {
  changeArticleStatus,
  deleteArticle,
  getHomepageConfig,
  setHomepageConfig,
  upsertArticle,
  upsertDossier,
  upsertSource,
} from "./store";
export {
  filterDocumentaries,
  getDocumentaryBySlug,
  listDocumentaries,
  listOriginalDocumentaries,
} from "./documentaries";

export function cmsArticles(): CmsArticle[] {
  return listStoreArticles();
}

export function cmsSources(): CmsSource[] {
  return listStoreSources();
}

export function libraryDossiers(): LibraryDossier[] {
  return listStoreDossiers();
}

export function libraryFacets(): LibraryFacet[] {
  return listStoreFacets();
}

function isPubliclyVisible(article: CmsArticle, now = Date.now()): boolean {
  if (article.isDemo) return false;
  if (article.status !== "PUBLIE") return false;
  if (article.scheduledAt && new Date(article.scheduledAt).getTime() > now) {
    return false;
  }
  if (article.publishedAt && new Date(article.publishedAt).getTime() > now) {
    return false;
  }
  return true;
}

export function listPublishedArticles(): CmsArticle[] {
  return listStoreArticles()
    .filter((a) => isPubliclyVisible(a))
    .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
}

export function listJournalArticles(): CmsArticle[] {
  return listPublishedArticles().filter((a) => !a.institutional);
}

export function listArticlesByRubric(rubric: RubricSlug): CmsArticle[] {
  return listJournalArticles().filter((a) => a.rubricSlug === rubric);
}

export function getArticleBySlug(slug: string): CmsArticle | undefined {
  return listStoreArticles().find((a) => a.slug === slug);
}

export function getPublishedArticleBySlug(slug: string): CmsArticle | undefined {
  const a = getArticleBySlug(slug);
  return a && isPubliclyVisible(a) ? a : undefined;
}

export function listAllArticlesForAdmin(): CmsArticle[] {
  return [...listStoreArticles()].sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt),
  );
}

export function countArticlesByStatus(): Record<PublicationStatus, number> {
  const base: Record<PublicationStatus, number> = {
    BROUILLON: 0,
    A_VERIFIER: 0,
    VALIDE: 0,
    PUBLIE: 0,
    CORRECTION_NECESSAIRE: 0,
  };
  for (const a of listStoreArticles()) base[a.status] += 1;
  return base;
}

export function listPublicSources(): CmsSource[] {
  return listStoreSources().filter(
    (s) =>
      s.isPublic &&
      !s.isForbidden &&
      !/\b(démo|demo|placeholder|fictif|fictive)\b/i.test(
        `${s.name} ${s.description} ${s.country ?? ""}`,
      ),
  );
}

export function listForbiddenSources(): CmsSource[] {
  return listStoreSources().filter((s) => s.isForbidden);
}

export function getSourcesByIds(ids: string[]): CmsSource[] {
  return ids
    .map((id) => listStoreSources().find((s) => s.id === id))
    .filter((s): s is CmsSource => Boolean(s));
}

export function listPublicCorrections(): CmsCorrection[] {
  return listStoreCorrections()
    .filter((c) => c.isPublic)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function listPublishedDossiers(): LibraryDossier[] {
  return listStoreDossiers().filter((d) => d.status === "PUBLIE" && !d.isDemo);
}

export function getDossierBySlug(slug: string): LibraryDossier | undefined {
  return listStoreDossiers().find((d) => d.slug === slug);
}

export function getPublishedDossierBySlug(
  slug: string,
): LibraryDossier | undefined {
  const d = getDossierBySlug(slug);
  return d?.status === "PUBLIE" && !d.isDemo ? d : undefined;
}

export function listFacetsByKind(kind: LibraryFacetKind): LibraryFacet[] {
  return listStoreFacets().filter((f) => f.kind === kind);
}

export function getFacetsByIds(ids: string[]): LibraryFacet[] {
  return ids
    .map((id) => listStoreFacets().find((f) => f.id === id))
    .filter((f): f is LibraryFacet => Boolean(f));
}

export function filterDossiers(opts: {
  facetSlug?: string;
  kind?: LibraryFacetKind;
  q?: string;
}): LibraryDossier[] {
  let list = listPublishedDossiers();
  const q = opts.q?.trim().toLowerCase();
  if (q) {
    list = list.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.summary.toLowerCase().includes(q) ||
        d.presentation.toLowerCase().includes(q),
    );
  }
  if (opts.facetSlug) {
    const facet = listStoreFacets().find(
      (f) =>
        f.slug === opts.facetSlug && (!opts.kind || f.kind === opts.kind),
    );
    if (!facet) return [];
    list = list.filter((d) => d.facetIds.includes(facet.id));
  }
  return list;
}

export function rubricTitle(slug: RubricSlug): string {
  return rubricsMeta[slug]?.title ?? slug;
}

export function articleHref(article: Pick<CmsArticle, "slug">): string {
  return `/articles/${article.slug}`;
}

export function dossierHref(dossier: Pick<LibraryDossier, "slug">): string {
  return `/bibliotheque/${dossier.slug}`;
}

export function documentaryHref(slug: string): string {
  return `/documentaires/${slug}`;
}

export function getUneArticle(): CmsArticle | undefined {
  const { uneArticleId } = getHomepageConfig();
  const published = listJournalArticles();
  return published.find((a) => a.id === uneArticleId) ?? published[0];
}

export function getFeaturedDossier(): LibraryDossier | undefined {
  const { featuredDossierId } = getHomepageConfig();
  const published = listPublishedDossiers();
  return published.find((d) => d.id === featuredDossierId) ?? published[0];
}

export type SearchHit =
  | { type: "article"; id: string; title: string; dek: string; href: string; meta: string; imageSrc?: string | null; imageAlt?: string }
  | { type: "dossier"; id: string; title: string; dek: string; href: string; meta: string; imageSrc?: string | null; imageAlt?: string }
  | { type: "documentaire"; id: string; title: string; dek: string; href: string; meta: string; imageSrc?: string | null; imageAlt?: string }
  | { type: "source"; id: string; title: string; dek: string; href: string; meta: string; imageSrc?: string | null; imageAlt?: string }
  | { type: "film"; id: string; title: string; dek: string; href: string; meta: string; imageSrc?: string | null; imageAlt?: string };

function fold(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase();
}

export function searchIndex(query: string): SearchHit[] {
  const needle = fold(query.trim());
  if (!needle) return [];

  const hits: SearchHit[] = [];

  for (const a of listPublishedArticles()) {
    if (
      fold(a.title).includes(needle) ||
      fold(a.dek).includes(needle) ||
      fold(a.body).includes(needle) ||
      fold(rubricTitle(a.rubricSlug)).includes(needle) ||
      fold(a.country ?? "").includes(needle)
    ) {
      hits.push({
        type: "article",
        id: a.id,
        title: a.title,
        dek: a.dek,
        href: articleHref(a),
        meta: rubricTitle(a.rubricSlug),
        imageSrc: a.coverSrc,
        imageAlt: a.coverAlt ?? a.title,
      });
    }
  }

  for (const d of listPublishedDossiers()) {
    if (
      fold(d.title).includes(needle) ||
      fold(d.summary).includes(needle)
    ) {
      hits.push({
        type: "dossier",
        id: d.id,
        title: d.title,
        dek: d.summary,
        href: dossierHref(d),
        meta: "Archives",
        imageSrc: d.assets[0]?.imageSrc,
        imageAlt: d.assets[0]?.title ?? d.title,
      });
    }
  }

  for (const doc of [...listDocumentaries(), ...listRecommendedDocumentaries()]) {
    if (doc.articleSlug && hits.some((h) => h.type === "article" && h.href === `/articles/${doc.articleSlug}`)) {
      continue;
    }
    if (
      fold(doc.title).includes(needle) ||
      fold(doc.synopsis).includes(needle) ||
      fold(doc.country ?? "").includes(needle)
    ) {
      hits.push({
        type: "documentaire",
        id: doc.id,
        title: doc.title,
        dek: doc.synopsis,
        href: documentaryHref(doc.slug),
        meta: "Documentaires",
        imageSrc: doc.coverSrc,
        imageAlt: doc.title,
      });
    }
  }

  for (const s of listPublicSources()) {
    if (
      fold(s.name).includes(needle) ||
      fold(s.description).includes(needle) ||
      fold(s.category).includes(needle)
    ) {
      hits.push({
        type: "source",
        id: s.id,
        title: s.name,
        dek: s.description,
        href: "/sources",
        meta: "Source",
      });
    }
  }

  for (const film of films) {
    if (
      fold(film.originalTitle).includes(needle) ||
      fold(film.director).includes(needle) ||
      fold(film.country).includes(needle) ||
      fold(film.synopsis).includes(needle)
    ) {
      hits.push({
        type: "film",
        id: film.slug,
        title: film.originalTitle,
        dek: film.synopsis,
        href: `/cinema/${film.slug}`,
        meta: "Cinéma",
        imageSrc: film.photo.src,
        imageAlt: film.photo.alt,
      });
    }
  }

  return hits;
}
