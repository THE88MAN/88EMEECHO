import Image from "next/image";

export function EditorialVisual({
  label = "Illustration · logo du média",
  tall = false,
}: {
  label?: string;
  tall?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden border border-ink/10 bg-ink ${
        tall ? "h-56 md:h-72" : "h-40"
      }`}
    >
      <div className="paper absolute inset-0 opacity-30" />
      <div className="absolute -left-6 top-4 h-24 w-20 rotate-[-8deg] bg-terra/80" />
      <div className="absolute right-3 top-0 h-16 w-28 bg-[repeating-linear-gradient(90deg,#B23A1E_0_10px,#F2E8D5_10px_16px,#1F2A6B_16px_26px)]" />
      <div className="absolute inset-0 flex items-center justify-center">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="absolute h-28 w-28 rounded-full border border-gold/50"
            style={{ transform: `scale(${1 + i * 0.35})` }}
          />
        ))}
        <Image
          src="/logo-88eme-echo.png"
          alt=""
          width={88}
          height={88}
          className="relative z-10 h-16 w-16 object-cover shadow-lg"
        />
      </div>
      <div className="film-grain" />
      <p className="absolute bottom-2 right-2 font-sans text-[9px] uppercase tracking-[0.16em] text-ivory/80">
        {label}
      </p>
    </div>
  );
}
