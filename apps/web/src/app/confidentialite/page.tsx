import type { Metadata } from "next";
import { PageMasthead } from "@/components/journal/PageMasthead";

export const metadata: Metadata = { title: "Confidentialité" };

export default function ConfidentialitePage() {
  return (
    <div className="paper text-ink">
      <PageMasthead kicker="Données" title="Confidentialité" />
      <div className="mx-auto max-w-3xl space-y-4 px-[4vw] py-12 font-serif text-ink/75">
        <p>
          Les adresses de newsletter et les messages envoyés via Rejoindre sont
          enregistrés pour la rédaction. Ils ne sont pas revendus.
        </p>
        <p>
          Aucun traceur publicitaire n’est installé pour la lecture du journal.
          La mesure des clics vers la campagne Ulule, et l’affichage du widget
          officiel Ulule, ne commencent qu’après votre accord. Ce choix est
          conservé dans un cookie du site. Les contributions et les paiements
          se font uniquement sur Ulule.
        </p>
        <p>
          Vous pouvez refuser cette mesure. Les boutons vers la campagne
          restent utilisables.
        </p>
        <p>
          Pour une demande d’accès ou de suppression, utilisez le formulaire de
          contact.
        </p>
      </div>
    </div>
  );
}
