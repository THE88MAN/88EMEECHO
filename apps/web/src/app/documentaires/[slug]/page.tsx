import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageMasthead } from "@/components/journal/PageMasthead";
import {
  documentaryHref,
  getDocumentaryBySlug,
  getSourcesByIds,
  listDocumentaries,
} from "@/lib/cms";
import { formatDateFr, publicCopy } from "@/lib/public-copy";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDocumentaryBySlug(slug);
  if (!doc) return { title: "Documentaire" };
  return { title: publicCopy(doc.title), description: publicCopy(doc.synopsis) };
}

export default async function DocumentairePage({ params }: Props) {
  const { slug } = await params;
  const doc = getDocumentaryBySlug(slug);
  if (!doc) notFound();
  const sources = getSourcesByIds(doc.sourceIds);
  const related = listDocumentaries().filter((d) => d.slug !== doc.slug).slice(0, 3);

  return (
    <article className="bg-ink">
      <PageMasthead
        kicker="Documentaire"
        title={publicCopy(doc.title)}
        dek={publicCopy(doc.synopsis)}
      />
      <div className="mx-auto max-w-3xl px-[4vw] py-12">
        <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-ivory/50">
          {doc.theme}
          {doc.publishedAt ? ` · ${formatDateFr(doc.publishedAt)}` : ""}
          {doc.season ? ` · ${doc.season}` : ""}
          {doc.episode ? ` · ${doc.episode}` : ""}
        </p>

        {doc.youtubeId ? (
          <div className="mt-8 aspect-video overflow-hidden border border-ivory/10">
            <iframe
              title={publicCopy(doc.title)}
              src={`https://www.youtube-nocookie.com/embed/${doc.youtubeId}`}
              className="h-full w-full"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="mt-8 border border-ivory/15 bg-ink-soft p-6">
            <p className="font-serif text-ivory/75">
              Aucun lien vidéo public n’est associé à cette production dans le
              projet. Le lecteur n’est pas affiché.
            </p>
          </div>
        )}

        {doc.articleSlug ? (
          <p className="mt-8">
            <Link href={`/articles/${doc.articleSlug}`} className="text-gold hover:underline">
              Lire le texte associé
            </Link>
          </p>
        ) : null}

        {sources.length > 0 && (
          <section className="mt-10 border-t border-ivory/10 pt-6">
            <h2 className="section-kicker">Sources</h2>
            <ul className="mt-3 space-y-2 font-serif text-sm text-ivory/70">
              {sources.map((s) => (
                <li key={s.id}>{publicCopy(s.name)}</li>
              ))}
            </ul>
          </section>
        )}

        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="section-kicker">Associés</h2>
            <ul className="mt-3 space-y-2">
              {related.map((d) => (
                <li key={d.id}>
                  <Link href={documentaryHref(d.slug)} className="text-ivory hover:text-gold">
                    {publicCopy(d.title)}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </article>
  );
}
