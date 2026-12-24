import type { Metadata } from "next";
import Link from "next/link";
import { PageMasthead } from "@/components/journal/PageMasthead";
import { DocumentaryCover } from "@/components/journal/DocumentaryCover";
import { GeoFilter } from "@/components/journal/GeoFilter";
import {
  documentaryHref,
  filterDocumentaries,
} from "@/lib/cms";
import { listRecommendedDocumentaries } from "@/lib/cms/documentaries";
import { isGeoRegion } from "@/lib/geo";
import { publicCopy } from "@/lib/public-copy";

export const metadata: Metadata = {
  title: "Documentaires",
  description:
    "Bibliothèque audiovisuelle du 88ème Écho — productions déjà présentes dans le journal.",
};

export const dynamic = "force-dynamic";

type Props = {
  searchParams: Promise<{ theme?: string; pays?: string; periode?: string; region?: string }>;
};

export default async function DocumentairesPage({ searchParams }: Props) {
  const sp = await searchParams;
  const docs = filterDocumentaries({
    theme: sp.theme,
    country: sp.pays,
    period: sp.periode,
    region: isGeoRegion(sp.region) ? sp.region : undefined,
  });
  const recommended = listRecommendedDocumentaries().filter(
    (doc) => !isGeoRegion(sp.region) || doc.region === sp.region,
  );
  const featured = docs[0];
  const themes = [...new Set(docs.map((d) => d.theme))];

  return (
    <div className="paper text-ink">
      <PageMasthead
        kicker="Bibliothèque audiovisuelle"
        title="Documentaires"
        dek="Affiches, synopsis et pages permanentes. Un lecteur YouTube n’apparaît que lorsqu’un lien existe déjà dans le projet."
      />
      <div className="mx-auto max-w-salle px-[4vw] py-12">
        {featured ? (
          <Link
            href={documentaryHref(featured.slug)}
            className="card-lift block border border-gold/30 bg-ink p-6 md:p-10"
          >
            <p className="section-kicker">Documentaire à la une</p>
            <div className="mt-4">
              <DocumentaryCover doc={featured} priority tone="dark" />
            </div>
            <h2 className="mt-3 font-condensed text-4xl uppercase text-ivory md:text-6xl">
              {publicCopy(featured.title)}
            </h2>
            <p className="mt-4 max-w-2xl font-serif text-ivory/70">
              {publicCopy(featured.synopsis)}
            </p>
          </Link>
        ) : (
          <p className="font-serif text-ink/60">
            Aucun documentaire au synopsis réel n’est publié. Aucun lien YouTube n’existe dans le projet.
          </p>
        )}

        <div className="mt-10">
        <GeoFilter
          basePath="/documentaires"
          region={sp.region}
          extra={{ theme: sp.theme, pays: sp.pays, periode: sp.periode }}
        />
        </div>
        <form className="mt-6 flex flex-wrap gap-3" method="get">
          <label className="font-sans text-[11px] uppercase tracking-[0.14em] text-ink/60">
            Thématique
            <select
              name="theme"
              defaultValue={sp.theme ?? ""}
              className="mt-1 block border border-ink/20 bg-[#f7f0e2] px-3 py-2 text-sm text-ink"
            >
              <option value="">Toutes</option>
              {themes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
          <label className="font-sans text-[11px] uppercase tracking-[0.14em] text-ink/60">
            Pays
            <input
              name="pays"
              defaultValue={sp.pays ?? ""}
              className="mt-1 block border border-ink/20 bg-[#f7f0e2] px-3 py-2 text-sm text-ink"
            />
          </label>
          <label className="font-sans text-[11px] uppercase tracking-[0.14em] text-ink/60">
            Période
            <input
              name="periode"
              defaultValue={sp.periode ?? ""}
              className="mt-1 block border border-ink/20 bg-[#f7f0e2] px-3 py-2 text-sm text-ink"
            />
          </label>
          <button type="submit" className="btn-gold self-end">
            Filtrer
          </button>
        </form>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {docs.map((doc) => (
            <Link
              key={doc.id}
              href={documentaryHref(doc.slug)}
              className="card-lift border border-ink/15 p-4"
            >
              <DocumentaryCover doc={doc} />
              <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-gold">
                {doc.theme}
                {doc.season ? ` · ${doc.season}` : ""}
              </p>
              <h3 className="mt-2 font-display text-2xl text-ink">
                {publicCopy(doc.title)}
              </h3>
              <p className="mt-2 font-serif text-sm text-ink/60">
                {publicCopy(doc.synopsis)}
              </p>
            </Link>
          ))}
        </div>

        <section className="mt-16">
          <h2 className="font-condensed text-4xl uppercase text-ink">
            Le regard de la rédaction
          </h2>
          <p className="mt-3 max-w-2xl font-serif text-ink/70">
            Documentaires d’autres cinéastes. Ils ne sont pas des productions du
            88ème Écho. Seuls les titres vérifiés sont listés.
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {recommended.map((doc) => (
              <Link
                key={doc.id}
                href={documentaryHref(doc.slug)}
                className="card-lift border border-ink/15 p-4"
              >
                <DocumentaryCover doc={doc} />
                <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-terra">
                  {doc.director} · {doc.year}
                </p>
                <h3 className="mt-2 font-display text-2xl text-ink">{doc.title}</h3>
                <p className="mt-2 font-serif text-sm text-ink/65">{doc.synopsis}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
