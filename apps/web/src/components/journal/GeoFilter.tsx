import Link from "next/link";
import { GEO_REGIONS, isGeoRegion } from "@/lib/geo";

export function GeoFilter({
  basePath,
  region,
  extra,
}: {
  basePath: string;
  region?: string;
  extra?: Record<string, string | undefined>;
}) {
  const current = isGeoRegion(region) ? region : "";
  function href(next: string) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(extra ?? {})) {
      if (value) params.set(key, value);
    }
    if (next) params.set("region", next);
    const query = params.toString();
    return query ? `${basePath}?${query}` : basePath;
  }

  return (
    <nav className="mt-6 flex flex-wrap gap-2" aria-label="Filtres géographiques">
      <Link
        href={href("")}
        className={`border px-3 py-1.5 font-sans text-[10px] uppercase tracking-[0.14em] ${
          !current ? "border-gold text-gold" : "border-ink/20 text-ink/70"
        }`}
      >
        Toutes les régions
      </Link>
      {GEO_REGIONS.map((item) => (
        <Link
          key={item.slug}
          href={href(item.slug)}
          className={`border px-3 py-1.5 font-sans text-[10px] uppercase tracking-[0.14em] ${
            current === item.slug ? "border-gold text-gold" : "border-ink/20 text-ink/70"
          }`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
