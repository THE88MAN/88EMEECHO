import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CampaignStats } from "@/components/campaign/CampaignStats";
import { UluleLink } from "@/components/campaign/UluleLink";
import { UluleWidget } from "@/components/campaign/UluleWidget";
import { PageMasthead } from "@/components/journal/PageMasthead";
import { DocumentaryCover } from "@/components/journal/DocumentaryCover";
import { getCampaignSettings } from "@/lib/campaign/settings";
import {
  fetchOfficialCampaignStats,
  officialWidgetIsUsable,
  officialWidgetUrl,
} from "@/lib/campaign/stats";
import { documentaryHref, listOriginalDocumentaries } from "@/lib/cms";
import { publicCopy } from "@/lib/public-copy";
import { youtubeEmbedUrl } from "@/lib/ulule";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Soutenir le média",
  description:
    "Campagne de financement du 88ème Écho. Les contributions se font uniquement sur Ulule.",
  alternates: { canonical: "/soutenir" },
};

function UluleButtons({
  href,
  ended,
  primary,
}: {
  href: string;
  ended: boolean;
  primary: string;
}) {
  if (ended) {
    return (
      <a href={href} className="btn-ink inline-flex" rel="noreferrer">
        Voir la campagne sur Ulule
      </a>
    );
  }
  return (
    <div className="flex flex-wrap gap-3">
      <UluleLink href={href} placement="soutenir" className="btn-gold">
        {primary}
      </UluleLink>
      <UluleLink href={href} placement="soutenir" className="btn-ink">
        Contribuer sur Ulule
      </UluleLink>
    </div>
  );
}

