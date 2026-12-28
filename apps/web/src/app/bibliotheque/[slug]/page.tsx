import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ShareButtons } from "@/components/ShareButtons";
import {
  articleHref,
  getFacetsByIds,
  getPublishedDossierBySlug,
  getSourcesByIds,
  listPublishedArticles,
  listPublishedDossiers,
  FACET_KIND_FR,
} from "@/lib/cms";
import type { CmsArticle } from "@/lib/cms/types";
import { publicCopy } from "@/lib/public-copy";
import {
  breadcrumbJsonLd,
  dossierMetadata,
} from "@/lib/distribution";

type Props = { params: Promise<{ slug: string }> };

function articlesForDossier(ids: string[]): CmsArticle[] {
  const published = listPublishedArticles();
  return ids
    .map((id) => published.find((a) => a.id === id))
    .filter((a): a is CmsArticle => Boolean(a));
}

export async function generateStaticParams() {
  return listPublishedDossiers().map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = getPublishedDossierBySlug(slug);
  if (!d) return { title: "Dossier" };
  return dossierMetadata(d);
}

export default async function DossierPage({ params }: Props) {
  const { slug } = await params;
  const dossier = getPublishedDossierBySlug(slug);
  if (!dossier) notFound();

  const facets = getFacetsByIds(dossier.facetIds);
  const sources = getSourcesByIds(dossier.sourceIds);
  const articles = articlesForDossier(dossier.articleIds);
  const path = `/bibliotheque/${dossier.slug}`;

  return (
    <div className="paper text-ink">
      <SeoJsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: "/" },
          { name: "Bibliothèque", path: "/bibliotheque" },
          { name: dossier.title, path },
        ])}
      />
      <header className="border-b border-anthracite-light">
        <div className="mx-auto max-w-salle px-[4vw] py-14 md:py-20">
          <p className="section-kicker">Dossier bibliothèque</p>
          <h1 className="mt-3 max-w-4xl font-display text-3xl text-ink md:text-5xl text-balance">
            {publicCopy(dossier.title)}
          </h1>
          <p className="mt-5 max-w-2xl font-serif text-lg text-ink/75">
            {publicCopy(dossier.summary)}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {facets.map((f) => (
              <li key={f.id}>
                <Link
                  href={`/bibliotheque?kind=${f.kind}&facet=${f.slug}`}
                  className="border border-anthracite-light px-2.5 py-1 font-sans text-[10px] uppercase tracking-[0.14em] text-ink/70 hover:border-gold hover:text-terra"
                >
                  {FACET_KIND_FR[f.kind]} · {publicCopy(f.label)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="mx-auto grid max-w-salle gap-12 px-[4vw] py-12 md:grid-cols-[1fr_18rem] md:py-16">
        <div className="space-y-14">
          <section>
            <h2 className="font-display text-2xl text-ink">Présentation</h2>
            <div className="mt-4 space-y-4 whitespace-pre-line font-serif text-base leading-relaxed text-ink/80">
              {publicCopy(dossier.presentation)}
            </div>
          </section>

          {dossier.timeline.length > 0 && (
            <section>
              <h2 className="font-display text-2xl text-ink">Chronologie</h2>
              <ol className="mt-6 space-y-6 border-l border-gold/40 pl-6">
                {dossier.timeline.map((ev) => (
                  <li key={ev.id} className="relative">
                    <span className="absolute -left-[1.65rem] top-1.5 h-2.5 w-2.5 rounded-full bg-gold" />
                    <p className="font-sans text-[10px] uppercase tracking-[0.18em] text-gold/80">
                      {publicCopy(ev.eventDate)}
                    </p>
                    <h3 className="mt-1 font-display text-lg text-ink">
                      {publicCopy(ev.title)}
                    </h3>
                    <p className="mt-1 font-serif text-sm text-ink/65">
                      {publicCopy(ev.body)}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {dossier.assets.length > 0 && (
            <section>
              <h2 className="font-display text-2xl text-ink">
                Documents, photos & cartes
              </h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {dossier.assets.map((a) => (
                  <li
                    key={a.id}
                    className={`border p-4 ${
                      a.isAiReconstitution
                        ? "border-crimson bg-[#f7f0e2]"
                        : "border-anthracite-light bg-[#f7f0e2]"
                    }`}
                  >
                    {a.imageSrc ? (
                      <div className="relative mb-3 h-44 overflow-hidden">
                        <Image
                          src={a.imageSrc}
                          alt={publicCopy(a.title)}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 420px"
                        />
                      </div>
                    ) : null}
                    <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-gold/70">
                      {a.kind}
                      {a.isAiReconstitution ? " · reconstitution IA" : ""}
                    </p>
                    <h3 className="mt-2 font-display text-base text-ink">
                      {publicCopy(a.title)}
                    </h3>
                    <p className="mt-2 font-serif text-sm text-ink/60">
                      {publicCopy(a.caption)}
                    </p>
                    <p className="mt-2 font-sans text-[10px] text-ink/40">
                      Provenance : {publicCopy(a.provenance)}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {dossier.biblio.length > 0 && (
            <section>
              <h2 className="font-display text-2xl text-ink">
                Bibliographie
              </h2>
              <ul className="mt-4 space-y-3">
                {dossier.biblio.map((b) => (
                  <li
                    key={b.id}
                    className="font-serif text-sm text-ink/70"
                  >
                    {publicCopy(b.citation)}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {articles.length > 0 && (
            <section>
              <h2 className="font-display text-2xl text-ink">
                Articles liés
              </h2>
              <ul className="mt-4 divide-y divide-anthracite-light border-y border-anthracite-light">
                {articles.map((a) => (
                  <li key={a.id} className="py-4">
                    <Link
                      href={articleHref(a)}
                      className="font-display text-lg text-ink hover:text-terra"
                    >
                      {publicCopy(a.title)}
                    </Link>
                    <p className="mt-1 font-serif text-sm text-ink/55">
                      {publicCopy(a.dek)}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {dossier.videoTitles.length > 0 && (
            <section>
              <h2 className="font-display text-2xl text-ink">Vidéos</h2>
              <ul className="mt-4 space-y-2">
                {dossier.videoTitles.map((t) => (
                  <li key={t}>
                    <Link
                      href="/documentaires"
                      className="font-serif text-ink/80 hover:text-terra"
                    >
                      {publicCopy(t)}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="space-y-8 md:sticky md:top-28 md:self-start">
          <div className="border border-anthracite-light p-5">
            <h2 className="font-sans text-[11px] uppercase tracking-[0.2em] text-gold">
              Sources
            </h2>
            <ul className="mt-3 space-y-3">
              {sources.map((s) => (
                <li key={s.id} className="font-serif text-sm text-ink/70">
                  {publicCopy(s.name)}
                </li>
              ))}
            </ul>
            <Link
              href="/sources"
              className="mt-4 inline-block font-sans text-[10px] uppercase tracking-[0.16em] text-ink/45 hover:text-terra"
            >
              Catalogue →
            </Link>
          </div>
          <ShareButtons path={path} title={publicCopy(dossier.title)} />
          <Link
            href="/bibliotheque"
            className="inline-block font-sans text-[11px] uppercase tracking-[0.2em] text-gold"
          >
            ← Tous les dossiers
          </Link>
        </aside>
      </div>
    </div>
  );
}
