import type { GeoRegion } from "@/lib/cms/types";

export const GEO_REGIONS: { slug: GeoRegion; label: string }[] = [
  { slug: "afrique", label: "Afrique" },
  { slug: "caraibes-antilles", label: "Caraïbes et Antilles" },
  { slug: "amerique-latine", label: "Amérique latine" },
  { slug: "amerique-nord", label: "Amérique du Nord" },
  { slug: "europe", label: "Europe" },
  { slug: "asie-moyen-orient", label: "Asie et Moyen-Orient" },
  { slug: "oceanie", label: "Océanie" },
];

export function regionLabel(region: GeoRegion | null | undefined): string {
  return GEO_REGIONS.find((r) => r.slug === region)?.label ?? "";
}

export function isGeoRegion(value: string | undefined): value is GeoRegion {
  return GEO_REGIONS.some((r) => r.slug === value);
}

export const CARIBBEAN_COUNTRIES = [
  "Haïti",
  "Jamaïque",
  "République dominicaine",
  "Cuba",
  "Porto Rico",
  "Guadeloupe",
  "Martinique",
  "Saint-Martin",
  "Dominique",
  "Sainte-Lucie",
  "Barbade",
  "Grenade",
  "Trinidad-et-Tobago",
  "Antigua-et-Barbuda",
  "Bahamas",
  "Saint-Vincent-et-les-Grenadines",
  "Guyane",
  "Guyana",
  "Suriname",
] as const;