export default async function SoutenirPage() {
  const settings = getCampaignSettings();
  const stats = await fetchOfficialCampaignStats(settings.campaignUrl);
  const widgetCandidate = officialWidgetUrl(settings.campaignUrl);
  const widget = widgetCandidate && (await officialWidgetIsUsable(settings.campaignUrl))
    ? widgetCandidate
    : null;
  const video = youtubeEmbedUrl(settings.videoUrl);
  const productions = listOriginalDocumentaries();
  const ended = settings.status === "ended";

  return (
    <div className="paper text-ink">
      <PageMasthead
        kicker="Campagne Ulule"
        title={ended ? settings.thanksTitle : settings.bannerTitle}
        dek={ended ? settings.thanksBody : settings.bannerSubtitle}
      >
        <div className="mt-6">
          <UluleButtons href={settings.campaignUrl} ended={ended} primary={settings.primaryCta} />
        </div>
      </PageMasthead>

      <div className="relative h-56 w-full overflow-hidden md:h-80">
        <Image
          src={settings.coverSrc}
          alt="Couverture de la campagne du 88ème Écho"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
      </div>

      <div className="mx-auto grid max-w-salle gap-10 px-[4vw] py-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-12">
          <section>
            <h2 className="font-display text-2xl text-ink">Le fondateur</h2>
            <p className="mt-3 font-serif leading-relaxed text-ink/75">{settings.founderText}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">Depuis avril 2025</h2>
            <p className="mt-3 font-serif leading-relaxed text-ink/75">{settings.historyText}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">Mission éditoriale</h2>
            <p className="mt-3 font-serif leading-relaxed text-ink/75">{settings.missionText}</p>
            <Link href="/charte" className="mt-3 inline-block text-terra underline">
              Lire la charte éditoriale
            </Link>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">Pourquoi cette campagne</h2>
            <p className="mt-3 font-serif leading-relaxed text-ink/75">{settings.reasonsText}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">Besoins financiers</h2>
            <p className="mt-3 font-serif leading-relaxed text-ink/75">{settings.needsText}</p>
            <div className="mt-5">
              <UluleButtons href={settings.campaignUrl} ended={ended} primary={settings.primaryCta} />
            </div>
          </section>
          <section>
            <h2 className="font-display text-2xl text-ink">Objectifs de développement</h2>
            <p className="mt-3 font-serif leading-relaxed text-ink/75">{settings.goalsText}</p>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="border border-gold/40 bg-[#f7f0e2] p-6">
            <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-terra">
              {settings.title}
            </p>
            {ended ? (
              <>
                <p className="mt-3 font-serif text-ink/80">{settings.thanksBody}</p>
                <p className="mt-3 font-serif text-sm text-ink/70">{settings.bilanText}</p>
              </>
            ) : (
              <CampaignStats settings={settings} stats={stats} />
            )}
            <div className="mt-5">
              <UluleButtons href={settings.campaignUrl} ended={ended} primary="Contribuer sur Ulule" />
            </div>
            <p className="mt-4 font-serif text-sm text-ink/60">
              Tous les paiements se font directement sur Ulule.
            </p>
          </div>
          {widget ? (
            <UluleWidget src={widget} campaignUrl={settings.campaignUrl} />
          ) : (
            <div className="border border-ink/15 bg-[#f7f0e2] p-5">
              <p className="font-serif text-sm text-ink/75">
                Le widget officiel Ulule sera affiché lorsque la campagne
                permettra de le charger. En attendant, la carte ci-dessus et le
                bouton mènent à la page officielle. Aucun chiffre n’est inventé.
              </p>
              <a href={settings.campaignUrl} className="btn-ink mt-4 inline-flex" rel="noreferrer">
                Voir la campagne sur Ulule
              </a>
            </div>
          )}
        </aside>
      </div>

      <section className="border-t border-ink/10">
        <div className="mx-auto max-w-salle px-[4vw] py-12">
          <h2 className="font-display text-2xl text-ink">Vidéo de présentation</h2>
          {video ? (
            <div className="mt-6 aspect-video max-w-3xl overflow-hidden border border-ink/15">
              <iframe
                title="Vidéo de présentation de la campagne"
                src={video}
                className="h-full w-full"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <p className="mt-3 max-w-2xl font-serif text-ink/70">
              Aucune vidéo de présentation n’est encore associée à la campagne.
              Elle pourra être ajoutée depuis l’administration.
            </p>
          )}
        </div>
      </section>

      <section className="border-t border-ink/10 bg-[#f7f0e2]">
        <div className="mx-auto max-w-salle px-[4vw] py-12">
          <h2 className="font-display text-2xl text-ink">Productions documentaires</h2>
          <p className="mt-3 max-w-2xl font-serif text-ink/70">
            Les productions déjà publiques de la chaîne officielle, sous leur titre vérifié.
          </p>
          {productions.length === 0 ? (
            <p className="mt-6 font-serif text-ink/70">
              Aucune production documentaire n’est publiée pour le moment.
            </p>
          ) : (
            <ul className="mt-6 grid gap-5 md:grid-cols-3">
              {productions.map((doc) => (
                <li key={doc.id} className="border border-ink/10 bg-ivory p-4">
                  <Link href={documentaryHref(doc.slug)}>
                    <DocumentaryCover doc={doc} />
                    <h3 className="font-display text-xl text-ink">{publicCopy(doc.title)}</h3>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-8">
            <UluleButtons href={settings.campaignUrl} ended={ended} primary={settings.primaryCta} />
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10">
        <div className="mx-auto max-w-3xl px-[4vw] py-12">
          <h2 className="font-display text-2xl text-ink">FAQ sur le financement</h2>
          <dl className="mt-6 space-y-6">
            {settings.faq.map((item) => (
              <div key={item.question}>
                <dt className="font-display text-xl text-ink">{item.question}</dt>
                <dd className="mt-2 font-serif text-ink/75">{item.answer}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8">
            <UluleButtons href={settings.campaignUrl} ended={ended} primary={settings.primaryCta} />
          </div>
          <p className="mt-10 text-center font-serif text-xl italic text-terra">
            Parce que la mémoire aussi, ça se libère.
          </p>
        </div>
      </section>
    </div>
  );
}
