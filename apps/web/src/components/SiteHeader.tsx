"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { mainNav } from "@/lib/nav";

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");

  function onSearch(e: FormEvent) {
    e.preventDefault();
    const query = q.trim();
    if (!query) {
      router.push("/recherche");
      return;
    }
    setOpen(false);
    setSearchOpen(false);
    router.push(`/recherche?q=${encodeURIComponent(query)}`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-ink/95 backdrop-blur-md">
      <div className="mx-auto flex w-full items-center justify-between gap-4 px-[4vw] py-3">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3"
          aria-label="LE 88ÈME ÉCHO — Accueil"
        >
          <Image
            src="/logo-88eme-echo.png"
            alt="Logo LE 88ÈME ÉCHO"
            width={56}
            height={56}
            className="h-12 w-12 object-cover"
            priority
          />
          <span className="hidden h-10 w-px bg-gold/50 sm:block" aria-hidden />
          <span className="min-w-0">
            <span className="block whitespace-nowrap font-condensed text-base uppercase tracking-[0.08em] text-ivory sm:text-xl">
              LE 88ÈME ÉCHO
            </span>
            <span className="mt-0.5 inline-block whitespace-nowrap bg-terra px-2 py-0.5 font-sans text-[9px] uppercase tracking-[0.18em] text-ivory">
              Média indépendant
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-x-3 xl:flex"
          aria-label="Navigation principale"
        >
          {mainNav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${active ? "border-b border-gold pb-1 text-gold" : ""}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="hidden border border-ivory/20 px-3 py-2 font-sans text-[10px] uppercase tracking-[0.16em] text-ivory/80 hover:border-gold hover:text-gold md:inline-flex"
            onClick={() => setSearchOpen((v) => !v)}
            aria-expanded={searchOpen}
          >
            Recherche
          </button>
          <Link href="/soutenir" className="btn-gold hidden whitespace-nowrap sm:inline-flex">
            Soutenir le média
          </Link>
          <Link href="/rejoindre" className="btn-ghost hidden whitespace-nowrap sm:inline-flex">
            Rejoindre l’Écho
          </Link>
          <button
            type="button"
            className="border border-ivory/25 px-3 py-2 font-sans text-[11px] uppercase tracking-widest text-ivory xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            Menu
          </button>
        </div>
      </div>

      <div className="border-t border-white/5 px-[4vw] py-2 sm:hidden">
        <Link href="/soutenir" className="btn-gold w-full">
          Soutenir le média
        </Link>
      </div>

      {searchOpen && (
        <form
          onSubmit={onSearch}
          className="border-t border-white/5 px-[4vw] py-3"
          role="search"
        >
          <label htmlFor="site-search" className="sr-only">
            Rechercher
          </label>
          <div className="mx-auto flex max-w-salle">
            <input
              id="site-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Rechercher un article, un dossier, un documentaire…"
              className="flex-1 border border-ivory/20 bg-ink-soft px-3 py-2 font-serif text-sm text-ivory outline-none placeholder:text-ivory/35"
            />
            <button type="submit" className="btn-gold">
              Chercher
            </button>
          </div>
        </form>
      )}

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-white/10 bg-ink px-[4vw] py-5 xl:hidden"
        >
          <nav className="flex flex-col gap-3" aria-label="Navigation mobile">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link py-1 text-sm"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/recherche"
              className="nav-link py-1 text-sm"
              onClick={() => setOpen(false)}
            >
              Recherche
            </Link>
            <Link
              href="/soutenir"
              className="btn-gold mt-2 w-fit"
              onClick={() => setOpen(false)}
            >
              Soutenir le média
            </Link>
            <Link
              href="/rejoindre"
              className="btn-ghost mt-2 w-fit"
              onClick={() => setOpen(false)}
            >
              Rejoindre l’Écho
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
