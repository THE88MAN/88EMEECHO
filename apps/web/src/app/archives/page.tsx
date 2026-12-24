import type { Metadata } from "next";
import Link from "next/link";
import { PageMasthead } from "@/components/journal/PageMasthead";
import { listPublishedDossiers } from "@/lib/cms";
import { publicCopy } from "@/lib/public-copy";

export const metadata: Metadata = {
  title: "Archives",
  description:
    "Bibliothèque immersive : documents, photographies, cartes, chronologies et références.",
};

export const dynamic = "force-dynamic";

export default function ArchivesPage() {
  const dossiers = listPublishedDossiers();
  const assets = dossiers.flatMap((d) =>
    d.assets.map((asset) => ({ ...asset, dossier: d })),
  );

  return (
    <div className="bg-ink">
      <PageMasthead
        kicker="Bibliothèque immersive"
        title="Archives"
        dek="Chaque pièce indique sa provenance lorsqu’elle est disponible. Les archives authentiques, les illustrations et les reconstitutions restent distinctes."
      />
      <div className="mx-auto max-w-salle px-[4vw] py-12">
        <div className="grid gap-5 md:grid-cols-2">
          {dossiers.map((d) => (
            <Link
              key={d.id}
              href={`/archives/${d.slug}`}
              className="card-lift border border-ivory/10 bg-ink-soft p-6"
            >
              <p className="section-kicker">Dossier</p>
              <h2 className="mt-2 font-display text-3xl text-ivory">
                {publicCopy(d.title)}
              </h2>
              <p className="mt-3 font-serif text-sm text-ivory/65">
                {publicCopy(d.summary)}
              </p>
            </Link>
          ))}
        </div>

        <section className="mt-14">
          <h2 className="font-condensed text-4xl uppercase text-ivory">
            Documents et images
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {assets.map((asset) => (
              <li key={asset.id} className="border border-ivory/10 p-5">
                <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-gold">
                  {asset.kind}
                  {asset.isAiReconstitution
                    ? " · reconstitution"
                    : " · pièce documentaire"}
                </p>
                <h3 className="mt-2 font-display text-xl text-ivory">
                  {publicCopy(asset.title)}
                </h3>
                <p className="mt-2 font-serif text-sm text-ivory/65">
                  {publicCopy(asset.caption)}
                </p>
                <p className="mt-2 font-serif text-xs text-ivory/45">
                  Origine : {publicCopy(asset.provenance)}
                </p>
                {asset.isAiReconstitution ? (
                  <p className="mt-2 font-serif text-xs text-terra">
                    Reconstitution historique générée par intelligence
                    artificielle.
                  </p>
                ) : null}
                <Link
                  href={`/archives/${asset.dossier.slug}`}
                  className="mt-3 inline-block font-sans text-[10px] uppercase tracking-[0.14em] text-gold"
                >
                  Voir le dossier
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
