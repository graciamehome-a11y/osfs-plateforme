import type { Locale } from "../i18n";
import type { I18n, Item, SectionData } from "./schema";

// Aides de lecture du contenu, utilisables côté serveur et client.

export const TODO_FR = "[À COMPLÉTER]";
export const TODO_EN = "[TO BE COMPLETED]";

export function tr(v: unknown, lang: Locale): string {
  if (!v || typeof v !== "object") return typeof v === "string" ? v : "";
  const o = v as Partial<I18n>;
  return (o[lang] || o.fr || "").trim();
}

export const s = (d: SectionData, key: string): string =>
  typeof d[key] === "string" ? (d[key] as string) : "";

export function list<T extends Item = Item>(d: SectionData, key: string): T[] {
  return Array.isArray(d[key]) ? (d[key] as T[]) : [];
}

export const paragraphs = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

export const isTodo = (text: string) => text.includes("[À COMPLÉTER") || text.includes("[TO BE COMPLETED");

export function formatDate(iso: string, lang: Locale) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
