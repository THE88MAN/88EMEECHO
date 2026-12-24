import type { Metadata } from "next";
import { PageMasthead } from "@/components/journal/PageMasthead";
import { SITE_DOMAIN, SITE_NAME } from "@/lib/distribution";

export const metadata: Metadata = { title: "Mentions légales" };

export default function MentionsLegalesPage() {
  return (
    <div className="paper text-ink">
      <PageMasthead kicker="Informations légales" title="Mentions légales" />
      <div className="mx-auto max-w-3xl space-y-4 px-[4vw] py-12 font-serif text-ink/75">
        <p>
          Éditeur : {SITE_NAME}. Directeur de la publication : Karamba Gassama.
        </p>
        <p>Domaine officiel : {SITE_DOMAIN}.</p>
        <p>
          Hébergement de production : non activé. Aucun déploiement sur 88.com
          n’a été autorisé.
        </p>
        <p>
          Contact : formulaire de la page Rejoindre. Aucune adresse e-mail
          publique n’est inventée ici.
        </p>
      </div>
    </div>
  );
}
