import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { cacheLife, cacheTag } from "next/cache";
import type { Content, Field, I18n, Item, SectionData, SectionDef } from "./schema";

// Stockage provisoire : fichiers JSON dans /data. Fonctionne en local (npm run dev).
// En production (Vercel, système de fichiers en lecture seule), cette couche sera
// remplacée par une base de données (Supabase prévu) sans changer les pages.
const dir = path.join(process.cwd(), "data");
const contentFile = path.join(dir, "content.json");

export const CONTENT_TAG = "content";

async function readJson<T>(file: string, fallback: T): Promise<T> {
  try {
    return JSON.parse(await fs.readFile(file, "utf8")) as T;
  } catch {
    return fallback;
  }
}

export async function writeJson(file: string, data: unknown) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  const tmp = `${file}.${randomUUID()}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(data, null, 2) + "\n", "utf8");
  await fs.rename(tmp, file);
}

export { readJson };

export async function getContent(): Promise<Content> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");
  return readJson<Content>(contentFile, {});
}

export async function getSection(id: string): Promise<SectionData> {
  return (await getContent())[id] ?? {};
}

export async function saveSection(id: string, data: SectionData) {
  const all = await readJson<Content>(contentFile, {});
  all[id] = data;
  await writeJson(contentFile, all);
}

// ---- Validation : ne garde que les champs connus, au bon type ----

const str = (v: unknown, max = 20000) => (typeof v === "string" ? v.slice(0, max) : "");

function cleanField(f: Field, v: unknown): unknown {
  switch (f.type) {
    case "i18n":
    case "i18n-long": {
      const o = (v ?? {}) as Partial<I18n>;
      return { fr: str(o.fr), en: str(o.en) };
    }
    case "bool":
      return v === true;
    case "number": {
      const n = Number(v);
      return v === "" || v == null || Number.isNaN(n) ? "" : n;
    }
    case "url": {
      const s = str(v, 2000).trim();
      return s === "" || /^https?:\/\//i.test(s) || s.startsWith("/") ? s : "";
    }
    case "date": {
      const s = str(v, 10);
      return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : "";
    }
    case "select":
      return f.options?.some((o) => o.value === v) ? v : (f.options?.[0]?.value ?? "");
    default:
      return str(v, 2000).trim();
  }
}

export function cleanSection(def: SectionDef, raw: unknown): SectionData {
  const src = (raw ?? {}) as Record<string, unknown>;
  const out: SectionData = {};
  for (const f of def.fields) out[f.key] = cleanField(f, src[f.key]);
  for (const l of def.lists) {
    const items = Array.isArray(src[l.key]) ? (src[l.key] as Record<string, unknown>[]) : [];
    out[l.key] = items.slice(0, 500).map((it) => {
      const item: Item = { id: typeof it.id === "string" && it.id ? it.id.slice(0, 64) : randomUUID() };
      for (const f of l.fields) item[f.key] = cleanField(f, it[f.key]);
      return item;
    });
  }
  return out;
}
