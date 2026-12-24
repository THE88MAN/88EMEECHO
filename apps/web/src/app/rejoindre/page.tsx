import type { Metadata } from "next";
import { InquiryForm } from "@/components/InquiryForm";
import { NewsletterForm } from "@/components/NewsletterForm";
import { PageMasthead } from "@/components/journal/PageMasthead";

export const metadata: Metadata = {
  title: "Rejoindre l’Écho",
  description:
    "Newsletter gratuite, soutien, partenariat, témoignage, piste documentaire et contact.",
};

export default function RejoindrePage() {
  return (
    <div className="bg-ink">
      <PageMasthead
        kicker="Communauté"
        title="Rejoindre l’Écho"
        dek="Parcours utilisables et honnêtes. Aucun paiement n’est ouvert, aucun faux succès."
      />
      <div className="mx-auto max-w-3xl space-y-14 px-[4vw] py-12">
        <section>
          <h2 className="font-display text-2xl text-ivory">Newsletter gratuite</h2>
          <p className="mt-2 font-serif text-ivory/70">
            L’adresse est enregistrée. Aucun e-mail n’est envoyé tant que la
            messagerie n’est pas branchée.
          </p>
          <NewsletterForm source="rejoindre" />
        </section>

        <section>
          <h2 className="font-display text-2xl text-ivory">Soutenir le média</h2>
          <p className="mt-2 font-serif text-ivory/70">
            Aucun paiement n’est ouvert. Vous pouvez laisser une intention de
            soutien ; elle sera conservée pour la rédaction, sans prélèvement.
          </p>
          <InquiryForm kind="soutien" submitLabel="Enregistrer mon intention" />
        </section>

        <section>
          <h2 className="font-display text-2xl text-ivory">Devenir partenaire</h2>
          <InquiryForm kind="partenaire" submitLabel="Proposer un partenariat" />
        </section>

        <section>
          <h2 className="font-display text-2xl text-ivory">
            Proposer un témoignage
          </h2>
          <InquiryForm kind="temoignage" submitLabel="Envoyer le témoignage" />
        </section>

        <section>
          <h2 className="font-display text-2xl text-ivory">
            Proposer une piste documentaire
          </h2>
          <InquiryForm kind="piste" submitLabel="Envoyer la piste" />
        </section>

        <section>
          <h2 className="font-display text-2xl text-ivory">
            Contacter la rédaction
          </h2>
          <InquiryForm kind="contact" submitLabel="Envoyer le message" />
        </section>
      </div>
    </div>
  );
}
