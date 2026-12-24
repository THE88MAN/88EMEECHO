import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/cms/ArticleCard";
import { PageMasthead } from "@/components/journal/PageMasthead";
import {
  documentaryHref,
  listJournalArticles,
  listPublishedDossiers,
} from "@/lib/cms";
import { listOriginalDocumentaries, listRecommendedDocumentaries } from "@/lib/cms/documentaries";
import { films } from "@/lib/cms/launch-av";

export const metadata: Metadata = {
  title: "Caraïbes et Antilles",
  description:
    "Actualités, histoire, films, documentaires et archives des Caraïbes et des Antilles.",
};

export const dynamic = "force-dynamic";

export default function CaraibesPage() {
  const articles = listJournalArticles().filter((a) => a.region === "caraibes-antilles");
  const dossiers = listPublishedDossiers().filter((d) => d.region === "caraibes-antilles");
  const caribbeanFilms = films.filter((f) => f.region === "caraibes-antilles");
  const docs = [
    ...listOriginalDocumentaries(),
    ...listRecommendedDocumentaries(),
  ].filter((d) => d.region === "caraibes-antilles");

  return (
    <div className="paper text-ink">
      <PageMasthead
        kicker="Couverture permanente"
        title="Caraïbes et Antilles"
        dek="Les diasporas ne sont pas secondaires. Rien n’est inventé pour remplir une rubrique."
      />
      <div className="mx-auto max-w-salle space-y-14 px-[4vw] py-12">
        <section>
          <h2 className="font-condensed text-4xl uppercase text-ink">Actualités et histoire</h2>
          {articles.length === 0 ? (
            <p className="mt-4 font-serif text-ink/65">Aucun article vérifié pour le moment.</p>
          ) : (
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          )}
        </section>
        <section>
          <h2 className="font-condensed text-4xl uppercase text-ink">Films</h2>
          <ul className="mt-4 space-y-2">
            {caribbeanFilms.map((film) => (
              <li key={film.slug}>
                <Link href={`/cinema/${film.slug}`} className="text-ink hover:text-terra">
                  {film.originalTitle} · {film.director} · {film.year}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="font-condensed text-4xl uppercase text-ink">Documentaires</h2>
          <ul className="mt-4 space-y-2">
            {docs.map((doc) => (
              <li key={doc.id}>
                <Link href={documentaryHref(doc.slug)} className="text-ink hover:text-terra">
                  {doc.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="font-condensed text-4xl uppercase text-ink">Archives</h2>
          <ul className="mt-4 space-y-2">
            {dossiers.map((dossier) => (
              <li key={dossier.id}>
                <Link href={`/archives/${dossier.slug}`} className="text-ink hover:text-terra">
                  {dossier.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
