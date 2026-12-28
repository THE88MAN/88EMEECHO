import Image from "next/image";
import Link from "next/link";
import { HeroCollage } from "@/components/home/HeroCollage";
import { NewsletterForm } from "@/components/NewsletterForm";
import { ArticleCard } from "@/components/cms/ArticleCard";
import { DocumentaryCover } from "@/components/journal/DocumentaryCover";
import { EditorialVisual } from "@/components/journal/EditorialVisual";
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
import { films } from "@/lib/cms/launch-av";
import { homeCategories } from "@/lib/nav";
import { formatDateFr, publicCopy } from "@/lib/public-copy";
import { CampaignBanner } from "@/components/campaign/CampaignBanner";
import { UluleLink } from "@/components/campaign/UluleLink";
import { getCampaignSettings } from "@/lib/campaign/settings";
import { ULULE_TRUST_LINE } from "@/lib/ulule";

export const dynamic = "force-dynamic";

function parisDay(iso: string | null | undefined): string {
  if (!iso) return "";
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Paris",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(iso));
}

export default function HomePage() {
  const campaign = getCampaignSettings();
  const une = getUneArticle();
  const published = listJournalArticles();
  const news = published.filter((article) =>
    ["actualites", "geopolitique", "diasporas"].includes(article.rubricSlug),
  );
  const breaking = news.filter((article) => article.id !== une?.id).slice(0, 4);
  const today = parisDay(new Date().toISOString());
  const shown = new Set([une?.id, ...breaking.map((article) => article.id)]);
  const todays = news.filter(
    (article) =>
      parisDay(article.publishedAt) === today && !shown.has(article.id),
  );
  const analyses = published.filter(
    (article) => article.contentLabel === "analyse_geopolitique",
  );
  const portraits = listArticlesByRubric("histoire").slice(0, 4);
  const docs = listDocumentaries().slice(0, 3);
  const cinema = films.filter((film) => film.region === "caraibes-antilles").slice(0, 3);
  const dossier = getFeaturedDossier();
  const archives = listPublishedDossiers();
  const caribbean = published.filter((article) => article.region === "caraibes-antilles");

  return (
    <>
      <section className="bg-ink">
        <Image
          src="/media/banniere-karamba.jpg"
          alt="Bannière du journal : collage de visages, de paysages et de mémoire"
          width={1024}
          height={379}
          className="h-auto w-full"
          sizes="100vw"
          priority
        />
      </section>

      <section className="relative overflow-hidden bg-ink">
        <div className="film-grain" />
        <div className="relative mx-auto grid max-w-salle items-center gap-8 px-[4vw] py-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-12">
          <div>
            <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-gold">
              — Récits. Mémoires. Transmission.
            </p>
            <h1 className="mt-4 font-condensed text-5xl uppercase leading-[0.88] tracking-wide text-ivory sm:text-6xl lg:text-7xl">
              L’histoire
              <br />
              ne s’efface pas.
              <br />
              <span className="text-gold">Elle résonne.</span>
            </h1>
            <div className="mt-4 h-0.5 w-16 bg-terra" />
            <p className="mt-4 max-w-md font-serif text-lg italic text-ivory/80">
              Les mémoires africaines et afro-diasporiques, autrement.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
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

      {campaign.showHomeBanner ? <CampaignBanner settings={campaign} /> : null}

      <nav aria-label="Catégories" className="paper border-y border-ink/10">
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
        <div className="mx-auto max-w-salle px-[4vw] py-10">
          <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-terra">
            À la une
          </p>
          {une ? (
            <div className="mt-4 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <ArticleCard article={une} tone="paper" />
              <div>
                <h2 className="font-condensed text-4xl uppercase text-ink md:text-5xl">
                  <Link href={articleHref(une)}>{publicCopy(une.title)}</Link>
                </h2>
                <p className="mt-4 font-serif text-ink/75">{publicCopy(une.dek)}</p>
                <p className="mt-3 font-sans text-[11px] uppercase tracking-[0.14em] text-ink/50">
                  {une.country}
                  {une.publishedAt ? ` · ${formatDateFr(une.publishedAt)}` : ""}
                </p>
                <Link href={articleHref(une)} className="btn-ink mt-6">
                  Lire l’article
                </Link>
              </div>
            </div>
          ) : (
            <p className="mt-4 font-serif text-ink/70">
              Aucun article n’est publié à la une pour le moment.
            </p>
          )}
        </div>
      </section>

      <section className="bg-[#f7f0e2]">
        <div className="mx-auto max-w-salle px-[4vw] py-10">
          <p className="section-kicker">Dernière minute</p>
          <h2 className="mt-2 font-condensed text-4xl uppercase text-ink">
            Les dernières informations
          </h2>
          {breaking.length === 0 ? (
            <p className="mt-4 font-serif text-ink/70">
              Aucune autre information validée n’est publiée.
            </p>
          ) : (
            <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/15">
              {breaking.map((article) => (
                <li key={article.id} className="grid gap-4 py-4 md:grid-cols-[12rem_1fr]">
                  <Link href={articleHref(article)} className="block">
                    <EditorialVisual
                      src={article.coverSrc}
                      alt={article.coverAlt ?? article.title}
                      credit={article.coverCredit}
                      caption={article.coverCredit}
                      label="Illustration éditoriale — aucun lieu représenté"
                      tone="paper"
                    />
                  </Link>
                  <div>
                    <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-terra">
                      {article.country}
                      {article.publishedAt ? ` · ${formatDateFr(article.publishedAt)}` : ""}
                    </p>
                    <Link
                      href={articleHref(article)}
                      className="mt-1 block font-display text-2xl text-ink hover:text-terra"
                    >
                      {publicCopy(article.title)}
                    </Link>
                    <p className="mt-2 font-serif text-sm text-ink/70">{publicCopy(article.dek)}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="paper">
        <div className="mx-auto max-w-salle px-[4vw] py-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-terra">
                Actualités du jour
              </p>
              <h2 className="mt-2 font-condensed text-4xl uppercase text-ink">
                Le journal du {formatDateFr(new Date().toISOString())}
              </h2>
            </div>
            <Link href="/actualites" className="btn-ink">
              Toute la rédaction
            </Link>
          </div>
          {todays.length === 0 ? (
            <p className="mt-6 max-w-2xl font-serif text-ink/70">
              {news.some((article) => parisDay(article.publishedAt) === today)
                ? "Les informations du jour sont déjà présentées à la une et en dernière minute."
                : "Aucune actualité datée d’aujourd’hui n’est publiée."}
            </p>
          ) : (
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {todays.map((article) => (
                <ArticleCard key={article.id} article={article} tone="paper" />
              ))}
            </div>
          )}
        </div>
      </section>

      {dossier ? (
        <section className="paper border-t border-ink/10">
          <div className="mx-auto grid max-w-salle gap-8 px-[4vw] py-10 md:grid-cols-2">
            <div>
              <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-terra">
                Grands dossiers
              </p>
              <h2 className="mt-2 font-condensed text-4xl uppercase text-ink">
                {publicCopy(dossier.title)}
              </h2>
              <p className="mt-4 font-serif text-ink/75">
                {publicCopy(dossier.summary)}
              </p>
              <Link href={dossierHref(dossier)} className="btn-ink mt-6">
                Lire le dossier
              </Link>
            </div>
            <div className="border border-ink/10 bg-ink/5 p-6">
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
              <ul className="space-y-2 font-serif text-ink/75">
                {dossier.assets.slice(0, 4).map((asset) => (
                  <li key={asset.id}>{publicCopy(asset.title)}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-[#f7f0e2]">
        <div className="mx-auto max-w-salle px-[4vw] py-10">
          <p className="section-kicker">Analyses</p>
          <h2 className="mt-2 font-condensed text-4xl uppercase text-ink">
            Lectures argumentées
          </h2>
          {analyses.length === 0 ? (
            <p className="mt-4 font-serif text-ink/70">
              Aucune analyse validée n’est publiée pour le moment.
            </p>
          ) : (
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {analyses.map((article) => (
                <ArticleCard key={article.id} article={article} tone="paper" />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="paper">
        <div className="mx-auto max-w-salle px-[4vw] py-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-terra">
                Portraits historiques
              </p>
              <h2 className="mt-2 font-condensed text-4xl uppercase text-ink">
                Lieux, mémoires, patrimoines
              </h2>
            </div>
            <Link href="/histoire" className="btn-ink">
              Le magazine historique
            </Link>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {portraits.map((article) => (
              <ArticleCard key={article.id} article={article} tone="paper" />
            ))}
          </div>
        </div>
      </section>

      <section className="paper text-ink">
        <div className="mx-auto max-w-salle px-[4vw] py-10">
          <p className="section-kicker">Documentaires</p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-condensed text-4xl uppercase text-ink">
              La salle audiovisuelle
            </h2>
            <Link href="/documentaires" className="btn-ink">
              Bibliothèque
            </Link>
          </div>
          {docs.length === 0 ? (
            <p className="mt-6 max-w-2xl font-serif text-ink/70">
              Aucun documentaire n’est publié pour le moment.
            </p>
          ) : (
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {docs.map((doc) => (
                <Link
                  key={doc.id}
                  href={documentaryHref(doc.slug)}
                  className="card-lift border border-ink/15 bg-[#f7f0e2] p-4"
                >
                  <DocumentaryCover doc={doc} />
                  <h3 className="font-display text-2xl text-ink">
                    {publicCopy(doc.title)}
                  </h3>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-ink text-ivory">
        <div className="mx-auto max-w-salle px-[4vw] py-10">
          <p className="section-kicker">Cinéma</p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-condensed text-4xl uppercase text-ivory">
              Films des Caraïbes
            </h2>
            <Link href="/cinema" className="btn-ghost">
              La cinémathèque
            </Link>
          </div>
          <ul className="mt-6 grid gap-5 md:grid-cols-2">
            {cinema.map((film) => (
              <li key={film.slug} className="border border-ivory/15">
                <Link href={`/cinema/${film.slug}`} className="block">
                  <EditorialVisual
                    src={film.photo.src}
                    alt={film.photo.alt}
                    credit={`${film.photo.credit} · ${film.photo.license}`}
                    caption={`${film.photo.caption} · ${film.photo.credit}`}
                    tone="dark"
                  />
                </Link>
                <div className="p-4">
                  <p className="font-condensed text-2xl text-gold">{film.year}</p>
                  <Link
                    href={`/cinema/${film.slug}`}
                    className="font-display text-2xl text-ivory hover:text-gold"
                  >
                    {film.originalTitle}
                  </Link>
                  <p className="mt-1 font-serif text-sm text-ivory/70">
                    {film.director} · {film.country}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="paper">
        <div className="mx-auto max-w-salle px-[4vw] py-10">
          <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-terra">
            Caraïbes, Antilles et diasporas
          </p>
          <h2 className="mt-2 font-condensed text-4xl uppercase text-ink">
            Haïti, Jamaïque et les territoires déjà documentés
          </h2>
          {caribbean.length === 0 ? (
            <p className="mt-4 font-serif text-ink/70">
              Aucun article caribéen vérifié n’est publié pour le moment.
            </p>
          ) : (
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {caribbean.map((article) => (
                <ArticleCard key={article.id} article={article} tone="paper" />
              ))}
            </div>
          )}
          <Link href="/caraibes-antilles" className="btn-ink mt-6">
            La couverture caribéenne
          </Link>
        </div>
      </section>

      <section className="bg-[#f7f0e2]">
        <div className="mx-auto max-w-salle px-[4vw] py-10">
          <p className="section-kicker">Archives</p>
          <h2 className="mt-2 font-condensed text-4xl uppercase text-ink">
            Fonds mis en avant
          </h2>
          {archives.length === 0 ? (
            <p className="mt-6 max-w-2xl font-serif text-ink/70">
              Aucun fonds d’archives n’est encore publié.
            </p>
          ) : (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {archives.map((d) => (
                <Link
                  key={d.id}
                  href={`/archives/${d.slug}`}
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
          )}
        </div>
      </section>

      <section className="paper">
        <div className="mx-auto max-w-salle px-[4vw] py-10">
          <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-terra">
            Campagne Ulule
          </p>
          <h2 className="mt-2 font-condensed text-4xl uppercase text-ink">
            Soutenir le journal
          </h2>
          <p className="mt-4 max-w-2xl font-serif text-ink/75">{ULULE_TRUST_LINE}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {campaign.status === "ended" ? (
              <a href="/soutenir" className="btn-gold inline-flex">
                Lire le bilan
              </a>
            ) : (
              <UluleLink href={campaign.campaignUrl} placement="banniere-accueil" className="btn-gold">
                {campaign.primaryCta}
              </UluleLink>
            )}
            <a href="/soutenir" className="btn-ink inline-flex">
              {campaign.secondaryCta}
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-gold/20 bg-ink">
        <div className="mx-auto max-w-salle px-[4vw] py-12 text-center">
          <p className="section-kicker">Rester dans l’écho</p>
          <h2 className="mt-3 font-condensed text-4xl uppercase text-ivory">
            Newsletter
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-serif text-ivory/70">
            Recevoir les publications du journal. L’inscription est enregistrée.
            Aucun message n’est encore envoyé.
          </p>
          <div className="mx-auto mt-6 max-w-md text-left">
            <NewsletterForm source="accueil" />
          </div>
          <p className="mt-10 font-serif text-lg italic text-gold">
            Parce que la mémoire aussi, ça se libère.
          </p>
        </div>
      </section>
    </>
  );
}
