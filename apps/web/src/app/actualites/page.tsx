import type { Metadata } from "next";
import Link from "next/link";
import { PageMasthead } from "@/components/journal/PageMasthead";
import { ArticleCard } from "@/components/cms/ArticleCard";
import { listArticlesByRubric, listPublishedArticles } from "@/lib/cms";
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
  const une = listArticlesByRubric("actualites")[0] ?? listArticlesByRubric("geopolitique")[0];
  let items = listPublishedArticles().filter((a) =>
    ["actualites", "geopolitique"].includes(a.rubricSlug),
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

  return (
    <div className="bg-ink">
      <PageMasthead
        kicker="Rédaction numérique"
        title="Actualités"
        dek="Collecte francophone à partir de sources africaines et caribéennes internes. Validation humaine avant publication. Aucun événement n’est inventé."
      />
      <div className="mx-auto max-w-salle px-[4vw] py-12">
        {une ? (
          <section className="border border-gold/30 bg-ink-soft p-6 md:p-10">
            <p className="section-kicker">La une</p>
            <h2 className="mt-3 font-condensed text-4xl uppercase text-ivory md:text-6xl">
              <Link href={`/articles/${une.slug}`}>{publicCopy(une.title)}</Link>
            </h2>
            <p className="mt-4 max-w-2xl font-serif text-ivory/70">
              {publicCopy(une.dek)}
            </p>
          </section>
        ) : (
          <p className="font-serif text-ivory/65">
            Aucune actualité validée n’est publiée. La rédaction n’invente pas
            d’événement pour remplir la une.
          </p>
        )}

        <form className="mt-10 flex flex-wrap gap-3" method="get">
          <label className="font-sans text-[11px] uppercase tracking-[0.14em] text-ivory/55">
            Catégorie
            <select
              name="categorie"
              defaultValue={sp.categorie ?? ""}
              className="mt-1 block border border-ivory/20 bg-ink-soft px-3 py-2 text-sm text-ivory"
            >
              <option value="">Toutes</option>
              {actualiteCategories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="font-sans text-[11px] uppercase tracking-[0.14em] text-ivory/55">
            Pays
            <input
              name="pays"
              defaultValue={sp.pays ?? ""}
              className="mt-1 block border border-ivory/20 bg-ink-soft px-3 py-2 text-sm text-ivory"
            />
          </label>
          <label className="font-sans text-[11px] uppercase tracking-[0.14em] text-ivory/55">
            Région
            <input
              name="region"
              defaultValue={sp.region ?? ""}
              className="mt-1 block border border-ivory/20 bg-ink-soft px-3 py-2 text-sm text-ivory"
            />
          </label>
          <label className="font-sans text-[11px] uppercase tracking-[0.14em] text-ivory/55">
            Date
            <input
              type="date"
              name="date"
              defaultValue={sp.date ?? ""}
              className="mt-1 block border border-ivory/20 bg-ink-soft px-3 py-2 text-sm text-ivory"
            />
          </label>
          <button type="submit" className="btn-gold self-end">
            Filtrer
          </button>
        </form>

        <section className="mt-12">
          <h2 className="font-condensed text-4xl uppercase text-ivory">
            Dernières informations
          </h2>
          {items.length === 0 ? (
            <p className="mt-6 font-serif text-ivory/60">
              Aucune information publiée ne correspond à ces filtres.
            </p>
          ) : (
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {items.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
