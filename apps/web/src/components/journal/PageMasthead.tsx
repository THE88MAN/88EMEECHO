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
    <header className="relative overflow-hidden border-b border-gold/30 bg-ink">
      <div className="film-grain" />
      <div className="relative mx-auto max-w-salle px-[4vw] py-10 md:py-12">
        <p className="section-kicker">{kicker}</p>
        <h1 className="mt-3 max-w-4xl font-condensed text-4xl uppercase leading-[0.92] tracking-wide text-ivory md:text-6xl">
          {title}
        </h1>
        <div className="mt-4 h-0.5 w-16 bg-terra" />
        {dek ? (
          <p className="mt-5 max-w-2xl font-serif text-lg italic text-ivory/80">{dek}</p>
        ) : null}
        {children}
      </div>
    </header>
  );
}
