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
          Aucun traceur publicitaire tiers n’est installé. Un consentement
          spécifique n’est donc pas requis pour la navigation actuelle.
        </p>
        <p>
          Pour une demande d’accès ou de suppression, utilisez le formulaire de
          contact.
        </p>
      </div>
    </div>
  );
}
