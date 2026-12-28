import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArticleCard } from "@/components/cms/ArticleCard";
import { DocumentaryCover } from "@/components/journal/DocumentaryCover";
import { EditorialVisual } from "@/components/journal/EditorialVisual";
import { PageMasthead } from "@/components/journal/PageMasthead";
import {
  documentaryHref,
  listJournalArticles,
  listPublishedDossiers,
} from "@/lib/cms";
import { listOriginalDocumentaries, listRecommendedDocumentaries } from "@/lib/cms/documentaries";
import { films } from "@/lib/cms/launch-av";
import { CARIBBEAN_COUNTRIES } from "@/lib/geo";

export const metadata: Metadata = {
  title: "Caraïbes et Antilles",
  description:
    "Haïti, République dominicaine, Antilles, Caraïbes et diasporas : articles, films, documentaires et archives déjà publiés.",
};

export const dynamic = "force-dynamic";

function mentions(country: string, haystack: string): boolean {
  return haystack.toLowerCase().includes(country.toLowerCase());
}

export default function CaraibesPage() {
  const articles = listJournalArticles().filter((a) => a.region === "caraibes-antilles");
  const dossiers = listPublishedDossiers().filter((d) => d.region === "caraibes-antilles");
  const caribbeanFilms = films.filter((f) => f.region === "caraibes-antilles");
  const docs = [
    ...listOriginalDocumentaries(),
    ...listRecommendedDocumentaries(),
  ].filter((d) => d.region === "caraibes-antilles");

  const territories = CARIBBEAN_COUNTRIES.map((country) => {
    const countryArticles = articles.filter((article) =>
      mentions(country, `${article.country ?? ""} ${article.title} ${article.dek}`),
    );
    const countryFilms = caribbeanFilms.filter((film) => mentions(country, film.country));
    const countryDocs = docs.filter((doc) =>
      mentions(country, `${doc.country ?? ""} ${doc.title} ${doc.synopsis}`),
    );
    return { country, countryArticles, countryFilms, countryDocs };
  }).filter(
    (item) =>
      item.countryArticles.length + item.countryFilms.length + item.countryDocs.length > 0,
  );

  const missing = ["Haïti", "République dominicaine", "Guadeloupe", "Martinique"].filter(
    (country) => !territories.some((item) => item.country === country),
  );

  return (
    <div className="paper text-ink">
      <PageMasthead
        kicker="Couverture permanente"
        title="Caraïbes et Antilles"
        dek="Haïti, la République dominicaine, les Antilles et les diasporas font partie du journal. Seuls les contenus déjà vérifiés sont publiés."
      />
      <div className="mx-auto max-w-salle space-y-12 px-[4vw] py-10">
        <nav aria-label="Territoires" className="flex flex-wrap gap-2">
          {territories.map((item) => (
            <a
              key={item.country}
              href={`#${item.country}`}
              className="border border-ink/20 px-3 py-1.5 font-sans text-[10px] uppercase tracking-[0.14em] text-ink/80"
            >
              {item.country}
            </a>
          ))}
        </nav>

        {territories.map((item) => (
          <section key={item.country} id={item.country}>
            <h2 className="font-condensed text-4xl uppercase text-ink">{item.country}</h2>
            {item.countryArticles.length > 0 ? (
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {item.countryArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            ) : null}
            {item.countryFilms.length > 0 ? (
              <ul className="mt-4 grid gap-4 md:grid-cols-2">
                {item.countryFilms.map((film) => (
                  <li key={film.slug} className="border border-ink/15">
                    <Link href={`/cinema/${film.slug}`} className="block">
                      <EditorialVisual
                        src={film.photo.src}
                        alt={film.photo.alt}
                        credit={`${film.photo.credit} · ${film.photo.license}`}
                        caption={`${film.photo.caption} · ${film.photo.credit}`}
                        tone="paper"
                      />
                    </Link>
                    <div className="p-4">
                      <Link href={`/cinema/${film.slug}`} className="font-display text-xl text-ink hover:text-terra">
                        {film.originalTitle}
                      </Link>
                      <p className="mt-1 font-serif text-sm text-ink/65">
                        {film.director} · {film.year}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : null}
            {item.countryDocs.length > 0 ? (
              <ul className="mt-4 grid gap-4 md:grid-cols-2">
                {item.countryDocs.map((doc) => (
                  <li key={doc.id} className="border border-ink/15 p-4">
                    <Link href={documentaryHref(doc.slug)} className="block">
                      <DocumentaryCover doc={doc} />
                      <span className="font-display text-xl text-ink hover:text-terra">
                        {doc.title}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        {missing.length > 0 ? (
          <section>
            <h2 className="font-condensed text-3xl uppercase text-ink">
              Territoires sans publication vérifiée
            </h2>
            <p className="mt-3 max-w-2xl font-serif text-ink/70">
              Aucun article, film ou documentaire vérifié n’est encore publié
              pour : {missing.join(", ")}.
            </p>
          </section>
        ) : null}

        <section>
          <h2 className="font-condensed text-4xl uppercase text-ink">Archives</h2>
          {dossiers.length === 0 ? (
            <p className="mt-4 font-serif text-ink/65">Aucun fonds caribéen publié.</p>
          ) : (
            <ul className="mt-4 grid gap-4 md:grid-cols-2">
              {dossiers.map((dossier) => (
                <li key={dossier.id} className="border border-ink/15 p-4">
                  {dossier.assets[0]?.imageSrc ? (
                    <div className="relative mb-3 h-40 overflow-hidden">
                      <Image
                        src={dossier.assets[0].imageSrc}
                        alt={dossier.assets[0].title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 480px"
                      />
                    </div>
                  ) : null}
                  <Link href={`/archives/${dossier.slug}`} className="font-display text-xl text-ink hover:text-terra">
                    {dossier.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
