import type { Metadata } from "next";
import { PageMasthead } from "@/components/journal/PageMasthead";
import { ArticleCard } from "@/components/cms/ArticleCard";
import { listArticlesByRubric } from "@/lib/cms";

export const metadata: Metadata = { title: "Géopolitique" };
export const dynamic = "force-dynamic";

export default function GeopolitiquePage() {
  const articles = listArticlesByRubric("geopolitique");
  return (
    <div className="paper text-ink">
      <PageMasthead
        kicker="Analyses"
        title="Géopolitique"
        dek="Faits, déclarations et interprétations restent distingués."
      />
      <div className="mx-auto grid max-w-salle gap-5 px-[4vw] py-12 md:grid-cols-2">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
}
