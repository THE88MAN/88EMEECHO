import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CampaignStats } from "@/components/campaign/CampaignStats";
import { UluleLink } from "@/components/campaign/UluleLink";
import { UluleWidget } from "@/components/campaign/UluleWidget";
import { InquiryForm } from "@/components/InquiryForm";
import { NewsletterForm } from "@/components/NewsletterForm";
import { PageMasthead } from "@/components/journal/PageMasthead";
import { getCampaignSettings } from "@/lib/campaign/settings";
import {
  fetchOfficialCampaignStats,
  officialWidgetIsUsable,
  officialWidgetUrl,
} from "@/lib/campaign/stats";
import { PHOTOS } from "@/lib/cms/media";
import { ULULE_TRUST_LINE } from "@/lib/ulule";

export const metadata: Metadata = {
  title: "Rejoindre",
  description:
    "La mémoire ne doit plus dépendre de ceux qui l’effacent. Campagne Ulule du 88ème Écho.",
};

const sections = [
  {
    title: "Pourquoi nous existons",
    body: "Fondé en avril 2025 par Karamba Gassama, Le 88ème Écho est un média indépendant consacré aux histoires africaines, afro-diasporiques, caribéennes et antillaises. Sa mission est de documenter les mémoires oubliées, de transmettre des connaissances vérifiées et de rendre visibles les récits insuffisamment représentés dans les médias.",
  },
  {
    title: "Restaurer les mémoires oubliées",
    body: "Le journal revient vers des histoires, des lieux et des personnes que les récits dominants laissent de côté, à partir de sources datées et vérifiables.",
  },
  {
    title: "Construire une rédaction indépendante",
    body: "La rédaction écrit en français, distingue les faits des hypothèses, et ne publie pas un texte au nom du directeur sans sa validation.",
  },
  {
    title: "Produire des documentaires ambitieux",
    body: "Les productions déjà publiques de la chaîne officielle sont présentées sous leur titre vérifié. Aucun film extérieur n’est présenté comme une réalisation du média.",
  },
  {
    title: "Développer notre journal numérique",
    body: "Le journal publie des actualités, des dossiers historiques, une cinémathèque et des archives, avec une couverture permanente des Caraïbes et des diasporas.",
  },
  {
    title: "Préserver les archives historiques",
    body: "Chaque image publiée porte un crédit et une licence. Une photographie de lieu n’est pas présentée comme la preuve d’un événement.",
  },
  {
    title: "Créer une communauté autour de la transmission",
    body: "La newsletter, les témoignages, les pistes documentaires et les partenariats restent des parcours enregistrés, sans faux paiement.",
  },
];

const supportUses = [
  "recherche historique",
  "production documentaire",
  "acquisition de droits sur les archives",
  "développement du journal numérique",
  "enquêtes de terrain",
  "collaborations avec des chercheurs et cinéastes",
  "indépendance économique du média",
];

export const dynamic = "force-dynamic";

export default async function RejoindrePage() {
  const campaign = getCampaignSettings();
  const stats = await fetchOfficialCampaignStats(campaign.campaignUrl);
  const widgetCandidate = officialWidgetUrl(campaign.campaignUrl);
  const widget =
    widgetCandidate && (await officialWidgetIsUsable(campaign.campaignUrl))
      ? widgetCandidate
      : null;
  const ended = campaign.status === "ended";

  return (
    <div className="paper text-ink">
      <PageMasthead
        kicker="Ulule"
        title="La mémoire ne doit plus dépendre de ceux qui l’effacent."
        dek="88ᵉ ÉCHO — Le média indépendant qui restaure la mémoire."
      />

      <div className="mx-auto grid max-w-salle gap-4 px-[4vw] py-10 md:grid-cols-3">
        {[PHOTOS.citadelle, PHOTOS.makola, PHOTOS.lalibela].map((photo) => (
          <figure key={photo.src} className="relative h-52 overflow-hidden border border-ink/10">
            <Image src={photo.src} alt={photo.alt} fill className="object-cover" sizes="33vw" />
            <figcaption className="absolute bottom-0 left-0 right-0 bg-ink/70 px-2 py-1 font-sans text-[9px] uppercase tracking-[0.12em] text-ivory">
              {photo.alt} · {photo.credit} · {photo.license}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mx-auto max-w-3xl space-y-12 px-[4vw] pb-16">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="font-display text-2xl text-ink">{section.title}</h2>
            <p className="mt-3 font-serif leading-relaxed text-ink/75">{section.body}</p>
          </section>
        ))}

        <section>
          <h2 className="font-display text-2xl text-ink">Pourquoi nous soutenir</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 font-serif text-ink/75">
            {supportUses.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <aside className="border border-gold/40 bg-[#f7f0e2] p-6">
          <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-terra">
            Campagne Ulule
          </p>
          <p className="mt-3 font-serif text-xl italic text-ink">{ULULE_TRUST_LINE}</p>
          {ended ? (
            <>
              <p className="mt-3 font-serif text-ink/80">{campaign.thanksBody}</p>
              <p className="mt-3 font-serif text-sm text-ink/70">{campaign.bilanText}</p>
              <Link href="/soutenir" className="btn-ink mt-5 inline-flex">
                Lire le bilan
              </Link>
            </>
          ) : (
            <>
              <CampaignStats settings={campaign} stats={stats} />
              <div className="mt-5 flex flex-wrap gap-3">
                <UluleLink href={campaign.campaignUrl} placement="rejoindre" className="btn-gold">
                  {campaign.primaryCta}
                </UluleLink>
                <Link href="/soutenir" className="btn-ink">
                  {campaign.secondaryCta}
                </Link>
              </div>
            </>
          )}
          {widget ? (
            <div className="mt-6">
              <UluleWidget src={widget} campaignUrl={campaign.campaignUrl} />
            </div>
          ) : (
            <p className="mt-4 font-serif text-sm text-ink/70">
              {ended
                ? "Le widget officiel Ulule sera affiché lorsque la campagne permettra de le charger. Le bilan reste consultable sur la page Soutenir."
                : "Le widget officiel Ulule sera affiché lorsque la campagne permettra de le charger. Le bouton ci-dessus mène à la page officielle."}
            </p>
          )}
        </aside>

        <section id="communaute">
          <h2 className="font-display text-2xl text-ink">Rejoindre la communauté</h2>
          <p className="mt-2 font-serif text-ink/70">
            L’adresse est enregistrée. Aucun e-mail n’est encore envoyé.
          </p>
          <NewsletterForm source="rejoindre" />
        </section>

        <section id="partenaire">
          <h2 className="font-display text-2xl text-ink">Devenir partenaire</h2>
          <InquiryForm kind="partenaire" submitLabel="Proposer un partenariat" />
        </section>

        <section>
          <h2 className="font-display text-2xl text-ink">Proposer un témoignage</h2>
          <InquiryForm kind="temoignage" submitLabel="Envoyer le témoignage" />
        </section>

        <section>
          <h2 className="font-display text-2xl text-ink">Contacter la rédaction</h2>
          <InquiryForm kind="contact" submitLabel="Envoyer le message" />
        </section>

        <p className="pt-6 text-center font-serif text-xl italic text-terra">
          Parce que la mémoire aussi, ça se libère.
        </p>
      </div>
    </div>
  );
}
