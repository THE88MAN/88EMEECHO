import type { Metadata } from "next";
import Link from "next/link";
import { PageMasthead } from "@/components/journal/PageMasthead";
import { GeoFilter } from "@/components/journal/GeoFilter";
import { FILM_CATEGORIES, films } from "@/lib/cms/launch-av";
import { isGeoRegion } from "@/lib/geo";

export const metadata: Metadata = {
  title: "Cinéma",
  description: "Le cinéma comme mémoire — cinémathèque éditoriale.",
};

type Props = {
  searchParams: Promise<{ categorie?: string; region?: string }>;
};

export default async function CinemaPage({ searchParams }: Props) {
  const { categorie, region } = await searchParams;
  const items = films.filter((film) => {
    if (categorie && film.category !== categorie) return false;
    if (isGeoRegion(region) && film.region !== region) return false;
    return true;
  }).sort((a, b) => b.year - a.year);

  return (
    <div className="paper text-ink">
      <PageMasthead
        kicker="Cinémathèque"
        title="Le cinéma comme mémoire"
        dek="Films africains, caribéens et des diasporas. Les fiches indiquent le réalisateur, le pays et l’année."
      />
      <div className="mx-auto max-w-salle px-[4vw] py-12">
        <nav className="flex flex-wrap gap-2" aria-label="Catégories de cinéma">
          <Link href="/cinema" className="border border-ink/20 px-3 py-1.5 font-sans text-[10px] uppercase tracking-[0.14em]">
            Tout
          </Link>
          {FILM_CATEGORIES.map((category) => (
            <Link
              key={category}
              href={`/cinema?categorie=${encodeURIComponent(category)}`}
              className={`border px-3 py-1.5 font-sans text-[10px] uppercase tracking-[0.14em] ${
                categorie === category ? "border-gold text-gold" : "border-ink/20 text-ink/70"
              }`}
            >
              {category}
            </Link>
          ))}
        </nav>
        <GeoFilter basePath="/cinema" region={region} extra={{ categorie }} />
        <ol className="mt-8 divide-y divide-ink/10 border-y border-ink/15">
          {items.map((film) => (
            <li key={film.slug} className="grid gap-3 py-5 md:grid-cols-[5.5rem_1fr]">
              <p className="font-condensed text-4xl text-terra">{film.year}</p>
              <div>
                <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-ink/50">
                  {film.director} · {film.country}
                </p>
                <h2 className="mt-1 font-display text-2xl text-ink">
                  <Link href={`/cinema/${film.slug}`} className="hover:text-terra">
                    {film.originalTitle}
                  </Link>
                </h2>
                <p className="mt-2 max-w-3xl font-serif text-sm text-ink/70">{film.synopsis}</p>
              </div>
            </li>
          ))}
        </ol>
        {items.length === 0 ? (
          <p className="mt-8 font-serif text-ink/65">Aucun film vérifié dans ce filtre.</p>
        ) : null}
      </div>
    </div>
  );
}
