import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageMasthead } from "@/components/journal/PageMasthead";
import { getFilm } from "@/lib/cms/launch-av";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const film = getFilm(slug);
  return { title: film?.originalTitle ?? "Film" };
}

export default async function FilmPage({ params }: Props) {
  const { slug } = await params;
  const film = getFilm(slug);
  if (!film) notFound();

  return (
    <article className="paper text-ink">
      <PageMasthead kicker="Cinéma" title={film.originalTitle} dek={film.synopsis} />
      <div className="mx-auto max-w-3xl space-y-4 px-[4vw] py-12 font-serif text-ink/80">
        <p>Réalisation : {film.director}</p>
        <p>Pays : {film.country}</p>
        <p>Année : {film.year}</p>
        <p>Durée : {film.runtimeMin ? `${film.runtimeMin} minutes` : "non indiquée"}</p>
        {film.language.startsWith("Langues non") ? null : <p>Langue : {film.language}</p>}
        <p>Genre : {film.genre}</p>
        <p>{film.context}</p>
        {film.distinction ? <p>Distinction vérifiée : {film.distinction}</p> : null}
        <p>
          Affiche officielle : non publiée, faute de licence d’usage vérifiée.
        </p>
        <p>
          Visionnage légal :{" "}
          {film.legalWatchUrl ? (
            <a href={film.legalWatchUrl} className="text-terra underline">
              lien vérifié
            </a>
          ) : (
            "aucun lien légal vérifié pour cette fiche."
          )}
        </p>
        <p>
          Référence :{" "}
          <a href={film.wikipediaUrl} className="text-terra underline">
            {film.wikipediaUrl}
          </a>
        </p>
        <Link href="/cinema" className="btn-ink mt-4 inline-flex">
          Retour au cinéma
        </Link>
      </div>
    </article>
  );
}
