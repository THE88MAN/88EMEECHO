/**
 * Store veille in-memory (stub process) — simule file persistante + journal.
 * Pas d’écriture Supabase réelle en Phase 3 démo.
 */

import { readJsonFile, writeJsonFile } from "@/lib/persist/file-store";
import { collectFeedDrafts, saveCollectDraft } from "./collect";
import {
  initialVeilleItems,
  initialVeilleJournal,
  initialVeilleRuns,
  veilleCronStubs,
} from "./seed";
import {
  canHumanValidate,
  nextStage,
  shouldBlockAutoPublish,
  statusForStage,
  type PipelineActionResult,
} from "./pipeline";
import type {
  VeilleCronStub,
  VeilleJournalEntry,
  VeilleQueueItem,
  VeilleRun,
} from "./types";

type Store = {
  runs: VeilleRun[];
  items: VeilleQueueItem[];
  journal: VeilleJournalEntry[];
  crons: VeilleCronStub[];
  lastDailyRunDay: string | null;
  lastWeeklyRunDay: string | null;
};

const FILE = "veille.json";
const g = globalThis as unknown as { __echoVeilleStore?: Store };

function seedStore(): Store {
  return {
    runs: structuredClone(initialVeilleRuns),
    items: structuredClone(initialVeilleItems),
    journal: structuredClone(initialVeilleJournal),
    crons: structuredClone(veilleCronStubs).map((cron) =>
      cron.id === "cron-1"
        ? {
            ...cron,
            cronExpr: "0 8 * * *",
            enabled: true,
            description:
              "Veille réelle à 8 h, heure de Paris. Brouillons seulement, validation humaine avant publication.",
          }
        : cron,
    ),
    lastDailyRunDay: null,
    lastWeeklyRunDay: null,
  };
}

function store(): Store {
  if (!g.__echoVeilleStore) {
    const stored = readJsonFile<Store | null>(FILE, null);
    g.__echoVeilleStore = stored?.runs ? stored : seedStore();
  }
  return g.__echoVeilleStore;
}

async function persist(): Promise<void> {
  await writeJsonFile(FILE, store());
}

