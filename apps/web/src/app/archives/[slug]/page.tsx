import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageMasthead } from "@/components/journal/PageMasthead";
import {
  articleHref,
  getPublishedDossierBySlug,
  getSourcesByIds,
  listPublishedArticles,
} from "@/lib/cms";
import { publicCopy } from "@/lib/public-copy";

type Props = { params: Promise<{ slug: string }> };
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = getPublishedDossierBySlug(slug);
  return { title: d ? publicCopy(d.title) : "Archive" };
}

export default async function ArchiveDossierPage({ params }: Props) {
  const { slug } = await params;
  const dossier = getPublishedDossierBySlug(slug);
  if (!dossier) notFound();
  const sources = getSourcesByIds(dossier.sourceIds);
  const articles = listPublishedArticles().filter((a) =>
    dossier.articleIds.includes(a.id),
  );

  return (
    <article className="paper text-ink">
      <PageMasthead
        kicker="Dossier d’archives"
        title={publicCopy(dossier.title)}
        dek={publicCopy(dossier.summary)}
      />
      <div className="mx-auto max-w-3xl px-[4vw] py-12">
        <div className="space-y-4 font-serif text-ink/80">
          {publicCopy(dossier.presentation)
            .split(/\n\n+/)
            .map((p) => (
              <p key={p}>{p}</p>
            ))}
        </div>

        <section className="mt-12">
          <h2 className="section-kicker">Chronologie</h2>
          <ol className="mt-4 space-y-4 border-l border-gold/40 pl-5">
            {dossier.timeline.map((ev) => (
              <li key={ev.id}>
                <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-gold">
                  {publicCopy(ev.eventDate)}
                </p>
                <p className="font-display text-xl text-ink">
                  {publicCopy(ev.title)}
                </p>
                <p className="font-serif text-sm text-ink/65">
                  {publicCopy(ev.body)}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12">
          <h2 className="section-kicker">Pièces</h2>
          <ul className="mt-4 space-y-4">
            {dossier.assets.map((asset) => (
              <li key={asset.id} className="border border-ink/15 p-4">
                <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-gold">
                  {asset.kind}
                </p>
                <h3 className="mt-1 font-display text-xl text-ink">
                  {publicCopy(asset.title)}
                </h3>
                <p className="mt-2 font-serif text-sm text-ink/65">
                  {publicCopy(asset.caption)}
                </p>
                <p className="mt-1 break-all font-serif text-xs text-ink/45">
                  Origine : {publicCopy(asset.provenance)}
                </p>
                {asset.imageSrc ? (
                  <div className="relative mt-3 h-52 overflow-hidden">
                    <Image
                      src={asset.imageSrc}
                      alt={publicCopy(asset.title)}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 640px"
                    />
                  </div>
                ) : null}
                {asset.credit ? (
                  <p className="mt-1 text-xs text-ink/55">
                    Crédit : {asset.credit}
                    {asset.license ? ` · ${asset.license}` : ""}
                  </p>
                ) : null}
                {asset.isAiReconstitution ? (
                  <p className="mt-2 text-sm text-terra">
                    Reconstitution historique générée par intelligence
                    artificielle.
                  </p>
                ) : (
                  <p className="mt-2 text-xs text-ink/40">
                    Conditions de réutilisation :{" "}
                    {asset.reuseTerms ??
                      "non renseignées dans le fonds actuel."}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="section-kicker">Bibliographie</h2>
          <ul className="mt-3 space-y-2 font-serif text-sm text-ink/70">
            {dossier.biblio.map((b) => (
              <li key={b.id}>{publicCopy(b.citation)}</li>
            ))}
          </ul>
        </section>

        {sources.length > 0 && (
          <section className="mt-10">
            <h2 className="section-kicker">Sources</h2>
            <ul className="mt-3 space-y-2 font-serif text-sm text-ink/70">
              {sources.map((s) => (
                <li key={s.id}>{publicCopy(s.name)}</li>
              ))}
            </ul>
          </section>
        )}

        {articles.length > 0 && (
          <section className="mt-10">
            <h2 className="section-kicker">Articles liés</h2>
            <ul className="mt-3 space-y-2">
              {articles.map((a) => (
                <li key={a.id}>
                  <Link href={articleHref(a)} className="text-gold hover:underline">
                    {publicCopy(a.title)}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-10">
          <Link href="/archives" className="btn-ghost">
            Retour aux archives
          </Link>
        </p>
      </div>
    </article>
  );
}
