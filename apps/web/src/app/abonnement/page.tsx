import type { Metadata } from "next";
import Link from "next/link";
import { PageMasthead } from "@/components/journal/PageMasthead";

export const metadata: Metadata = { title: "Soutenir" };

export default function AbonnementPage() {
  return (
    <div className="paper text-ink">
      <PageMasthead
        kicker="Soutien"
        title="Soutenir le média"
        dek="Aucun paiement n’est ouvert. Le parcours reste honnête."
      />
      <div className="mx-auto max-w-3xl px-[4vw] py-12">
        <p className="font-serif text-ink/75">
          La lecture du journal est libre. Pour signaler une intention de
          soutien, utilisez le formulaire Rejoindre — aucun prélèvement n’est
          effectué.
        </p>
        <Link href="/rejoindre" className="btn-gold mt-6">
          Rejoindre l’Écho
        </Link>
      </div>
    </div>
  );
}
