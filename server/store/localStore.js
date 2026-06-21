import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, "..", "data");
const dataFile = path.join(dataDir, "store.json");

let state = { users: [], roadmaps: [] };

export async function initStore() {
  await mkdir(dataDir, { recursive: true });
  try {
    state = JSON.parse(await readFile(dataFile, "utf8"));
  } catch {
    await save();
  }
}

export function localStore() {
  return state;
}

export async function save() {
  await writeFile(dataFile, JSON.stringify(state, null, 2));
}

export function makeId(prefix) {
  return `${prefix}_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}
