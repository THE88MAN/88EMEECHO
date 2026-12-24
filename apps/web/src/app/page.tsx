import Image from "next/image";
import Link from "next/link";
import { HeroCollage } from "@/components/home/HeroCollage";
import { NewsletterForm } from "@/components/NewsletterForm";
import { ArticleCard } from "@/components/cms/ArticleCard";
import {
  articleHref,
  documentaryHref,
  dossierHref,
  getFeaturedDossier,
  getUneArticle,
  listArticlesByRubric,
  listDocumentaries,
  listJournalArticles,
  listPublishedDossiers,
} from "@/lib/cms";
import { homeCategories } from "@/lib/nav";
import { publicCopy } from "@/lib/public-copy";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const une = getUneArticle();
  const published = listJournalArticles();
  const latest = [
    ...(une ? [une] : []),
    ...published.filter((article) => article.id !== une?.id),
  ].slice(0, 3);
  const docs = listDocumentaries().slice(0, 3);
  const dossier = getFeaturedDossier();
  const archives = listPublishedDossiers();
  const news = listArticlesByRubric("actualites");

  return (
    <>
      <section className="relative overflow-hidden bg-ink">
        <div className="film-grain" />
        <div className="relative mx-auto grid max-w-salle items-center gap-8 px-[4vw] py-10 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
          <div>
            <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-gold">
              — Récits. Mémoires. Transmission.
            </p>
            <h1 className="mt-5 font-condensed text-[18vw] uppercase leading-[0.82] tracking-wide text-ivory sm:text-7xl lg:text-8xl">
              L’histoire
              <br />
              ne s’efface pas.
              <br />
              <span className="text-gold">Elle résonne.</span>
            </h1>
            <div className="mt-5 h-0.5 w-16 bg-terra" />
            <p className="mt-5 max-w-md font-serif text-lg italic text-ivory/80">
              Les mémoires africaines et afro-diasporiques, autrement.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/documentaires" className="btn-gold">
                Explorer les documentaires
              </Link>
              <Link href="/rejoindre" className="btn-ghost">
                S’abonner gratuitement
              </Link>
            </div>
          </div>
          <HeroCollage />
        </div>
      </section>

      <nav
        aria-label="Catégories"
        className="paper border-y border-ink/10"
      >
        <div className="mx-auto flex max-w-salle flex-wrap items-center gap-x-5 gap-y-2 px-[4vw] py-3">
          <span className="bg-terra px-3 py-1 font-sans text-[10px] uppercase tracking-[0.16em] text-ivory">
            À la une
          </span>
          {homeCategories.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="font-sans text-[11px] uppercase tracking-[0.14em] text-ink/80 hover:text-terra"
            >
              {c.label}
            </Link>
          ))}
        </div>
      </nav>

      <section className="paper">
        <div className="mx-auto max-w-salle px-[4vw] py-14">
          <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-terra">
            Le journal documentaire
          </p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-condensed text-5xl uppercase text-ink md:text-6xl">
              Les derniers articles
            </h2>
            <Link href="/histoire" className="btn-ink">
              Tous les articles
            </Link>
          </div>
          {une ? (
            <p className="mt-4 font-serif text-ink/70">
              Une :{" "}
              <Link href={articleHref(une)} className="underline decoration-gold">
                {publicCopy(une.title)}
              </Link>
            </p>
          ) : null}
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {latest.map((article) => (
              <ArticleCard key={article.id} article={article} tone="paper" />
            ))}
            {latest.length === 0 ? (
              <p className="font-serif text-ink/70">
                Aucun article au corps réel n’est publié pour le moment.
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <section className="paper text-ink">
        <div className="mx-auto max-w-salle px-[4vw] py-14">
          <p className="section-kicker">Salle audiovisuelle</p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-condensed text-5xl uppercase text-ink">
              Dernières vidéos documentaires
            </h2>
            <Link href="/documentaires" className="btn-ink">
              Bibliothèque
            </Link>
          </div>
          {docs.length === 0 ? (
            <p className="mt-8 max-w-2xl font-serif text-ink/70">
              Aucun documentaire au synopsis réel n’est publié. Aucun lien
              YouTube n’existe dans le projet.
            </p>
          ) : (
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {docs.map((doc) => (
                <Link
                  key={doc.id}
                  href={documentaryHref(doc.slug)}
                  className="card-lift border border-ink/15 bg-[#f7f0e2] p-4"
                >
                  {doc.coverSrc ? (
                    <div className="relative mb-3 h-36 overflow-hidden">
                      <Image
                        src={doc.coverSrc}
                        alt={publicCopy(doc.title)}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 360px"
                      />
                    </div>
                  ) : null}
                  <h3 className="font-display text-2xl text-ink">
                    {publicCopy(doc.title)}
                  </h3>
                  <p className="mt-2 font-serif text-sm text-ink/60">
                    {publicCopy(doc.synopsis)}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {dossier ? (
        <section className="paper">
          <div className="mx-auto grid max-w-salle gap-8 px-[4vw] py-14 md:grid-cols-2">
            <div>
              <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-terra">
                Dossier à la une
              </p>
              <h2 className="mt-2 font-condensed text-5xl uppercase text-ink">
                {publicCopy(dossier.title)}
              </h2>
              <p className="mt-4 font-serif text-ink/75">
                {publicCopy(dossier.summary)}
              </p>
              <Link href={dossierHref(dossier)} className="btn-ink mt-6">
                Lire le dossier
              </Link>
            </div>
            <div className="min-h-[220px] border border-ink/10 bg-ink/5 p-6">
              {dossier.assets[0]?.imageSrc ? (
                <div className="relative mb-4 h-48 overflow-hidden">
                  <Image
                    src={dossier.assets[0].imageSrc}
                    alt={publicCopy(dossier.assets[0].title)}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 480px"
                  />
                </div>
              ) : null}
              {dossier.assets[0]?.caption ? (
                <p className="mb-3 font-serif text-xs text-ink/60">
                  {publicCopy(dossier.assets[0].caption)}
                  {dossier.assets[0].credit ? ` · ${dossier.assets[0].credit}` : ""}
                </p>
              ) : null}
              <p className="font-sans text-[10px] uppercase tracking-[0.18em] text-ink/45">
                Archives, cartes, chronologie
              </p>
              <ul className="mt-4 space-y-2 font-serif text-ink/75">
                {dossier.assets.slice(0, 4).map((asset) => (
                  <li key={asset.id}>
                    {publicCopy(asset.title)}
                    {asset.isAiReconstitution
                      ? " — Reconstitution historique générée par intelligence artificielle."
                      : ""}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-[#f7f0e2]">
        <div className="mx-auto max-w-salle px-[4vw] py-14">
          <p className="section-kicker">Bibliothèque</p>
          <h2 className="mt-2 font-condensed text-5xl uppercase text-ink">
            Archives mises en avant
          </h2>
          {archives.length === 0 ? (
            <p className="mt-8 max-w-2xl font-serif text-ink/70">
              Aucun fonds d’archives réel n’est encore publié. Les pièces
              sans provenance vérifiable restent hors de la bibliothèque publique.
            </p>
          ) : (
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {archives.map((d) => (
                <Link
                  key={d.id}
                  href={`/archives/${d.slug}`}
                  className="card-lift border border-ink/15 p-5"
                >
                  <h3 className="font-display text-2xl text-ink">
                    {publicCopy(d.title)}
                  </h3>
                  <p className="mt-2 font-serif text-sm text-ink/65">
                    {publicCopy(d.summary)}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="paper">
        <div className="mx-auto max-w-salle px-[4vw] py-14">
          <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-terra">
            Rédaction
          </p>
          <h2 className="mt-2 font-condensed text-5xl uppercase text-ink">
            Actualités africaines et caribéennes
          </h2>
          {news.length === 0 ? (
            <p className="mt-6 max-w-2xl font-serif text-ink/70">
              Aucune actualité nouvellement validée n’est publiée. La rédaction
              ne publie pas d’événement non vérifié.
            </p>
          ) : (
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {news.map((article) => (
                <ArticleCard key={article.id} article={article} tone="paper" />
              ))}
            </div>
          )}
          <Link href="/actualites" className="btn-ink mt-8">
            Toute la rédaction
          </Link>
        </div>
      </section>

      <section className="border-t border-gold/20 bg-ink">
        <div className="mx-auto max-w-salle px-[4vw] py-16 text-center">
          <p className="section-kicker">Rester dans l’écho</p>
          <h2 className="mt-3 font-condensed text-5xl uppercase text-ivory">
            Newsletter
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-serif text-ivory/70">
            Recevoir les publications du journal. L’inscription est enregistrée
            localement ; aucun message n’est envoyé tant que la messagerie n’est
            pas configurée.
          </p>
          <div className="mx-auto mt-6 max-w-md text-left">
            <NewsletterForm source="accueil" />
          </div>
          <p className="mt-12 font-serif text-lg italic text-gold">
            Parce que la mémoire aussi, ça se libère.
          </p>
        </div>
      </section>
    </>
  );
}
