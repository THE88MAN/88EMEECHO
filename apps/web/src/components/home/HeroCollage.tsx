export function HeroCollage() {
  return (
    <div className="relative min-h-[420px] overflow-hidden md:min-h-[560px]">
      <div className="absolute inset-0 bg-ink" />
      <div
        className="absolute -left-10 top-10 h-64 w-48 rotate-[-8deg] bg-indigo/80"
        aria-hidden
      />
      <div
        className="absolute right-0 top-0 h-40 w-56 bg-[repeating-linear-gradient(90deg,#B23A1E_0_18px,#F2E8D5_18px_28px,#1F2A6B_28px_46px)] opacity-80"
        aria-hidden
      />
      <div
        className="absolute bottom-8 left-8 h-36 w-52 rotate-[4deg] border border-ivory/20 bg-terre"
        aria-hidden
      />
      <div
        className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2"
        aria-hidden
      >
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="absolute inset-0 rounded-full border border-gold/40 animate-echo-wave"
            style={{ animationDelay: `${i * 1.6}s` }}
          />
        ))}
        <span className="absolute inset-[38%] flex items-center justify-center font-condensed text-4xl text-gold/80">
          88
        </span>
      </div>
      <div className="absolute inset-y-8 right-6 w-[58%] overflow-hidden border border-ivory/10 bg-gradient-to-br from-terra/40 via-ink to-indigo/50 shadow-2xl md:right-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(242,232,213,0.18),transparent_42%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-ink to-transparent" />
        <p className="absolute bottom-3 right-3 font-sans text-[9px] uppercase tracking-[0.18em] text-ivory/70">
          Collage artistique · illustration
        </p>
      </div>
      <div className="film-grain" />
    </div>
  );
}
