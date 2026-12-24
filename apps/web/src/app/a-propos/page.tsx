import type { Metadata } from "next";
import Link from "next/link";
import { PageMasthead } from "@/components/journal/PageMasthead";
import { listForbiddenSourceNames, editorialPolicy } from "@/lib/editorial";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Média documentaire francophone indépendant. Fondateur et directeur éditorial : Karamba Gassama.",
};

export default function AProposPage() {
  const forbidden = listForbiddenSourceNames();

  return (
    <div className="bg-ink">
      <PageMasthead
        kicker="Le média"
        title="À propos"
        dek="Média documentaire francophone indépendant, depuis avril 2025."
      />
      <div className="mx-auto max-w-3xl px-[4vw] py-12">
        <p className="font-serif text-lg leading-relaxed text-ivory/80">
          LE 88ÈME ÉCHO documente les mémoires africaines et afro-diasporiques à
          partir de sources vérifiables. Fondateur et directeur éditorial :
          Karamba Gassama.
        </p>

        <section className="mt-12">
          <h2 className="font-display text-2xl text-ivory">Mission</h2>
          <p className="mt-3 font-serif leading-relaxed text-ivory/70">
            Documenter les événements historiques et contemporains en
            privilégiant les archives, les chercheurs et les médias africains,
            ainsi que les sources antillaises et caribéennes internes. Refuser
            les récits simplificateurs et les affirmations non vérifiées.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl text-ivory">Ligne éditoriale</h2>
          <p className="mt-3 font-serif leading-relaxed text-ivory/70">
            Chaque contenu distingue faits historiques établis, informations
            contemporaines vérifiées, interprétations, hypothèses, analyses
            géopolitiques et opinions. La charte complète est publique.
          </p>
          <Link href="/charte" className="mt-3 inline-block text-gold hover:underline">
            Lire la charte éditoriale
          </Link>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl text-ivory">
            Méthode de vérification
          </h2>
          <p className="mt-3 font-serif leading-relaxed text-ivory/70">
            Les informations sensibles, accusations et sujets insuffisamment
            documentés passent par une validation humaine. Si rien n’est
            suffisamment vérifié, aucun article n’est inventé pour remplir le
            calendrier.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl text-ivory">Indépendance</h2>
          <p className="mt-3 font-serif leading-relaxed text-ivory/70">
            Le média est indépendant. Aucune distinction, agrément ou
            reconnaissance institutionnelle n’est revendiquée ici, faute
            d’obtention officielle.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl text-ivory">
            Sources journalistiques interdites
          </h2>
          <ul className="mt-3 flex flex-wrap gap-3">
            {forbidden.map((name) => (
              <li
                key={name}
                className="border border-terra/50 px-3 py-1 text-sm text-ivory/80"
              >
                {name}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl text-ivory">
            Collaboration et contact
          </h2>
          <p className="mt-3 font-serif leading-relaxed text-ivory/70">
            Pour proposer un témoignage, une piste documentaire ou un
            partenariat, utilisez la page Rejoindre. Aucun réseau social n’est
            indiqué tant qu’une adresse officielle n’est pas fournie dans le
            projet.
          </p>
          <Link href="/rejoindre" className="btn-gold mt-5">
            Contacter la rédaction
          </Link>
        </section>

        <p className="mt-10 font-serif text-sm text-ivory/50">
          Domaine officiel : {editorialPolicy.media.domain}. Pas de mise en
          production sans autorisation du directeur éditorial.
        </p>
      </div>
    </div>
  );
}
