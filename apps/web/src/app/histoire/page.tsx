import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageMasthead } from "@/components/journal/PageMasthead";
import { ArticleCard } from "@/components/cms/ArticleCard";
import {
  dossierHref,
  listArticlesByRubric,
  listPublishedDossiers,
} from "@/lib/cms";
import { GeoFilter } from "@/components/journal/GeoFilter";
import { isGeoRegion } from "@/lib/geo";
import { histoireCategories } from "@/lib/nav";
import { publicCopy } from "@/lib/public-copy";

export const metadata: Metadata = {
  title: "Histoire",
  description:
    "Magazine historique : civilisations, résistances, diasporas, mémoires et patrimoines.",
};

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ categorie?: string; region?: string }> };

const CATEGORY_HINTS: Record<string, string[]> = {
  "memoires-collectives": ["mémoire", "memoire", "archive", "silence"],
  "diasporas-africaines": ["diaspora"],
  "patrimoines-et-cultures": ["culture", "patrimoine"],
  "resistances-et-luttes": ["résistance", "lutte"],
};

export default async function HistoirePage({ searchParams }: Props) {
  const { categorie, region } = await searchParams;
  const articles = listArticlesByRubric("histoire");
  const hints = categorie ? CATEGORY_HINTS[categorie] : undefined;
  const filtered = (hints
    ? articles.filter((a) =>
        hints.some(
          (h) =>
            a.title.toLowerCase().includes(h) || a.dek.toLowerCase().includes(h),
        ),
      )
    : articles
  ).filter((a) => !isGeoRegion(region) || a.region === region);
  const dossiers = listPublishedDossiers();
  const timeline = dossiers.flatMap((d) =>
    d.timeline.map((ev) => ({ ...ev, dossier: d })),
  );
  const current = histoireCategories.find((c) => c.slug === categorie);

  return (
    <div className="paper text-ink">
      <PageMasthead
        kicker="Magazine historique"
        title="Histoire"
        dek="Faits établis, interprétations et hypothèses restent distingués. Aucun récit n’est inventé pour remplir une rubrique."
      />
      <div className="mx-auto max-w-salle px-[4vw] py-12">
        <nav className="flex flex-wrap gap-2" aria-label="Catégories d’histoire">
          <Link
            href="/histoire"
            className={`border px-3 py-1.5 font-sans text-[10px] uppercase tracking-[0.14em] ${
              !categorie ? "border-gold text-gold" : "border-ink/20 text-ink/70"
            }`}
          >
            Tout
          </Link>
          {histoireCategories.map((c) => (
            <Link
              key={c.slug}
              href={`/histoire?categorie=${c.slug}`}
              className={`border px-3 py-1.5 font-sans text-[10px] uppercase tracking-[0.14em] ${
                categorie === c.slug
                  ? "border-gold text-gold"
                  : "border-ink/20 text-ink/70"
              }`}
            >
              {c.label}
            </Link>
          ))}
        </nav>
        <GeoFilter basePath="/histoire" region={region} extra={{ categorie }} />

        {current ? (
          <p className="mt-6 font-serif text-ink/65">
            Rubrique : {current.label}
          </p>
        ) : null}

        <section className="mt-12">
          <h2 className="font-condensed text-4xl uppercase text-ink">
            Frise chronologique
          </h2>
          <ol className="mt-6 space-y-4 border-l border-gold/40 pl-6">
            <li>
              <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-terra">
                Avril 2025
              </p>
              <p className="font-display text-xl text-ink">
                Création de LE 88ÈME ÉCHO
              </p>
              <p className="font-serif text-sm text-ink/65">
                Fondateur et directeur éditorial : Karamba Gassama. Média
                documentaire francophone indépendant.
              </p>
            </li>
            {timeline.map((ev) => (
              <li key={ev.id}>
                <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-gold">
                  {publicCopy(ev.eventDate)}
                </p>
                <p className="font-display text-xl text-ink">
                  {publicCopy(ev.title)}
                </p>
                <p className="font-serif text-sm text-ink/65">
                  {publicCopy(ev.body)}
                </p>
                <Link
                  href={dossierHref(ev.dossier)}
                  className="mt-1 inline-block font-sans text-[10px] uppercase tracking-[0.14em] text-ink/45 hover:text-terra"
                >
                  Dossier : {publicCopy(ev.dossier.title)}
                </Link>
              </li>
            ))}
          </ol>
        </section>

        {dossiers.length > 0 ? (
        <section className="mt-14">
          <h2 className="font-condensed text-4xl uppercase text-ink">
            Dossiers longue lecture
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {dossiers.map((d) => (
              <Link
                key={d.id}
                href={dossierHref(d)}
                className="card-lift border border-ink/15 p-5"
              >
                {d.assets[0]?.imageSrc ? (
                  <div className="relative mb-4 h-44 overflow-hidden">
                    <Image
                      src={d.assets[0].imageSrc}
                      alt={publicCopy(d.assets[0].title)}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 480px"
                    />
                  </div>
                ) : null}
                <h3 className="font-display text-2xl text-ink">
                  {publicCopy(d.title)}
                </h3>
                <p className="mt-2 font-serif text-sm text-ink/65">
                  {publicCopy(d.summary)}
                </p>
              </Link>
            ))}
          </div>
        </section>
        ) : null}

        <section className="mt-14">
          <h2 className="font-condensed text-4xl uppercase text-ink">
            Articles illustrés
          </h2>
          {filtered.length === 0 ? (
            <p className="mt-6 font-serif text-ink/60">
              Aucun article publié dans cette catégorie pour le moment.
            </p>
          ) : (
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {filtered.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
