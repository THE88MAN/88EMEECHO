import type { Metadata } from "next";
import { CampaignEditor } from "@/components/admin/CampaignEditor";

export const metadata: Metadata = {
  title: "Admin · Campagne",
  robots: { index: false, follow: false },
};

export default function AdminCampaignPage() {
  return (
    <div className="mx-auto max-w-3xl px-[4vw] py-14">
      <h1 className="font-display text-4xl text-ivory">Campagne Ulule</h1>
      <p className="mt-4 max-w-2xl font-serif text-ivory/70">
        Modifier le lien, les textes, la couverture, la vidéo, l’objectif et la
        visibilité. Aucun chiffre n’est publié s’il n’est pas vérifié.
      </p>
      <CampaignEditor />
    </div>
  );
}
