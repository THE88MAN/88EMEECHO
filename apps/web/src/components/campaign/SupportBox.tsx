import Link from "next/link";
import { UluleLink } from "@/components/campaign/UluleLink";
import type { CampaignSettings } from "@/lib/campaign/settings";

export function SupportBox({
  settings,
  placement,
}: {
  settings: CampaignSettings;
  placement: "article" | "documentaire";
}) {
  if (!settings.showSupportBoxes) return null;
  const ended = settings.status === "ended";

  return (
    <aside className="mt-12 border border-gold/40 bg-[#f7f0e2] p-6">
      <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-terra">
        Média indépendant
      </p>
      {ended ? (
        <>
          <p className="mt-3 font-serif text-ink/80">{settings.thanksBody}</p>
          <p className="mt-3 font-serif text-sm text-ink/70">{settings.bilanText}</p>
          <Link href="/soutenir" className="btn-ink mt-5 inline-flex">
            Lire le bilan
          </Link>
        </>
      ) : (
        <>
          <p className="mt-3 font-serif text-ink/80">{settings.supportText}</p>
          <UluleLink
            href={settings.campaignUrl}
            placement={placement}
            className="btn-gold mt-5 inline-flex"
          >
            Contribuer sur Ulule
          </UluleLink>
        </>
      )}
    </aside>
  );
}
