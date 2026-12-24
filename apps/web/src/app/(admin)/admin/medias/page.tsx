import type { Metadata } from "next";
import Link from "next/link";
import { documentaryHref, listAllArticlesForAdmin, libraryDossiers } from "@/lib/cms";
import { publicCopy } from "@/lib/public-copy";

export const metadata: Metadata = {
  title: "Admin · Médias",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

export default function AdminMediaPage() {
  const docs = listAllArticlesForAdmin().filter((a) => a.rubricSlug === "documentaires");
  const assets = libraryDossiers().flatMap((d) => d.assets);
  return (
    <div className="mx-auto max-w-salle px-[4vw] py-14">
      <h1 className="font-display text-4xl text-ivory">Médias et vidéos</h1>
      <p className="mt-3 font-serif text-ivory/65">
        Un lecteur n’est branché que si un identifiant YouTube existe déjà.
      </p>
      <ul className="mt-8 space-y-3">
        {docs.map((d) => (
          <li key={d.id} className="border border-ivory/10 p-4">
            <Link href={documentaryHref(d.slug)} className="text-ivory hover:text-gold">
              {publicCopy(d.title)}
            </Link>
            <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.14em] text-ivory/45">
              {d.youtubeId ? `YouTube ${d.youtubeId}` : "Pas de lien YouTube"}
            </p>
          </li>
        ))}
      </ul>
      <h2 className="mt-12 font-display text-2xl text-ivory">Pièces d’archives</h2>
      <ul className="mt-4 space-y-2 font-serif text-sm text-ivory/70">
        {assets.map((a) => (
          <li key={a.id}>
            {publicCopy(a.title)} · {a.kind}
            {a.isAiReconstitution
              ? " · Reconstitution historique générée par intelligence artificielle."
              : ""}
          </li>
        ))}
      </ul>
    </div>
  );
}
