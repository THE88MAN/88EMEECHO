import Image from "next/image";

export function HeroCollage() {
  return (
    <div className="relative min-h-[420px] overflow-hidden md:min-h-[560px]">
      <div className="paper absolute inset-3 rotate-[-2deg] shadow-2xl md:inset-6" />
      <div className="absolute left-4 top-8 h-40 w-28 rotate-[-11deg] overflow-hidden border border-ivory/30 bg-ink shadow-xl md:left-8 md:h-52 md:w-36">
        <Image
          src="/logo-88-mark.png"
          alt="Monogramme LE 88ÈME ÉCHO"
          width={160}
          height={160}
          className="h-full w-full object-cover"
        />
        <p className="absolute bottom-1 left-1 font-sans text-[8px] uppercase tracking-[0.14em] text-ivory/80">
          Logo · illustration
        </p>
      </div>
      <div className="absolute right-2 top-2 h-14 w-32 bg-[repeating-linear-gradient(90deg,#B23A1E_0_12px,#F2E8D5_12px_18px,#1F2A6B_18px_30px)] shadow-md md:right-6" />
      <div className="absolute bottom-10 left-6 h-28 w-40 rotate-[5deg] border border-ink/20 bg-[#e7d7b8] p-3 shadow-lg md:left-10">
        <p className="font-sans text-[9px] uppercase tracking-[0.16em] text-terra">
          Papier
        </p>
        <p className="mt-2 font-serif text-xs leading-snug text-ink/80">
          Récits. Mémoires. Transmission.
        </p>
      </div>
      <div className="absolute inset-y-8 right-3 z-10 w-[58%] overflow-hidden border border-gold/40 bg-ink shadow-2xl md:right-8">
        <Image
          src="/logo-88eme-echo.png"
          alt="Logo LE 88ÈME ÉCHO"
          fill
          className="object-contain p-6"
          sizes="(max-width: 768px) 70vw, 420px"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-ink/10" />
        <p className="absolute bottom-3 right-3 font-sans text-[9px] uppercase tracking-[0.18em] text-ivory">
          Collage artistique · illustration
        </p>
      </div>
      <div
        className="pointer-events-none absolute left-[58%] top-[42%] z-20 h-56 w-56 -translate-x-1/2 -translate-y-1/2"
        aria-hidden
      >
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="absolute rounded-full border-2 border-gold/70"
            style={{ inset: `${i * -18}px` }}
          />
        ))}
        {[0, 1, 2].map((i) => (
          <span
            key={`wave-${i}`}
            className="absolute inset-0 rounded-full border border-gold/50 animate-echo-wave"
            style={{ animationDelay: `${i * 1.6}s` }}
          />
        ))}
      </div>
      <div className="film-grain" />
    </div>
  );
}
