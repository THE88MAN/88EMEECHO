import type { Metadata } from "next";
import Link from "next/link";
import { PageMasthead } from "@/components/journal/PageMasthead";
import { EditorialVisual } from "@/components/journal/EditorialVisual";
import { GeoFilter } from "@/components/journal/GeoFilter";
import { getUneArticle, listArticlesByRubric, listJournalArticles } from "@/lib/cms";
import { isGeoRegion } from "@/lib/geo";
import { actualiteCategories } from "@/lib/nav";
import { publicCopy } from "@/lib/public-copy";

export const metadata: Metadata = {
  title: "Actualités",
  description:
    "Rédaction numérique — informations contemporaines vérifiées, publiées après validation humaine.",
};

export const dynamic = "force-dynamic";

type Props = {
  searchParams: Promise<{
    categorie?: string;
    pays?: string;
    region?: string;
    date?: string;
  }>;
};

export default async function ActualitesPage({ searchParams }: Props) {
  const sp = await searchParams;
  const homepageUne = getUneArticle();
  const une =
    homepageUne && ["actualites", "diasporas", "geopolitique"].includes(homepageUne.rubricSlug)
      ? homepageUne
      : (listArticlesByRubric("actualites")[0] ?? listArticlesByRubric("geopolitique")[0]);
  let items = listJournalArticles().filter((a) =>
    ["actualites", "geopolitique", "diasporas"].includes(a.rubricSlug),
  );

  if (sp.categorie === "Géopolitique") {
    items = items.filter((a) => a.rubricSlug === "geopolitique");
  } else if (sp.categorie === "Diasporas") {
    items = listArticlesByRubric("diasporas");
  } else if (sp.categorie) {
    items = items.filter((a) =>
      `${a.title} ${a.dek}`.toLowerCase().includes(sp.categorie!.toLowerCase()),
    );
  }

  if (sp.date) {
    items = items.filter((a) => (a.publishedAt ?? "").startsWith(sp.date!));
  }
  if (sp.pays) {
    items = items.filter((a) =>
      (a.country ?? "").toLowerCase().includes(sp.pays!.toLowerCase()),
    );
  }
  if (isGeoRegion(sp.region)) {
    items = items.filter((a) => a.region === sp.region);
  }

  const filtered = Boolean(sp.categorie || sp.date || sp.pays || sp.region);
  const lead = filtered
    ? items.find((article) => article.id === une?.id) ?? items[0]
    : une;

  return (
    <div className="paper text-ink">
      <PageMasthead
        kicker="Rédaction numérique"
        title="Actualités"
        dek="Informations contemporaines d’Afrique, des Caraïbes et des diasporas."
      />
      <div className="mx-auto max-w-salle px-[4vw] py-12">
        {lead ? (
          <section className="border border-gold/30 bg-[#f7f0e2] p-5 md:p-8">
            <p className="section-kicker">La une</p>
            <div className="mt-4">
              <EditorialVisual
                src={lead.coverSrc}
                alt={lead.coverAlt ?? lead.title}
                credit={lead.coverCredit}
                caption={
                  lead.coverCaption
                    ? `${lead.coverCaption}${lead.coverCredit ? ` · ${lead.coverCredit}` : ""}`
                    : lead.coverCredit
                }
                label="Illustration éditoriale — aucun lieu représenté"
                tall
                tone="paper"
              />
            </div>
            <h2 className="mt-3 font-condensed text-2xl uppercase leading-tight text-ink md:text-4xl">
              <Link href={`/articles/${lead.slug}`}>{publicCopy(lead.title)}</Link>
            </h2>
            <p className="mt-4 max-w-2xl font-serif text-ink/70">
              {publicCopy(lead.dek)}
            </p>
          </section>
        ) : (
          <p className="font-serif text-ink/65">
            Aucune actualité validée n’est publiée. La rédaction n’invente pas
            d’événement pour remplir la une.
          </p>
        )}

        <GeoFilter
          basePath="/actualites"
          region={sp.region}
          extra={{ categorie: sp.categorie, pays: sp.pays, date: sp.date }}
        />

        <form className="mt-10 flex flex-wrap gap-3" method="get">
          <label className="font-sans text-[11px] uppercase tracking-[0.14em] text-ink/55">
            Catégorie
            <select
              name="categorie"
              defaultValue={sp.categorie ?? ""}
              className="mt-1 block border border-ink/20 bg-[#f7f0e2] px-3 py-2 text-sm text-ink"
            >
              <option value="">Toutes</option>
              {actualiteCategories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="font-sans text-[11px] uppercase tracking-[0.14em] text-ink/55">
            Pays
            <input
              name="pays"
              defaultValue={sp.pays ?? ""}
              className="mt-1 block border border-ink/20 bg-[#f7f0e2] px-3 py-2 text-sm text-ink"
            />
          </label>
          <label className="font-sans text-[11px] uppercase tracking-[0.14em] text-ink/55">
            Région
            <input
              name="region"
              defaultValue={sp.region ?? ""}
              className="mt-1 block border border-ink/20 bg-[#f7f0e2] px-3 py-2 text-sm text-ink"
            />
          </label>
          <label className="font-sans text-[11px] uppercase tracking-[0.14em] text-ink/55">
            Date
            <input
              type="date"
              name="date"
              defaultValue={sp.date ?? ""}
              className="mt-1 block border border-ink/20 bg-[#f7f0e2] px-3 py-2 text-sm text-ink"
            />
          </label>
          <button type="submit" className="btn-gold self-end">
            Filtrer
          </button>
        </form>

        <section className="mt-12">
          <h2 className="font-condensed text-4xl uppercase text-ink">
            Dernières informations
          </h2>
          {items.length === 0 ? (
            <p className="mt-6 font-serif text-ink/60">
              Aucune information publiée ne correspond à ces filtres.
            </p>
          ) : (
            <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/15">
              {items.map((article) => (
                <li key={article.id} className="grid gap-4 py-5 md:grid-cols-[14rem_1fr]">
                  <Link href={`/articles/${article.slug}`} className="block">
                    <EditorialVisual
                      src={article.coverSrc}
                      alt={article.coverAlt ?? article.title}
                      credit={article.coverCredit}
                      caption={article.coverCredit}
                      label="Illustration éditoriale — aucun lieu représenté"
                      tone="paper"
                    />
                  </Link>
                  <div>
                    <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-terra">
                      {article.country}
                    </p>
                    <Link
                      href={`/articles/${article.slug}`}
                      className="mt-1 block font-display text-2xl text-ink hover:text-terra"
                    >
                      {publicCopy(article.title)}
                    </Link>
                    <p className="mt-2 font-serif text-sm text-ink/70">
                      {publicCopy(article.dek)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
