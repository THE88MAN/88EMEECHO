import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { listAllArticlesForAdmin } from "@/lib/cms";
import { formatArticleParagraph } from "@/lib/cms/rich-text";
import { publicCopy } from "@/lib/public-copy";

export const metadata: Metadata = {
  title: "Admin · Prévisualisation",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function PreviewArticlePage({ params }: Props) {
  const { id } = await params;
  const article = listAllArticlesForAdmin().find((a) => a.id === id);
  if (!article) notFound();
  return (
    <article className="mx-auto max-w-3xl px-[4vw] py-14">
      <p className="section-kicker">Prévisualisation · {article.status}</p>
      <h1 className="mt-3 font-display text-4xl text-ivory">{publicCopy(article.title)}</h1>
      <p className="mt-4 font-serif text-lg text-ivory/75">{publicCopy(article.dek)}</p>
      <div className="mt-8 space-y-4 font-serif text-ivory/85">
        {article.body.split(/\n\n+/).map((block, i) => (
          <p
            key={i}
            dangerouslySetInnerHTML={{ __html: formatArticleParagraph(block) }}
          />
        ))}
      </div>
    </article>
  );
}
