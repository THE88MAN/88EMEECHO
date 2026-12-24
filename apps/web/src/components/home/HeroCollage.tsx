import Image from "next/image";
import { PHOTOS } from "@/lib/cms/media";

const shots = [
  { photo: PHOTOS.citadelle, place: "Citadelle, Haïti", className: "left-3 top-6 h-36 w-28 rotate-[-8deg] md:left-6 md:h-48 md:w-36" },
  { photo: PHOTOS.lalibela, place: "Lalibela, Éthiopie", className: "right-3 top-4 h-32 w-40 rotate-[4deg] md:right-8 md:h-40 md:w-52" },
  { photo: PHOTOS.makola, place: "Makola, Accra", className: "bottom-8 left-4 h-32 w-28 rotate-[5deg] md:left-8 md:h-44 md:w-36" },
  { photo: PHOTOS.kingston, place: "Kingston, Jamaïque", className: "bottom-6 right-4 h-28 w-40 rotate-[-3deg] md:right-10 md:h-36 md:w-52" },
];

export function HeroCollage() {
  return (
    <div className="relative min-h-[320px] overflow-hidden md:min-h-[420px]">
      <div className="paper absolute inset-3 rotate-[-2deg] shadow-2xl md:inset-6" />
      {shots.map(({ photo, place, className }) => (
        <figure
          key={photo.src}
          className={`absolute overflow-hidden border border-ivory/30 bg-ink shadow-xl ${className}`}
        >
          <Image src={photo.src} alt={photo.alt} fill className="object-cover" sizes="220px" />
          <figcaption className="absolute bottom-0 left-0 right-0 bg-ink/65 px-1 py-0.5 font-sans text-[8px] uppercase tracking-[0.08em] text-ivory">
            {place} · {photo.credit}
          </figcaption>
        </figure>
      ))}
      <div className="absolute inset-y-16 left-1/2 z-10 w-[42%] -translate-x-1/2 overflow-hidden border border-gold/40 bg-ink shadow-2xl">
        <Image
          src={PHOTOS.greatZimbabwe.src}
          alt={PHOTOS.greatZimbabwe.alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 50vw, 320px"
          priority
        />
        <p className="absolute bottom-2 right-2 bg-ink/70 px-1 font-sans text-[8px] uppercase tracking-[0.12em] text-ivory">
          Grand Zimbabwe · {PHOTOS.greatZimbabwe.credit}
        </p>
      </div>
      <div
        className="pointer-events-none absolute left-1/2 top-[42%] z-20 h-56 w-56 -translate-x-1/2 -translate-y-1/2"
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
