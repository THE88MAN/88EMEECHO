import { campaignWidgetUrl, isUluleCampaignUrl } from "@/lib/ulule";

export type OfficialCampaignStats = {
  goal: number;
  raised: number;
  percent: number;
  supporters: number | null;
  daysLeft: number | null;
  currency: string;
  source: "ulule";
};

function finiteNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() && Number.isFinite(Number(value))) {
    return Number(value);
  }
  return null;
}

/** N’accepte que des champs numériques réellement présents. Aucun zéro n’est inventé. */
export function parseOfficialCampaignStats(payload: unknown): OfficialCampaignStats | null {
  if (!payload || typeof payload !== "object") return null;
  const row = payload as Record<string, unknown>;
  const goal = finiteNumber(row.goal ?? row.goal_amount);
  const raised = finiteNumber(row.amount_raised ?? row.committed ?? row.raised);
  const supporters = finiteNumber(
    row.supporters_count ?? row.nb_supporters ?? row.orders_count ?? row.nb_contributors,
  );
  const percentRaw = finiteNumber(row.percent ?? row.funding_percent);
  if (goal === null || raised === null) return null;
  if (goal <= 0 || raised < 0) return null;
  if (supporters !== null && supporters < 0) return null;
  const percent =
    percentRaw !== null && percentRaw >= 0
      ? Math.round(percentRaw)
      : Math.round((raised / goal) * 100);
  const days = finiteNumber(row.days_left ?? row.time_left_days);
  const daysFromEnd = daysLeftFromDate(row.date_end ?? row.ends_at);
  const currency =
    typeof row.currency === "string" && /^[A-Z]{3}$/.test(row.currency) ? row.currency : "EUR";
  return {
    goal,
    raised,
    percent,
    supporters: supporters === null ? null : Math.round(supporters),
    daysLeft:
      days !== null && days >= 0
        ? Math.round(days)
        : daysFromEnd,
    currency,
    source: "ulule",
  };
}

function daysLeftFromDate(value: unknown): number | null {
  if (typeof value !== "string" || !value.trim()) return null;
  const end = Date.parse(value);
  if (!Number.isFinite(end)) return null;
  return Math.max(0, Math.ceil((end - Date.now()) / 86_400_000));
}

function slugFromCampaignUrl(campaignUrl: string): string | null {
  if (!isUluleCampaignUrl(campaignUrl)) return null;
  return new URL(campaignUrl).pathname.split("/").filter(Boolean)[0] ?? null;
}

export async function fetchOfficialCampaignStats(
  campaignUrl: string,
): Promise<OfficialCampaignStats | null> {
  const slug = slugFromCampaignUrl(campaignUrl);
  if (!slug) return null;
  const endpoints = [
    `https://api.ulule.com/v1/projects/${slug}`,
    `https://fr.ulule.com/${slug}/stats.json`,
  ];
  for (const endpoint of endpoints) {
    try {
      const response = await fetch(endpoint, {
        headers: {
          Accept: "application/json",
          "Ulule-Version": "2018-04-17",
        },
        cache: "no-store",
        signal: AbortSignal.timeout(4000),
      });
      if (!response.ok) continue;
      const payload: unknown = await response.json();
      const stats = parseOfficialCampaignStats(payload);
      if (stats) return stats;
    } catch {
      // L’API publique n’est pas lisible : on n’affiche aucun chiffre.
    }
  }
  return null;
}

export function officialWidgetUrl(campaignUrl: string): string | null {
  return campaignWidgetUrl(campaignUrl);
}

/**
 * Le widget officiel n’est intégré que lorsque les données de campagne
 * sont lisibles. Sinon le cadre reste vide, et la carte de repli suffit.
 */
export async function officialWidgetIsUsable(campaignUrl: string): Promise<boolean> {
  if (!campaignWidgetUrl(campaignUrl)) return false;
  const stats = await fetchOfficialCampaignStats(campaignUrl);
  return stats !== null;
}
