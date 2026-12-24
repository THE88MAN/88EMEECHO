import type { ReactNode } from "react";
import Image from "next/image";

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
      <div className="absolute right-[6vw] top-8 hidden h-28 w-28 overflow-hidden border border-gold/30 md:block">
        <Image
          src="/logo-88eme-echo.png"
          alt=""
          width={112}
          height={112}
          className="h-full w-full object-cover"
        />
      </div>
      <div
        className="pointer-events-none absolute right-[4vw] top-2 hidden h-40 w-40 md:block"
        aria-hidden
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="absolute inset-0 rounded-full border border-gold/30 animate-echo-wave"
            style={{ animationDelay: `${i * 1.4}s` }}
          />
        ))}
      </div>
      <div className="relative mx-auto max-w-salle px-[4vw] py-14 md:py-16">
        <p className="section-kicker">{kicker}</p>
        <h1 className="mt-3 max-w-4xl font-condensed text-5xl uppercase leading-[0.9] tracking-wide text-ivory md:text-7xl">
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
