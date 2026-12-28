import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SupportBox } from "@/components/campaign/SupportBox";
import { PageMasthead } from "@/components/journal/PageMasthead";
import { DocumentaryCover } from "@/components/journal/DocumentaryCover";
import {
  documentaryHref,
  getDocumentaryBySlug,
  getSourcesByIds,
  listDocumentaries,
} from "@/lib/cms";
import { getCampaignSettings } from "@/lib/campaign/settings";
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
    <article className="paper text-ink">
      <PageMasthead
        kicker="Documentaire"
        title={publicCopy(doc.title)}
        dek={publicCopy(doc.synopsis)}
      />
      <div className="mx-auto max-w-3xl px-[4vw] py-12">
        <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-ink/50">
          {doc.theme}
          {doc.publishedAt ? ` · ${formatDateFr(doc.publishedAt)}` : ""}
          {doc.season ? ` · ${doc.season}` : ""}
          {doc.episode ? ` · ${doc.episode}` : ""}
        </p>

        {doc.youtubeId ? null : (
          <div className="mt-8">
            <DocumentaryCover doc={doc} priority />
          </div>
        )}

        {doc.youtubeId ? (
          <div className="mt-8 aspect-video overflow-hidden border border-ink/15">
            <iframe
              title={publicCopy(doc.title)}
              src={`https://www.youtube-nocookie.com/embed/${doc.youtubeId}`}
              className="h-full w-full"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="mt-8 border border-ivory/15 bg-[#f7f0e2] p-6">
            <p className="font-serif text-ink/75">
              Aucun lien vidéo public n’est associé à cette production. Le
              lecteur n’est pas affiché.
            </p>
          </div>
        )}

        {doc.director ? (
          <p className="mt-4 font-serif text-ink/70">
            {doc.recommended ? "Réalisation" : "Production"} : {doc.director}
            {doc.year ? ` · ${doc.year}` : ""}
            {doc.country ? ` · ${doc.country}` : ""}
          </p>
        ) : null}
        {doc.recommended ? (
          <p className="mt-3 font-serif text-sm text-ink/60">
            Ce documentaire n’est pas une production du 88ème Écho.
            {doc.legalWatchUrl
              ? ""
              : " Aucun lien de visionnage légal n’a été vérifié."}
          </p>
        ) : null}
        {doc.referenceUrl ? (
          <p className="mt-3">
            <a href={doc.referenceUrl} className="text-terra underline">
              Voir la vidéo sur la chaîne
            </a>
          </p>
        ) : null}

        {doc.articleSlug ? (
          <p className="mt-8">
            <Link href={`/articles/${doc.articleSlug}`} className="text-gold hover:underline">
              Lire le texte associé
            </Link>
          </p>
        ) : null}

        {sources.length > 0 && (
          <section className="mt-10 border-t border-ink/15 pt-6">
            <h2 className="section-kicker">Sources</h2>
            <ul className="mt-3 space-y-2 font-serif text-sm text-ink/70">
              {sources.map((s) => (
                <li key={s.id}>{publicCopy(s.name)}</li>
              ))}
            </ul>
          </section>
        )}

        <SupportBox settings={getCampaignSettings()} placement="documentaire" />

        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="section-kicker">Associés</h2>
            <ul className="mt-3 space-y-2">
              {related.map((d) => (
                <li key={d.id}>
                  <Link href={documentaryHref(d.slug)} className="text-ink hover:text-terra">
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
