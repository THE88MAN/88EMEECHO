/** Constantes site — Phase 5 distribution. Domaine cible, pas de prod. */

import editorialPolicy from "@/lib/editorial/editorial-policy.json";

export const SITE_NAME = editorialPolicy.media.officialName;
export const SITE_DOMAIN = editorialPolicy.media.domain;
export const SITE_LANG = editorialPolicy.media.primaryLanguage;

/** URL canonique (stubs locaux utilisent ce host pour sitemap / OG / RSS). */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  `https://${SITE_DOMAIN}`;

export const SITE_TAGLINE = "Afrique, Caraïbes, Histoire et Diasporas";

export const SITE_DESCRIPTION =
  "Le 88ème Écho — Afrique, Caraïbes, Histoire et Diasporas. Média documentaire indépendant.";

/** Titre HTML / OG officiel (accueil). */
export const SITE_TITLE_FULL =
  "Le 88ème Écho — Afrique, Caraïbes, Histoire et Diasporas";

export const DEFAULT_OG_IMAGE = "/media/banniere-karamba.jpg";

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${p}`;
}
