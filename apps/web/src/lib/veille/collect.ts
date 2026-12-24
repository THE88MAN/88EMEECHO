/**
 * Collecte réelle des flux autorisés.
 * Crée uniquement des brouillons. Ne publie rien. Ne signe pas le directeur.
 */

import { upsertArticle } from "@/lib/cms/store";
import type { CmsArticle } from "@/lib/cms/types";
import { isForbiddenEditorialSource } from "@/lib/editorial";

export type CollectedDraft = {
  title: string;
  url: string;
  sourceName: string;
  publishedAt: string | null;
  excerpt: string;
  language: string;
  country: string;
};

const FEEDS: { name: string; url: string; language: string; country: string }[] = [
  { name: "Premium Times", url: "https://www.premiumtimesng.com/feed", language: "en", country: "Nigeria" },
  { name: "The Namibian", url: "https://www.namibian.com.na/feed/", language: "en", country: "Namibie" },
  { name: "Jamaica Gleaner", url: "https://jamaica-gleaner.com/feed/news.xml", language: "en", country: "Jamaïque" },
  { name: "Graphic Online", url: "https://www.graphic.com.gh/news.feed?type=rss", language: "en", country: "Ghana" },
  { name: "Daily Maverick", url: "https://www.dailymaverick.co.za/dmrss/", language: "en", country: "Afrique du Sud" },
  { name: "Agência Brasil", url: "https://agenciabrasil.ebc.com.br/rss/ultimasnoticias/feed.xml", language: "pt", country: "Brésil" },
];

function decode(value: string): string {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function tag(block: string, name: string): string {
  const match = block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, "i"));
  return match ? decode(match[1]) : "";
}

export async function collectFeedDrafts(limitPerFeed = 2): Promise<CollectedDraft[]> {
  const drafts: CollectedDraft[] = [];
  for (const feed of FEEDS) {
    try {
      const response = await fetch(feed.url, {
        headers: { "User-Agent": "Le88emeEchoVeille/1.0" },
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) continue;
      const xml = await response.text();
      const items = xml.match(/<item[\s\S]*?<\/item>/gi) ?? [];
      for (const item of items.slice(0, limitPerFeed)) {
        const title = tag(item, "title");
        const url = tag(item, "link");
        const excerpt = tag(item, "description").slice(0, 400);
        const publishedAt = tag(item, "pubDate") || null;
        const hay = `${feed.name} ${title} ${url} ${excerpt}`;
        if (!title || !url) continue;
        if (isForbiddenEditorialSource(hay)) continue;
        drafts.push({
          title,
          url,
          sourceName: feed.name,
          publishedAt,
          excerpt,
          language: feed.language,
          country: feed.country,
        });
      }
    } catch {
      // Un flux indisponible n’interrompt pas les autres.
    }
  }
  return drafts;
}

export function draftArticleFromCollect(item: CollectedDraft, id: string): CmsArticle {
  const now = new Date().toISOString();
  return {
    id,
    slug: id,
    title: `Brouillon de veille — ${item.title}`,
    dek: `Source : ${item.sourceName}. Texte original à rédiger et à valider avant toute publication.`,
    body: `## Brouillon

Ce texte n’est pas publiable. Il a été créé par la veille automatique et attend une validation humaine.

## Source

${item.sourceName}
${item.url}
Date indiquée par le flux : ${item.publishedAt ?? "non indiquée"}
Langue de la source : ${item.language}
Pays : ${item.country}

## Extrait collecté

${item.excerpt || "Aucun extrait fourni par le flux."}

## À faire

Rédiger un texte original en français, vérifier les faits, créditer l’image, puis soumettre à validation. Ne pas signer au nom du directeur.`,
    rubricSlug: "actualites",
    status: "A_VERIFIER",
    contentLabel: "information_contemporaine_verifiee",
    readingTimeMin: 2,
    authorName: "Rédaction",
    sourceIds: [],
    publishedAt: null,
    updatedAt: now,
    country: item.country,
    sourceDate: item.publishedAt,
    isDemo: false,
  };
}

export async function saveCollectDraft(
  item: CollectedDraft,
  id: string,
): Promise<CmsArticle> {
  return await upsertArticle(draftArticleFromCollect(item, id));
}
