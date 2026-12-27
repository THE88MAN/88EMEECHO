import Image from "next/image";

export function EditorialVisual({
  label = "Illustration · logo du média",
  tall = false,
  hero = false,
  src,
  alt = "",
  credit,
  caption,
  tone = "paper",
}: {
  label?: string;
  tall?: boolean;
  hero?: boolean;
  src?: string | null;
  alt?: string;
  credit?: string | null;
  caption?: string | null;
  tone?: "paper" | "dark";
}) {
  const captionClass =
    tone === "dark"
      ? "bg-ink font-sans text-[11px] leading-snug text-ivory/85"
      : "bg-[#f7f0e2] font-sans text-[11px] leading-snug text-ink/75";

  if (src) {
    return (
      <figure className="border border-ink/10 bg-ink">
        <div
          className={`relative overflow-hidden ${
            hero ? "h-72 md:h-[28rem]" : tall ? "h-56 md:h-72" : "h-40"
          }`}
        >
          <Image
            src={src}
            alt={alt}
            fill
            className={`object-cover ${hero ? "object-center" : "object-top"}`}
            sizes={hero ? "(max-width: 768px) 100vw, 768px" : "(max-width: 768px) 100vw, 640px"}
          />
        </div>
        <figcaption className={`px-2 py-1.5 ${captionClass}`}>
          {caption ?? credit ?? label}
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="border border-ink/10">
      <div
        className={`relative overflow-hidden bg-ink ${
          hero ? "h-72 md:h-[28rem]" : tall ? "h-56 md:h-72" : "h-40"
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
        </div>
        <div className="film-grain" />
        <p className="absolute bottom-2 right-2 font-sans text-[9px] uppercase tracking-[0.16em] text-ivory/80">
          {label}
        </p>
      </div>
      {caption ? (
        <figcaption className={`px-2 py-1.5 ${captionClass}`}>{caption}</figcaption>
      ) : null}
    </figure>
  );
}
