import type { CampaignSettings } from "@/lib/campaign/settings";
import type { OfficialCampaignStats } from "@/lib/campaign/stats";

function euros(amount: number, currency: string): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function CampaignStats({
  settings,
  stats,
}: {
  settings: CampaignSettings;
  stats: OfficialCampaignStats | null;
}) {
  if (stats) {
    return (
      <dl className="mt-5 grid gap-3 sm:grid-cols-2">
        <div>
          <dt className="font-sans text-[10px] uppercase tracking-[0.16em] text-ink/50">Objectif</dt>
          <dd className="font-display text-2xl text-ink">{euros(stats.goal, stats.currency)}</dd>
        </div>
        <div>
          <dt className="font-sans text-[10px] uppercase tracking-[0.16em] text-ink/50">Collecté</dt>
          <dd className="font-display text-2xl text-ink">{euros(stats.raised, stats.currency)}</dd>
        </div>
        <div>
          <dt className="font-sans text-[10px] uppercase tracking-[0.16em] text-ink/50">Progression</dt>
          <dd className="font-display text-2xl text-ink">{stats.percent} %</dd>
        </div>
        {stats.supporters !== null ? (
          <div>
            <dt className="font-sans text-[10px] uppercase tracking-[0.16em] text-ink/50">Contributeurs</dt>
            <dd className="font-display text-2xl text-ink">{stats.supporters}</dd>
          </div>
        ) : null}
        {stats.daysLeft !== null ? (
          <div>
            <dt className="font-sans text-[10px] uppercase tracking-[0.16em] text-ink/50">Temps restant</dt>
            <dd className="font-display text-2xl text-ink">
              {stats.daysLeft} jour{stats.daysLeft > 1 ? "s" : ""}
            </dd>
          </div>
        ) : null}
      </dl>
    );
  }

  return (
    <div className="mt-4">
      {settings.financialGoal ? (
        <p className="font-serif text-ink/80">
          Objectif indiqué pour la campagne :{" "}
          <span className="font-display text-2xl text-ink">
            {euros(settings.financialGoal, "EUR")}
          </span>
        </p>
      ) : null}
      <p className="mt-2 font-serif text-sm text-ink/70">
        Le montant collecté, la progression, le nombre de contributeurs et le
        temps restant sont ceux publiés sur Ulule. Ils ne sont pas repris ici
        tant que les données officielles ne sont pas accessibles.
      </p>
    </div>
  );
}
