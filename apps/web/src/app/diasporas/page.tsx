import type { Metadata } from "next";
import { PageMasthead } from "@/components/journal/PageMasthead";
import { ArticleCard } from "@/components/cms/ArticleCard";
import { listArticlesByRubric } from "@/lib/cms";

export const metadata: Metadata = { title: "Diasporas" };
export const dynamic = "force-dynamic";

export default function DiasporasPage() {
  const articles = listArticlesByRubric("diasporas");
  return (
    <div className="paper text-ink">
      <PageMasthead
        kicker="Afrique et diasporas"
        title="Diasporas"
        dek="Mémoires, trajectoires et transmissions."
      />
      <div className="mx-auto grid max-w-salle gap-5 px-[4vw] py-12 md:grid-cols-2">
        {articles.length === 0 ? (
          <p className="font-serif text-ink/60">Aucun article publié.</p>
        ) : (
          articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))
        )}
      </div>
    </div>
  );
}
