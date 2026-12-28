import type { MetadataRoute } from "next";
import {
  documentaryHref,
  listDocumentaries,
  listPublishedArticles,
  listPublishedDossiers,
} from "@/lib/cms";
import { films, recommendedDocs } from "@/lib/cms/launch-av";
import { SITE_URL } from "@/lib/distribution";
import { hydrateDocuments } from "@/lib/persist/file-store";

export const dynamic = "force-dynamic";

const STATIC_PATHS = [
  "/",
  "/actualites",
  "/histoire",
  "/geopolitique",
  "/diasporas",
  "/documentaires",
  "/cinema",
  "/caraibes-antilles",
  "/archives",
  "/bibliotheque",
  "/a-propos",
  "/rejoindre",
  "/soutenir",
  "/sources",
  "/corrections",
  "/charte",
  "/mentions-legales",
  "/confidentialite",
  "/recherche",
  "/newsletter",
  "/abonnement",
  "/feed.xml",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await hydrateDocuments();
  const now = new Date();
  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "daily" : "weekly",
    priority: path === "/" ? 1 : 0.7,
  }));

  const articles: MetadataRoute.Sitemap = listPublishedArticles().map((a) => ({
    url: `${SITE_URL}/articles/${a.slug}`,
    lastModified: new Date(a.updatedAt),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const dossiers: MetadataRoute.Sitemap = listPublishedDossiers().flatMap((d) => [
    {
      url: `${SITE_URL}/bibliotheque/${d.slug}`,
      lastModified: new Date(d.publishedAt ?? now.toISOString()),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/archives/${d.slug}`,
      lastModified: new Date(d.publishedAt ?? now.toISOString()),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    },
  ]);

  const filmEntries: MetadataRoute.Sitemap = [
    ...films.map((film) => ({
      url: `${SITE_URL}/cinema/${film.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
    ...recommendedDocs.map((doc) => ({
      url: `${SITE_URL}/documentaires/${doc.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
  ];

  const docs: MetadataRoute.Sitemap = listDocumentaries().map((d) => ({
    url: `${SITE_URL}${documentaryHref(d.slug)}`,
    lastModified: new Date(d.updatedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...articles, ...dossiers, ...docs, ...filmEntries];
}
