import type { Metadata } from "next";
import Link from "next/link";
import { PageMasthead } from "@/components/journal/PageMasthead";
import { articleHref, listPublicCorrections } from "@/lib/cms";
import { formatDateFr, publicCopy } from "@/lib/public-copy";

export const metadata: Metadata = {
  title: "Politique de correction",
  description: "Corrections publiques et transparence éditoriale.",
};
export const dynamic = "force-dynamic";

export default function CorrectionsPage() {
  const corrections = listPublicCorrections();

  return (
    <div className="bg-ink">
      <PageMasthead
        kicker="Transparence"
        title="Politique de correction"
        dek="Une correction historique n’est jamais supprimée silencieusement."
      />
      <div className="mx-auto max-w-3xl px-[4vw] py-12">
        <p className="font-serif text-ivory/75">
          Toute erreur établie est signalée, datée et conservée dans cet
          historique public.
        </p>
        <ul className="mt-8 space-y-6">
          {corrections.map((c) => (
            <li key={c.id} className="border border-ivory/10 p-5">
              <Link href={articleHref({ slug: c.articleSlug })} className="font-display text-xl text-ivory hover:text-gold">
                {publicCopy(c.articleTitle)}
              </Link>
              <p className="mt-2 font-serif text-sm text-ivory/70">
                {publicCopy(c.summary)}
              </p>
              <p className="mt-2 font-sans text-[10px] uppercase tracking-[0.14em] text-ivory/40">
                {formatDateFr(c.publishedAt)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
