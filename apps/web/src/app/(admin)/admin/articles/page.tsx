import type { Metadata } from "next";
import Link from "next/link";
import { ContentLabelBadge } from "@/components/cms/ContentLabelBadge";
import { StatusBadge } from "@/components/cms/StatusBadge";
import { listAllArticlesForAdmin, rubricTitle } from "@/lib/cms";
import { publicCopy } from "@/lib/public-copy";

export const metadata: Metadata = {
  title: "Admin · Articles",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

export default function AdminArticlesPage() {
  const articles = listAllArticlesForAdmin();

  return (
    <div className="mx-auto max-w-salle px-[4vw] py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-4xl text-ivory">Articles</h1>
        <Link href="/admin/articles/nouveau" className="btn-gold">
          Nouvel article
        </Link>
      </div>
      <ul className="mt-10 divide-y divide-ivory/10 border-y border-ivory/10">
        {articles.map((a) => (
          <li key={a.id} className="py-6">
            <ContentLabelBadge label={a.contentLabel} />
            <h2 className="mt-2 font-display text-xl text-ivory">
              <Link href={`/admin/articles/${a.id}`}>{publicCopy(a.title)}</Link>
            </h2>
            <p className="mt-1 font-sans text-[10px] uppercase tracking-wider text-ivory/40">
              {rubricTitle(a.rubricSlug)} · /articles/{publicCopy(a.slug.replace(/-/g, " ")).replace(/ /g, "-")}
            </p>
            <div className="mt-2">
              <StatusBadge status={a.status} />
            </div>
          </li>
        ))}
      </ul>
      <Link href="/admin" className="mt-10 inline-block text-gold">
        Tableau de bord
      </Link>
    </div>
  );
}
