import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleEditor } from "@/components/admin/ArticleEditor";
import { listAllArticlesForAdmin } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Admin · Modifier l’article",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function EditArticlePage({ params }: Props) {
  const { id } = await params;
  const article = listAllArticlesForAdmin().find((a) => a.id === id);
  if (!article) notFound();
  return (
    <div className="mx-auto max-w-salle px-[4vw] py-14">
      <h1 className="font-display text-4xl text-ivory">Modifier l’article</h1>
      <ArticleEditor article={article} />
    </div>
  );
}
