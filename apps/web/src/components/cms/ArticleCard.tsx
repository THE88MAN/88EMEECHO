import Link from "next/link";
import { EditorialVisual } from "@/components/journal/EditorialVisual";
import { articleHref, rubricTitle } from "@/lib/cms";
import type { CmsArticle } from "@/lib/cms/types";
import { formatDateFr, publicCopy } from "@/lib/public-copy";
import { ContentLabelBadge } from "./ContentLabelBadge";

export function ArticleCard({
  article,
  tone = "paper",
}: {
  article: CmsArticle;
  tone?: "dark" | "paper";
}) {
  const paper = tone === "paper";
  return (
    <article
      className={`card-lift border ${
        paper
          ? "border-ink/15 bg-[#f7f0e2] text-ink"
          : "border-ivory/10 bg-ink-soft text-ivory"
      }`}
    >
      <EditorialVisual
        src={article.coverSrc}
        alt={article.coverAlt ?? article.title}
        credit={article.coverCredit}
        caption={
          article.coverCaption
            ? `${article.coverCaption}${article.coverCredit ? ` · ${article.coverCredit}` : ""}`
            : article.coverCredit
        }
        label="Illustration éditoriale — aucun lieu représenté"
        tone={tone}
      />
      <div className="p-4">
        <ContentLabelBadge label={article.contentLabel} />
        <p
          className={`mt-2 font-sans text-[10px] uppercase tracking-[0.18em] ${
            paper ? "text-ink/55" : "text-ivory/45"
          }`}
        >
          {rubricTitle(article.rubricSlug)} · {article.readingTimeMin} min
          {article.publishedAt ? ` · ${formatDateFr(article.publishedAt)}` : ""}
        </p>
        <h2 className="mt-2 font-display text-2xl leading-tight">
          <Link href={articleHref(article)} className="hover:text-terra">
            {publicCopy(article.title)}
          </Link>
        </h2>
        <p className={`mt-2 font-serif text-sm ${paper ? "text-ink/75" : "text-ivory/65"}`}>
          {publicCopy(article.dek)}
        </p>
      </div>
    </article>
  );
}
