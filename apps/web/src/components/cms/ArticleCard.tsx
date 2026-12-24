import Link from "next/link";
import { articleHref, rubricTitle } from "@/lib/cms";
import type { CmsArticle } from "@/lib/cms/types";
import { formatDateFr, publicCopy } from "@/lib/public-copy";
import { ContentLabelBadge } from "./ContentLabelBadge";

export function ArticleCard({
  article,
  tone = "dark",
}: {
  article: CmsArticle;
  tone?: "dark" | "paper";
}) {
  const paper = tone === "paper";
  return (
    <article
      className={`card-lift border p-4 ${
        paper
          ? "border-ink/10 bg-ivory text-ink"
          : "border-ivory/10 bg-ink-soft text-ivory"
      }`}
    >
      <div
        className={`mb-4 h-36 ${
          paper ? "bg-ink/10" : "bg-gradient-to-br from-terra/30 to-indigo/30"
        }`}
        aria-hidden
      />
      <ContentLabelBadge label={article.contentLabel} />
      <p
        className={`mt-2 font-sans text-[10px] uppercase tracking-[0.18em] ${
          paper ? "text-ink/50" : "text-ivory/45"
        }`}
      >
        {rubricTitle(article.rubricSlug)} · {article.readingTimeMin} min
        {article.publishedAt ? ` · ${formatDateFr(article.publishedAt)}` : ""}
      </p>
      <h2 className="mt-2 font-display text-2xl leading-tight">
        <Link href={articleHref(article)} className="hover:text-gold">
          {publicCopy(article.title)}
        </Link>
      </h2>
      <p className={`mt-2 font-serif text-sm ${paper ? "text-ink/70" : "text-ivory/65"}`}>
        {publicCopy(article.dek)}
      </p>
    </article>
  );
}
