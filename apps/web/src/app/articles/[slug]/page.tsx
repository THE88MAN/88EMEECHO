import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SupportBox } from "@/components/campaign/SupportBox";
import { ContentLabelBadge } from "@/components/cms/ContentLabelBadge";
import { EditorialVisual } from "@/components/journal/EditorialVisual";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ShareButtons } from "@/components/ShareButtons";
import {
  articleHref,
  getPublishedArticleBySlug,
  getSourcesByIds,
  listPublishedArticles,
  listPublicCorrections,
  rubricTitle,
} from "@/lib/cms";
import { formatArticleParagraph } from "@/lib/cms/rich-text";
import {
  articleJsonLd,
  articleMetadata,
  breadcrumbJsonLd,
} from "@/lib/distribution";
import { getCampaignSettings } from "@/lib/campaign/settings";
import { formatDateFr, publicCopy } from "@/lib/public-copy";

type Props = { params: Promise<{ slug: string }> };
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getPublishedArticleBySlug(slug);
  if (!article) return { title: "Article" };
  return articleMetadata({
    ...article,
    title: publicCopy(article.title),
    dek: publicCopy(article.dek),
  });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getPublishedArticleBySlug(slug);
  if (!article) notFound();

  const sources = getSourcesByIds(article.sourceIds);
  const corrections = listPublicCorrections().filter(
    (c) => c.articleId === article.id,
  );
  const paragraphs = article.body.split(/\n\n+/);
  const headings = paragraphs
    .filter((b) => b.startsWith("## "))
    .map((b) => publicCopy(b.replace(/^##\s+/, "")));
  const related = listPublishedArticles()
    .filter((a) => a.id !== article.id && a.rubricSlug === article.rubricSlug)
    .slice(0, 3);
  const path = `/articles/${article.slug}`;
  const title = publicCopy(article.title);

  return (
    <article className="paper text-ink">
      <SeoJsonLd
        data={[
          articleJsonLd({ ...article, title, dek: publicCopy(article.dek) }),
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            {
              name: rubricTitle(article.rubricSlug),
              path: `/${article.rubricSlug}`,
            },
            { name: title, path },
          ]),
        ]}
      />
      <header className="border-b border-ink/10">
        <div className="mx-auto max-w-3xl px-[4vw] py-14 md:py-20">
          <ContentLabelBadge label={article.contentLabel} />
          <p className="mt-3 font-sans text-[11px] uppercase tracking-[0.2em] text-ink/50">
            {rubricTitle(article.rubricSlug)} · {article.readingTimeMin} min ·{" "}
            {publicCopy(article.authorName)}
          </p>
          <h1 className="mt-4 font-display text-3xl leading-tight text-ink md:text-5xl text-balance">
            {title}
          </h1>
          <p className="mt-5 font-serif text-lg italic text-ink/75 md:text-xl">
            {publicCopy(article.dek)}
          </p>
          <p className="mt-4 font-sans text-[11px] uppercase tracking-[0.14em] text-ink/45">
            Publié le {formatDateFr(article.publishedAt)} · Mis à jour le{" "}
            {formatDateFr(article.updatedAt)}
          </p>
          <div className="mt-6 h-px w-16 bg-terra" />
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-[4vw] py-12 md:py-16">
        <div className="mb-10">
          <EditorialVisual
            src={article.coverSrc}
            alt={article.coverAlt ?? title}
            credit={article.coverCredit}
            caption={
              article.coverCaption
                ? `${article.coverCaption}${article.coverCredit ? ` · ${article.coverCredit}` : ""}`
                : article.coverCredit
            }
            label="Illustration éditoriale — aucun lieu représenté"
            hero
          />
          {article.country || article.sourceDate ? (
            <p className="mb-8 font-sans text-[11px] uppercase tracking-[0.14em] text-ink/50">
              {article.country ? `Pays : ${article.country}` : ""}
              {article.sourceDate ? ` · Date des sources : ${article.sourceDate}` : ""}
            </p>
          ) : null}
        </div>

        {headings.length > 1 ? (
          <nav className="mb-10 border border-ink/15 bg-[#f7f0e2] p-4" aria-label="Sommaire">
            <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-terra">Sommaire</p>
            <ol className="mt-3 list-decimal space-y-1 pl-5 font-serif text-sm text-ink/75">
              {headings.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div className="space-y-5 font-serif text-base leading-relaxed text-ink/85 md:text-lg">
          {paragraphs.map((block, i) => {
            const clean = publicCopy(block);
            if (block.startsWith("## ")) {
              return (
                <h2 key={i} className="pt-4 font-display text-2xl text-ink">
                  {publicCopy(block.replace(/^##\s+/, ""))}
                </h2>
              );
            }
            if (block.startsWith("### ")) {
              return (
                <h3 key={i} className="font-display text-xl text-ink/90">
                  {publicCopy(block.replace(/^###\s+/, ""))}
                </h3>
              );
            }
            return (
              <p
                key={i}
                dangerouslySetInnerHTML={{
                  __html: formatArticleParagraph(clean),
                }}
              />
            );
          })}
        </div>

        {sources.length > 0 && (
          <section className="mt-14 border-t border-ink/10 pt-8">
            <h2 className="font-sans text-[11px] uppercase tracking-[0.24em] text-terra">Sources consultées</h2>
            <ul className="mt-4 space-y-3">
              {sources.map((s) => (
                <li key={s.id} className="font-serif text-sm text-ink/70">
                  <span className="text-ink">{publicCopy(s.name)}</span>
                  <span className="text-ink/45"> — {s.category}</span>
                  {s.description ? (
                    <span className="block text-ink/50">
                      {publicCopy(s.description)}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
            <Link
              href="/sources"
              className="mt-4 inline-block font-sans text-[11px] uppercase tracking-[0.18em] text-gold"
            >
              Catalogue des sources
            </Link>
          </section>
        )}

        {corrections.length > 0 && (
          <section className="mt-10 border border-terra/40 bg-[#f7f0e2] p-5">
            <h2 className="font-sans text-[11px] uppercase tracking-[0.2em] text-ink/70">
              Corrections publiques
            </h2>
            <ul className="mt-3 space-y-3">
              {corrections.map((c) => (
                <li key={c.id}>
                  <p className="font-serif text-sm text-ink">
                    {publicCopy(c.summary)}
                  </p>
                  <p className="mt-1 font-sans text-[10px] uppercase tracking-widest text-ink/40">
                    {formatDateFr(c.publishedAt)}
                  </p>
                </li>
              ))}
            </ul>
            <Link
              href="/corrections"
              className="mt-3 inline-block font-sans text-[11px] uppercase tracking-[0.18em] text-gold"
            >
              Historique complet
            </Link>
          </section>
        )}

        <div className="mt-14">
          <ShareButtons path={path} title={title} />
        </div>

        <SupportBox settings={getCampaignSettings()} placement="article" />

        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="section-kicker">Articles associés</h2>
            <ul className="mt-4 space-y-2">
              {related.map((a) => (
                <li key={a.id}>
                  <Link href={articleHref(a)} className="text-ink hover:text-terra">
                    {publicCopy(a.title)}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <nav className="mt-10 flex flex-wrap gap-6 border-t border-ink/10 pt-8">
          <Link
            href={`/${article.rubricSlug}`}
            className="font-sans text-[11px] uppercase tracking-[0.2em] text-gold"
          >
            {rubricTitle(article.rubricSlug)}
          </Link>
          <Link
            href="/archives"
            className="font-sans text-[11px] uppercase tracking-[0.2em] text-ink/50 hover:text-terra"
          >
            Archives
          </Link>
          <Link
            href="/feed.xml"
            className="font-sans text-[11px] uppercase tracking-[0.2em] text-ink/50 hover:text-terra"
          >
            RSS
          </Link>
        </nav>
      </div>
    </article>
  );
}
