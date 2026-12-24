import type { Metadata } from "next";
import Link from "next/link";
import { PageMasthead } from "@/components/journal/PageMasthead";
import { searchIndex } from "@/lib/cms";
import { isForbiddenEditorialSource } from "@/lib/editorial";
import { publicCopy } from "@/lib/public-copy";

export const metadata: Metadata = { title: "Recherche" };
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ q?: string }> };

export default async function RecherchePage({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const forbidden = query ? isForbiddenEditorialSource(query) : false;
  const results = forbidden ? [] : searchIndex(query);

  return (
    <div className="bg-ink">
      <PageMasthead
        kicker="Index du journal"
        title={query ? `Résultats` : "Recherche"}
        dek="Articles, dossiers, documentaires et sources publiques."
      />
      <div className="mx-auto max-w-3xl px-[4vw] py-12">
        <form method="get" className="flex gap-2" role="search">
          <label htmlFor="q" className="sr-only">
            Rechercher
          </label>
          <input
            id="q"
            name="q"
            defaultValue={q}
            className="flex-1 border border-ivory/20 bg-ink-soft px-3 py-2 font-serif text-ivory outline-none focus:border-gold"
            placeholder="Un mot, un dossier, une source…"
          />
          <button type="submit" className="btn-gold">
            Chercher
          </button>
        </form>

        {!query && (
          <p className="mt-8 font-serif text-ivory/60">
            Saisissez un terme pour parcourir le journal.
          </p>
        )}

        {forbidden && (
          <p className="mt-8 border border-terra/40 bg-ink-soft p-4 font-serif text-sm text-ivory/70">
            Requête liée à une source journalistique interdite. Aucun résultat
            éditorial servi.
          </p>
        )}

        {query && !forbidden && results.length === 0 && (
          <p className="mt-8 font-serif text-ivory/60">Aucun résultat.</p>
        )}

        {results.length > 0 && (
          <ul className="mt-10 divide-y divide-ivory/10 border-y border-ivory/10">
            {results.map((r) => (
              <li key={`${r.type}-${r.id}`} className="py-5">
                <p className="font-sans text-[11px] uppercase tracking-widest text-gold/70">
                  {r.meta} · {r.type}
                </p>
                <Link
                  href={r.href}
                  className="mt-1 block font-display text-xl text-ivory hover:text-gold"
                >
                  {publicCopy(r.title)}
                </Link>
                <p className="mt-1 font-serif text-sm text-ivory/55">
                  {publicCopy(r.dek)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
