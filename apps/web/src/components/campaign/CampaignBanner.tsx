import Image from "next/image";
import Link from "next/link";
import { UluleLink } from "@/components/campaign/UluleLink";
import type { CampaignSettings } from "@/lib/campaign/settings";

export function CampaignBanner({ settings }: { settings: CampaignSettings }) {
  const ended = settings.status === "ended";

  return (
    <section className="relative overflow-hidden bg-ink text-ivory" aria-labelledby="campagne-titre">
      <Image
        src={settings.coverSrc}
        alt=""
        fill
        className="object-cover opacity-35"
        sizes="100vw"
      />
      <div className="film-grain" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
      <div className="relative mx-auto max-w-salle px-[4vw] py-14 md:py-20">
        <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-gold">
          Campagne Ulule
        </p>
        <h2
          id="campagne-titre"
          className="mt-4 max-w-4xl font-condensed text-4xl uppercase leading-[0.9] tracking-wide text-ivory sm:text-6xl"
        >
          {ended ? settings.thanksTitle : settings.bannerTitle}
        </h2>
        <div className="mt-4 h-0.5 w-16 bg-terra" />
        <p className="mt-5 max-w-2xl font-serif text-lg italic text-ivory/85">
          {ended ? settings.thanksBody : settings.bannerSubtitle}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {ended ? (
            <Link href="/soutenir" className="btn-gold">
              Lire le bilan
            </Link>
          ) : (
            <UluleLink href={settings.campaignUrl} placement="banniere-accueil" className="btn-gold">
              {settings.primaryCta}
            </UluleLink>
          )}
          <Link href="/soutenir" className="btn-ghost">
            {ended ? "Voir la campagne" : settings.secondaryCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
