import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageMasthead } from "@/components/journal/PageMasthead";
import { PHOTOS } from "@/lib/cms/media";
import { listForbiddenSourceNames } from "@/lib/editorial";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Média documentaire francophone indépendant. Fondateur et directeur éditorial : Karamba Gassama.",
};

export default function AProposPage() {
  const forbidden = listForbiddenSourceNames();

  return (
    <div className="paper text-ink">
      <PageMasthead
        kicker="Le média"
        title="À propos"
        dek="Média documentaire francophone indépendant, depuis avril 2025."
      />
      <div className="mx-auto max-w-3xl px-[4vw] py-12">
        <div className="mb-10 grid gap-3 md:grid-cols-3">
          {[PHOTOS.greatZimbabwe, PHOTOS.citadelle, PHOTOS.lalibela].map((photo) => (
            <figure key={photo.src} className="relative h-40 overflow-hidden border border-ink/10">
              <Image src={photo.src} alt={photo.alt} fill className="object-cover object-top" sizes="33vw" />
              <figcaption className="absolute bottom-0 left-0 right-0 bg-ink/70 px-2 py-1 font-sans text-[9px] uppercase tracking-[0.12em] text-ivory">
                {photo.credit} · {photo.license}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="font-serif text-lg leading-relaxed text-ink/80">
          LE 88ÈME ÉCHO documente les mémoires africaines et afro-diasporiques à
          partir de sources vérifiables. Fondateur et directeur éditorial :
          Karamba Gassama.
        </p>

        <section className="mt-12">
          <h2 className="font-display text-2xl text-ink">Mission</h2>
          <p className="mt-3 font-serif leading-relaxed text-ink/70">
            Documenter les événements historiques et contemporains en
            privilégiant les archives, les chercheurs et les médias africains,
            ainsi que les sources antillaises et caribéennes internes. Refuser
            les récits simplificateurs et les affirmations non vérifiées.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl text-ink">Ligne éditoriale</h2>
          <p className="mt-3 font-serif leading-relaxed text-ink/70">
            Chaque contenu distingue faits historiques établis, informations
            contemporaines vérifiées, interprétations, hypothèses, analyses
            géopolitiques et opinions. La charte complète est publique.
          </p>
          <Link href="/charte" className="mt-3 inline-block text-gold hover:underline">
            Lire la charte éditoriale
          </Link>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl text-ink">
            Méthode de vérification
          </h2>
          <p className="mt-3 font-serif leading-relaxed text-ink/70">
            Les informations sensibles, accusations et sujets insuffisamment
            documentés passent par une validation humaine. Si rien n’est
            suffisamment vérifié, aucun article n’est inventé pour remplir le
            calendrier.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl text-ink">Indépendance</h2>
          <p className="mt-3 font-serif leading-relaxed text-ink/70">
            Le média est indépendant. Aucune distinction, agrément ou
            reconnaissance institutionnelle n’est revendiquée ici, faute
            d’obtention officielle.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl text-ink">
            Sources journalistiques interdites
          </h2>
          <ul className="mt-3 flex flex-wrap gap-3">
            {forbidden.map((name) => (
              <li
                key={name}
                className="border border-terra/50 px-3 py-1 text-sm text-ink/80"
              >
                {name}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl text-ink">
            Collaboration et contact
          </h2>
          <p className="mt-3 font-serif leading-relaxed text-ink/70">
            Pour proposer un témoignage, une piste documentaire ou un
            partenariat, utilisez la page Rejoindre. Aucun réseau social n’est
            indiqué tant qu’une adresse officielle n’est pas fournie dans le
            projet.
          </p>
          <Link href="/rejoindre" className="btn-gold mt-5">
            Contacter la rédaction
          </Link>
        </section>

        <p className="mt-10 font-serif text-sm text-ink/50">
          Pas de mise en production sans autorisation du directeur éditorial.
        </p>
      </div>
    </div>
  );
}
