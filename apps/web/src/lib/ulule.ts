/**
 * Adresse de campagne Ulule.
 * ULULE_CAMPAIGN_URL permet de changer l’adresse sans toucher au code.
 * Une URL de profil n’est jamais acceptée comme adresse de campagne.
 */

export const ULULE_CAMPAIGN_URL_DEFAULT = "https://fr.ulule.com/88emeecho/";

export const ULULE_TRUST_LINE =
  "Un geste de confiance qui donne du sens et de la force au combat.";

const PROFILE_SEGMENTS = new Set([
  "users",
  "user",
  "profile",
  "profiles",
  "u",
  "accounts",
  "account",
  "signin",
  "signup",
  "signout",
  "discover",
  "search",
]);

export function configuredCampaignUrl(): string {
  const fromEnv = process.env.ULULE_CAMPAIGN_URL?.trim();
  if (fromEnv && isUluleCampaignUrl(fromEnv)) return normalizeCampaignUrl(fromEnv);
  return ULULE_CAMPAIGN_URL_DEFAULT;
}

export function isUluleCampaignUrl(value: string): boolean {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return false;
    const host = url.hostname.toLowerCase();
    if (host !== "ulule.com" && !host.endsWith(".ulule.com")) return false;
    const parts = url.pathname.split("/").filter(Boolean);
    if (parts.length !== 1) return false;
    const slug = parts[0].toLowerCase();
    if (!/^[a-z0-9][a-z0-9-]{1,80}$/.test(slug)) return false;
    if (PROFILE_SEGMENTS.has(slug)) return false;
    return true;
  } catch {
    return false;
  }
}

export function normalizeCampaignUrl(value: string): string {
  const url = new URL(value);
  const slug = url.pathname.split("/").filter(Boolean)[0];
  return `https://${url.hostname.toLowerCase()}/${slug}/`;
}

export function campaignWidgetUrl(campaignUrl: string): string | null {
  if (!isUluleCampaignUrl(campaignUrl)) return null;
  return `${normalizeCampaignUrl(campaignUrl)}widget.html`;
}

export function youtubeEmbedUrl(value: string): string | null {
  const raw = value.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:") return null;
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    let id = "";
    if (host === "youtu.be") {
      id = url.pathname.split("/").filter(Boolean)[0] ?? "";
    } else if (host === "youtube.com" || host === "youtube-nocookie.com" || host === "m.youtube.com") {
      if (url.pathname.startsWith("/embed/")) {
        id = url.pathname.split("/")[2] ?? "";
      } else if (url.pathname.startsWith("/shorts/")) {
        id = url.pathname.split("/")[2] ?? "";
      } else {
        id = url.searchParams.get("v") ?? "";
      }
    }
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return null;
    return `https://www.youtube-nocookie.com/embed/${id}`;
  } catch {
    return null;
  }
}

export function isSafeCoverSrc(value: string): boolean {
  return /^\/(?:media\/)?[A-Za-z0-9._/-]+$/.test(value) && !value.includes("..");
}
