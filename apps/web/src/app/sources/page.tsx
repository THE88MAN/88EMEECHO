import type { Metadata } from "next";
import { PageMasthead } from "@/components/journal/PageMasthead";
import { listForbiddenSources, listPublicSources } from "@/lib/cms";
import { publicCopy } from "@/lib/public-copy";

export const metadata: Metadata = {
  title: "Sources",
  description: "Catalogue des sources consultables.",
};
export const dynamic = "force-dynamic";

export default function SourcesPage() {
  const allowed = listPublicSources();
  const forbidden = listForbiddenSources();

  return (
    <div className="paper text-ink">
      <PageMasthead
        kicker="Transparence"
        title="Sources"
        dek="Sources africaines et antillaises / caribéennes internes, évaluées. Les sources interdites restent exclues."
      />
      <div className="mx-auto max-w-salle px-[4vw] py-12">
        <ul className="divide-y divide-ink/10 border-y border-ink/15">
          {allowed.map((s) => (
            <li key={s.id} className="py-5">
              <h2 className="font-display text-xl text-ink">{publicCopy(s.name)}</h2>
              <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.16em] text-gold/70">
                {s.category}
                {s.country ? ` · ${publicCopy(s.country)}` : ""}
              </p>
              <p className="mt-2 max-w-2xl font-serif text-sm text-ink/60">
                {publicCopy(s.description)}
              </p>
            </li>
          ))}
        </ul>
        <section className="mt-14 border border-terra/50 bg-[#f7f0e2] p-6">
          <h2 className="font-display text-xl text-ink">
            Sources journalistiques interdites
          </h2>
          <ul className="mt-4 space-y-2">
            {forbidden.map((s) => (
              <li key={s.id} className="font-sans text-sm uppercase tracking-wider text-ink/50">
                {s.name}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
