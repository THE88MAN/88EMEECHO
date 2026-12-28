import type { Metadata } from "next";
import Link from "next/link";
import { UluleLink } from "@/components/campaign/UluleLink";
import { PageMasthead } from "@/components/journal/PageMasthead";
import { getCampaignSettings } from "@/lib/campaign/settings";

export const metadata: Metadata = { title: "Soutenir" };
export const dynamic = "force-dynamic";

export default function AbonnementPage() {
  const campaign = getCampaignSettings();
  const ended = campaign.status === "ended";

  return (
    <div className="paper text-ink">
      <PageMasthead
        kicker="Soutien"
        title="Soutenir le média"
        dek="Les contributions se font uniquement sur Ulule. Aucun paiement n’est ouvert sur ce site."
      />
      <div className="mx-auto max-w-3xl px-[4vw] py-12">
        <p className="font-serif text-ink/75">
          {ended
            ? campaign.thanksBody
            : "La lecture du journal est libre. Pour contribuer à la campagne, utilisez la page officielle Ulule."}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/soutenir" className="btn-gold">
            {ended ? "Lire le bilan" : "Découvrir la campagne"}
          </Link>
          {ended ? null : (
            <UluleLink href={campaign.campaignUrl} placement="abonnement" className="btn-ink">
              Contribuer sur Ulule
            </UluleLink>
          )}
          <Link href="/rejoindre" className="btn-ink">
            Rejoindre l’Écho
          </Link>
        </div>
      </div>
    </div>
  );
}
