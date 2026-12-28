import type { Metadata } from "next";
import Link from "next/link";
import { StatusBadge } from "@/components/cms/StatusBadge";
import {
  countArticlesByStatus,
  listAllArticlesForAdmin,
  listPublishedDossiers,
  listPublicSources,
  STATUS_FR,
} from "@/lib/cms";
import { listSubscribers } from "@/lib/distribution";
import { listForbiddenSourceNames } from "@/lib/editorial";
import { publicCopy } from "@/lib/public-copy";
import { listInquiries } from "@/lib/inquiries/store";
import type { PublicationStatus } from "@/lib/cms/types";

export const metadata: Metadata = {
  title: "Admin CMS",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

const STATUS_ORDER: PublicationStatus[] = [
  "BROUILLON",
  "A_VERIFIER",
  "VALIDE",
  "PUBLIE",
  "CORRECTION_NECESSAIRE",
];

export default function AdminDashboardPage() {
  const counts = countArticlesByStatus();
  const articles = listAllArticlesForAdmin();
  const forbidden = listForbiddenSourceNames();

  return (
    <div className="mx-auto max-w-salle px-[4vw] py-14">
      <h1 className="font-display text-4xl text-ivory">CMS éditorial</h1>
      <p className="mt-4 max-w-2xl font-serif text-ivory/70">
        Créer, modifier, publier. Base persistante locale. Aucune clé n’est
        exposée.
      </p>
      <nav className="mt-8 flex flex-wrap gap-3">
        {[
          ["/admin/campagne", "Campagne Ulule"],
          ["/admin/articles", "Articles"],
          ["/admin/articles/nouveau", "Nouvel article"],
          ["/admin/medias", "Médias"],
          ["/admin/sources", "Sources"],
          ["/admin/veille", "Validation actualités"],
          ["/admin/abonnes", "Abonnés"],
          ["/admin/bibliotheque", "Archives"],
          ["/admin/distribution", "Distribution"],
          ["/admin/agents", "Agents"],
          ["/admin/readiness", "Readiness"],
        ].map(([href, label]) => (
          <Link
            key={href}
            href={href}
            className="border border-ivory/20 px-3 py-2 font-sans text-[11px] uppercase tracking-[0.14em] text-ivory hover:border-gold hover:text-gold"
          >
            {label}
          </Link>
        ))}
      </nav>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {STATUS_ORDER.map((s) => (
          <div key={s} className="border border-ivory/10 bg-ink-soft p-4">
            <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-ivory/50">
              {STATUS_FR[s]}
            </p>
            <p className="mt-2 font-display text-3xl text-gold">{counts[s]}</p>
          </div>
        ))}
      </div>
      <ul className="mt-8 space-y-2 font-serif text-sm text-ivory/70">
        <li>Articles : {articles.length}</li>
        <li>Dossiers publiés : {listPublishedDossiers().length}</li>
        <li>Sources publiques : {listPublicSources().length}</li>
        <li>Abonnés newsletter : {listSubscribers().length}</li>
        <li>Messages reçus : {listInquiries().length}</li>
        <li>Sources interdites : {forbidden.join(", ")}</li>
      </ul>
      <section className="mt-10">
        <h2 className="font-display text-2xl text-ivory">File récente</h2>
        <ul className="mt-4 divide-y divide-ivory/10 border-y border-ivory/10">
          {articles.slice(0, 8).map((a) => (
            <li key={a.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
              <Link href={`/admin/articles/${a.id}`} className="font-display text-lg text-ivory hover:text-gold">
                {publicCopy(a.title)}
              </Link>
              <StatusBadge status={a.status} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