function parisDay(date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Paris",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

async function log(
  level: VeilleJournalEntry["level"],
  message: string,
  runId: string | null = null,
  itemId: string | null = null,
) {
  store().journal.unshift({
    id: `j-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    runId,
    itemId,
    level,
    message,
    createdAt: new Date().toISOString(),
  });
  await persist();
}

export function listVeilleRuns(): VeilleRun[] {
  return store().runs;
}

export function listVeilleItems(): VeilleQueueItem[] {
  return store().items;
}

export function getVeilleItem(id: string): VeilleQueueItem | undefined {
  return store().items.find((i) => i.id === id);
}

export function listVeilleJournal(limit = 40): VeilleJournalEntry[] {
  return store().journal.slice(0, limit);
}

export function listVeilleCrons(): VeilleCronStub[] {
  return store().crons;
}

export function countItemsByStage(): Record<string, number> {
  const c: Record<string, number> = {};
  for (const i of store().items) {
    c[i.stage] = (c[i.stage] ?? 0) + 1;
  }
  return c;
}

export async function startVeilleRun(label?: string): Promise<PipelineActionResult> {
  const run: VeilleRun = {
    id: `run-${Date.now()}`,
    label: label ?? `Run manuel ${new Date().toISOString().slice(0, 16)}`,
    status: "en_cours",
    scheduledFor: null,
    startedAt: new Date().toISOString(),
    finishedAt: null,
    triggeredBy: "admin-stub",
    statesTargeted: ["SN", "CI", "GH", "NG", "KE", "ZA"],
    languagesMonitored: ["fr", "en", "es", "pt", "ht", "nl", "ar", "sw", "am"],
    notes:
      "Collecte des flux autorisés. Textes publics en français. Aucune publication automatique.",
  };
  store().runs.unshift(run);
  await persist();
  await log("info", `Veille lancée : ${run.label}`, run.id);
  const created = await ingestDrafts(run.id);
  run.status = "termine";
  run.finishedAt = new Date().toISOString();
  await persist();
  return {
    ok: true,
    message: `Run « ${run.label} » terminé. ${created} brouillon(s) en attente de validation.`,
  };
}

async function ingestDrafts(runId: string): Promise<number> {
  const collected = await collectFeedDrafts(2);
  let created = 0;
  for (const item of collected) {
    const duplicate = store().items.some(
      (existing) => existing.candidateSourceUrl === item.url,
    );
    if (duplicate) continue;
    const id = `veille-${Date.now()}-${created}`;
    const article = await saveCollectDraft(item, id);
    const queue: VeilleQueueItem = {
      id,
      runId,
      stateCode: item.country,
      stage: "validation",
      publicationStatus: "A_VERIFIER",
      uncertainty: "faible",
      sourceLanguage: item.language,
      sections: {
        titre: article.title,
        chapo: article.dek,
        contexte: item.excerpt,
        faits: "À vérifier par la rédaction.",
        enjeux: "À rédiger après vérification.",
        aConfirmer: "Brouillon automatique — publication interdite sans validation humaine.",
        sources: [item.url],
      },
      autoPublishBlocked: true,
      blockReason: "Validation humaine obligatoire.",
      candidateSourceName: item.sourceName,
      candidateSourceUrl: item.url,
      sourceIds: [],
      isDemo: false,
      cmsArticleId: article.id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    store().items.unshift(queue);
    created += 1;
  }
  await persist();
  await log(
    "info",
    created
      ? `${created} brouillon(s) créés, en attente de validation.`
      : "Aucun nouveau brouillon vérifiable.",
    runId,
  );
  return created;
}

export async function runScheduledVeille(opts: { weekly: boolean }): Promise<void> {
  const day = parisDay();
  const snap = store();
  if (snap.lastDailyRunDay === day && (!opts.weekly || snap.lastWeeklyRunDay === day)) {
    return;
  }
  if (snap.lastDailyRunDay !== day) {
    snap.lastDailyRunDay = day;
    await persist();
    const run = await startVeilleRun(`Veille quotidienne ${day} · 8 h Paris`);
    await log("info", run.message, null);
  }
  if (opts.weekly && snap.lastWeeklyRunDay !== day) {
    snap.lastWeeklyRunDay = day;
    await persist();
    await log(
      "info",
      "Propositions hebdomadaires : documentaires, films, dossiers et personnalité restent à rédiger et à valider. Rien n’est publié automatiquement.",
    );
  }
}

export async function suspendVeilleRun(runId: string): Promise<PipelineActionResult> {
  const run = store().runs.find((r) => r.id === runId);
  if (!run) return { ok: false, message: "Run introuvable." };
  if (run.status !== "en_cours" && run.status !== "planifie") {
    return { ok: false, message: `Impossible de suspendre un run « ${run.status} ».` };
  }
  run.status = "suspendu";
  await persist();
  await log("info", `Run suspendu : ${run.label}`, run.id);
  return { ok: true, message: `Stub : run « ${run.label} » suspendu.` };
}

export async function resumeVeilleRun(runId: string): Promise<PipelineActionResult> {
  const run = store().runs.find((r) => r.id === runId);
  if (!run) return { ok: false, message: "Run introuvable." };
  if (run.status !== "suspendu") {
    return { ok: false, message: "Seuls les runs suspendus peuvent reprendre." };
  }
  run.status = "en_cours";
  await log("info", `Run repris : ${run.label}`, run.id);
  return { ok: true, message: `Stub : run « ${run.label} » repris.` };
}

export async function advanceItemStage(itemId: string): Promise<PipelineActionResult> {
  const item = store().items.find((i) => i.id === itemId);
  if (!item) return { ok: false, message: "Item introuvable." };
  if (item.stage === "rejete" || item.stage === "publie") {
    return { ok: false, message: "Item terminal — pas d’avancement." };
  }

  const gate = shouldBlockAutoPublish(item);
  if (item.stage === "collecte" && gate.reason?.includes("interdite")) {
    item.stage = "rejete";
    item.autoPublishBlocked = true;
    item.blockReason = gate.reason;
    await log("warn", gate.reason, item.runId, item.id);
    return { ok: false, message: gate.reason, item };
  }

  const nxt = nextStage(item.stage);
  if (!nxt) return { ok: false, message: "Fin de pipeline." };

  if (nxt === "publie") {
    return {
      ok: false,
      message:
        "Publication réservée à une validation humaine explicite (pas d’auto-publish).",
      item,
    };
  }

  item.stage = nxt;
  item.publicationStatus = statusForStage(nxt);
  item.updatedAt = new Date().toISOString();
  const block = shouldBlockAutoPublish(item);
  item.autoPublishBlocked = block.blocked;
  item.blockReason = block.reason;
  await log("info", `Item avancé → ${nxt}`, item.runId, item.id);
  return {
    ok: true,
    message: `Stub : item passé à « ${nxt} » (statut ${item.publicationStatus}).`,
    item,
  };
}

export async function humanValidateItem(itemId: string): Promise<PipelineActionResult> {
  const item = store().items.find((i) => i.id === itemId);
  if (!item) return { ok: false, message: "Item introuvable." };
  if (!canHumanValidate(item)) {
    return {
      ok: false,
      message:
        "Validation impossible : item hors étape « validation » / À VÉRIFIER, ou source interdite.",
    };
  }
  if (item.uncertainty === "forte") {
    return {
      ok: false,
      message:
        "Incertitude forte : lever les points « à confirmer » avant validation (charte).",
    };
  }
  item.publicationStatus = "VALIDE";
  item.uncertainty = "aucune";
  item.sections.aConfirmer = "Néant — validé (stub humain).";
  item.autoPublishBlocked = false;
  item.blockReason = null;
  item.updatedAt = new Date().toISOString();
  await log("info", "Validation humaine (stub) — statut VALIDE", item.runId, item.id);
  return {
    ok: true,
    message: "Stub : item validé. Publication manuelle encore requise.",
    item,
  };
}

export async function humanPublishItem(itemId: string): Promise<PipelineActionResult> {
  const item = store().items.find((i) => i.id === itemId);
  if (!item) return { ok: false, message: "Item introuvable." };
  if (item.publicationStatus !== "VALIDE" && item.publicationStatus !== "A_VERIFIER") {
    return { ok: false, message: "Publier uniquement depuis VALIDE (ou re-valider)." };
  }
  if (item.uncertainty !== "aucune") {
    return {
      ok: false,
      message: "Pas de publication tant que l’incertitude n’est pas levée.",
    };
  }
  if (item.publicationStatus === "A_VERIFIER") {
    const v = await humanValidateItem(itemId);
    if (!v.ok) return v;
  }
  item.stage = "publie";
  item.publicationStatus = "PUBLIE";
  item.autoPublishBlocked = false;
  item.blockReason = null;
  item.updatedAt = new Date().toISOString();
  await log("info", "Publication humaine (stub) — PUBLIÉ", item.runId, item.id);
  return {
    ok: true,
    message:
      "Stub : item marqué PUBLIÉ. Pas d’écriture Supabase — démo locale uniquement.",
    item,
  };
}

export async function markCorrectionNeeded(itemId: string): Promise<PipelineActionResult> {
  const item = store().items.find((i) => i.id === itemId);
  if (!item) return { ok: false, message: "Item introuvable." };
  item.publicationStatus = "CORRECTION_NECESSAIRE";
  item.autoPublishBlocked = true;
  item.blockReason = "Correction nécessaire — republier interdit tant que non traité.";
  item.updatedAt = new Date().toISOString();
  await log("warn", "Statut CORRECTION NÉCESSAIRE", item.runId, item.id);
  return { ok: true, message: "Stub : correction nécessaire signalée.", item };
}
