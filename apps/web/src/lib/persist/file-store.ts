import { sql } from "./sql";

type DocumentRow = { name: string; payload: unknown };

const state = globalThis as unknown as {
  echoDocuments?: Map<string, unknown>;
  echoHydrate?: Promise<void>;
};

function documents(): Map<string, unknown> {
  state.echoDocuments ??= new Map();
  return state.echoDocuments;
}

export async function hydrateDocuments(): Promise<void> {
  if (!state.echoHydrate) {
    state.echoHydrate = (async () => {
      await sql(`create table if not exists app_documents (
        name text primary key,
        payload jsonb not null,
        updated_at timestamptz not null default now()
      )`);
      const rows = await sql<DocumentRow>(
        "select name, payload from app_documents",
      );
      const map = documents();
      for (const row of rows) {
        const payload =
          typeof row.payload === "string" ? JSON.parse(row.payload) : row.payload;
        map.set(row.name, payload);
      }
    })().catch((error: unknown) => {
      state.echoHydrate = undefined;
      throw error;
    });
  }
  await state.echoHydrate;
}

export function readJsonFile<T>(name: string, fallback: T): T {
  const stored = documents().get(name);
  if (stored === undefined) return fallback;
  return stored as T;
}

export async function writeJsonFile(name: string, value: unknown): Promise<void> {
  documents().set(name, value);
  await sql(
    `insert into app_documents (name, payload, updated_at)
     values ($1, $2::jsonb, now())
     on conflict (name) do update
       set payload = excluded.payload,
           updated_at = now()`,
    [name, JSON.stringify(value)],
  );
}

/** Test helper: drop the in-memory cache so the next hydrate reloads the database. */
export function resetDocumentCache(): void {
  state.echoDocuments = new Map();
  state.echoHydrate = undefined;
}
