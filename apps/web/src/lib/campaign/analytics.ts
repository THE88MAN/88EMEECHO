import { readJsonFile, writeJsonFile } from "@/lib/persist/file-store";
import { MEASURE_COOKIE } from "./consent";

export { MEASURE_COOKIE };

export const ULULE_PLACEMENTS = [
  "banniere-accueil",
  "nav",
  "soutenir",
  "rejoindre",
  "article",
  "documentaire",
  "flottant",
  "pied-de-page",
  "abonnement",
] as const;

export type UlulePlacement = (typeof ULULE_PLACEMENTS)[number];

type ClickStore = {
  total: number;
  byPlacement: Record<string, number>;
};

const STORE = "ulule-clicks";

export function isUlulePlacement(value: string): value is UlulePlacement {
  return (ULULE_PLACEMENTS as readonly string[]).includes(value);
}

export function readUluleClicks(): ClickStore {
  const stored = readJsonFile<ClickStore | null>(STORE, null);
  if (!stored || typeof stored.total !== "number") {
    return { total: 0, byPlacement: {} };
  }
  return {
    total: stored.total,
    byPlacement: stored.byPlacement ?? {},
  };
}

export async function recordUluleClick(placement: UlulePlacement): Promise<ClickStore> {
  const current = readUluleClicks();
  const next: ClickStore = {
    total: current.total + 1,
    byPlacement: {
      ...current.byPlacement,
      [placement]: (current.byPlacement[placement] ?? 0) + 1,
    },
  };
  await writeJsonFile(STORE, next);
  return next;
}
