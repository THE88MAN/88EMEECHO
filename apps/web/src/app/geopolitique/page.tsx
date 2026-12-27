import type { Metadata } from "next";
import { PageMasthead } from "@/components/journal/PageMasthead";
import { ArticleCard } from "@/components/cms/ArticleCard";
import { listArticlesByRubric, listJournalArticles } from "@/lib/cms";

export const metadata: Metadata = { title: "Géopolitique" };
export const dynamic = "force-dynamic";

export default function GeopolitiquePage() {
  const rubric = listArticlesByRubric("geopolitique");
  const analyses = listJournalArticles().filter(
    (article) =>
      article.contentLabel === "analyse_geopolitique" &&
      !rubric.some((item) => item.id === article.id),
  );
  const articles = [...rubric, ...analyses];
  return (
    <div className="paper text-ink">
      <PageMasthead
        kicker="Analyses"
        title="Géopolitique"
        dek="Faits, déclarations et interprétations restent distingués."
      />
      <div className="mx-auto grid max-w-salle gap-5 px-[4vw] py-12 md:grid-cols-2">
        {articles.length === 0 ? (
          <p className="font-serif text-ink/60">Aucune analyse publiée.</p>
        ) : (
          articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))
        )}
      </div>
    </div>
  );
}
