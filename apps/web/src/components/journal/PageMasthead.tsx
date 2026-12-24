import type { ReactNode } from "react";

export function PageMasthead({
  kicker,
  title,
  dek,
  children,
}: {
  kicker: string;
  title: string;
  dek?: string;
  children?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b border-white/5 bg-ink">
      <div className="film-grain" />
      <div className="relative mx-auto max-w-salle px-[4vw] py-14 md:py-20">
        <p className="section-kicker">{kicker}</p>
        <h1 className="mt-3 max-w-4xl font-condensed text-5xl uppercase leading-[0.9] tracking-wide text-ivory md:text-7xl">
          {title}
        </h1>
        {dek ? (
          <p className="mt-5 max-w-2xl font-serif text-lg text-ivory/75">{dek}</p>
        ) : null}
        {children}
      </div>
    </header>
  );
}
