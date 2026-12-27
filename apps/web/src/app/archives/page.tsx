import type { Metadata } from "next";
import Link from "next/link";
import { PageMasthead } from "@/components/journal/PageMasthead";
import Image from "next/image";
import { GeoFilter } from "@/components/journal/GeoFilter";
import { listPublishedDossiers } from "@/lib/cms";
import { isGeoRegion } from "@/lib/geo";
import { publicCopy } from "@/lib/public-copy";

export const metadata: Metadata = {
  title: "Archives",
  description:
    "Bibliothèque immersive : documents, photographies, cartes, chronologies et références.",
};

export const dynamic = "force-dynamic";

export default async function ArchivesPage({
  searchParams,
}: {
  searchParams: Promise<{ region?: string }>;
}) {
  const { region } = await searchParams;
  const dossiers = listPublishedDossiers().filter(
    (d) => !isGeoRegion(region) || d.region === region,
  );
  const assets = dossiers.flatMap((d) =>
    d.assets.map((asset) => ({ ...asset, dossier: d })),
  );

  return (
    <div className="paper text-ink">
      <PageMasthead
        kicker="Bibliothèque immersive"
        title="Archives"
        dek="Chaque pièce indique sa provenance lorsqu’elle est disponible. Les archives authentiques, les illustrations et les reconstitutions restent distinctes."
      />
      <div className="mx-auto max-w-salle px-[4vw] py-12">
        <GeoFilter basePath="/archives" region={region} />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {dossiers.map((d) => (
            <Link
              key={d.id}
              href={`/archives/${d.slug}`}
              className="card-lift border border-ink/15 bg-[#f7f0e2] p-6"
            >
              {d.assets[0]?.imageSrc ? (
                <div className="relative mb-4 h-44 overflow-hidden">
                  <Image
                    src={d.assets[0].imageSrc}
                    alt={publicCopy(d.assets[0].title)}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 480px"
                  />
                </div>
              ) : null}
              <p className="section-kicker">Dossier</p>
              <h2 className="mt-2 font-display text-3xl text-ink">
                {publicCopy(d.title)}
              </h2>
              <p className="mt-3 font-serif text-sm text-ink/65">
                {publicCopy(d.summary)}
              </p>
            </Link>
          ))}
        </div>

        <section className="mt-14">
          <h2 className="font-condensed text-4xl uppercase text-ink">
            Documents et images
          </h2>
          {assets.length === 0 ? (
            <p className="mt-6 max-w-2xl font-serif text-ink/70">
              Aucun document d’archives réel n’est publié. Les archives
              authentiques, les illustrations et les reconstitutions resteront
              distinguées dès qu’une pièce vérifiable sera ajoutée.
            </p>
          ) : (
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {assets.map((asset) => (
              <li key={asset.id} className="border border-ink/15 p-5">
                {asset.imageSrc ? (
                  <div className="relative mb-4 h-44 overflow-hidden">
                    <Image
                      src={asset.imageSrc}
                      alt={publicCopy(asset.title)}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 480px"
                    />
                  </div>
                ) : null}
                <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-gold">
                  {asset.kind}
                  {asset.isAiReconstitution
                    ? " · reconstitution"
                    : " · pièce documentaire"}
                </p>
                <h3 className="mt-2 font-display text-xl text-ink">
                  {publicCopy(asset.title)}
                </h3>
                <p className="mt-2 font-serif text-sm text-ink/65">
                  {publicCopy(asset.caption)}
                </p>
                <p className="mt-2 break-all font-serif text-xs text-ink/45">
                  Origine : {publicCopy(asset.provenance)}
                </p>
                {asset.credit ? (
                  <p className="mt-1 font-serif text-xs text-ink/55">
                    Crédit : {asset.credit}
                    {asset.license ? ` · ${asset.license}` : ""}
                  </p>
                ) : null}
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
          )}
        </section>
      </div>
    </div>
  );
}
