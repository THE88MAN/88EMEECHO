import { mkdirSync, readFileSync, writeFileSync, existsSync } from "fs";
import { dirname, join } from "path";

const DATA_DIR = join(process.cwd(), ".data");

export function dataPath(name: string): string {
  return join(DATA_DIR, name);
}

export function readJsonFile<T>(name: string, fallback: T): T {
  const path = dataPath(name);
  try {
    if (!existsSync(path)) return fallback;
    return JSON.parse(readFileSync(path, "utf8")) as T;
  } catch {
    return fallback;
  }
}

export function writeJsonFile(name: string, value: unknown): void {
  const path = dataPath(name);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(value, null, 2), "utf8");
}
