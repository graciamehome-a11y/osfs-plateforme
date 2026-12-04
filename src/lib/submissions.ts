import "server-only";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { cacheLife, cacheTag } from "next/cache";
import { readJson, writeJson } from "./content/store";

// Demandes reçues par les formulaires publics (réservations, inscriptions, dons, contact).
// Fichier local non versionné : il contient des données personnelles.
const file = path.join(process.cwd(), "data", "submissions.json");

export const TYPES = ["cantine", "marathon", "don", "contact"] as const;
export type SubType = (typeof TYPES)[number];

export const STATUTS = {
  nouveau: "Nouvelle",
  en_cours: "En cours de traitement",
  accepte: "Acceptée",
  refuse: "Refusée",
  paye: "Payée",
  echec: "Paiement échoué",
  archive: "Archivée",
} as const;
export type Statut = keyof typeof STATUTS;

export type Submission = {
  id: string;
  type: SubType;
  lang: string;
  createdAt: string;
  statut: Statut;
  note: string;
  data: Record<string, string>;
  paiement?: { fournisseur: string; transactionId: string; statut: string };
};

export const listSubmissions = () => readJson<Submission[]>(file, []);

export async function addSubmission(type: SubType, lang: string, data: Record<string, string>) {
  const all = await listSubmissions();
  const sub: Submission = {
    id: randomUUID(),
    type,
    lang: lang === "en" ? "en" : "fr",
    createdAt: new Date().toISOString(),
    statut: "nouveau",
    note: "",
    data,
  };
  all.unshift(sub);
  await writeJson(file, all);
  return sub;
}

export async function updateSubmission(id: string, patch: Partial<Omit<Submission, "id">>) {
  const all = await listSubmissions();
  const i = all.findIndex((x) => x.id === id);
  if (i < 0) return null;
  all[i] = { ...all[i], ...patch };
  await writeJson(file, all);
  return all[i];
}

export const RESERVATIONS_TAG = "reservations";

// Dates de la Grande Cantine bloquées par une réservation acceptée.
export async function datesCantineReservees(): Promise<string[]> {
  "use cache";
  cacheTag(RESERVATIONS_TAG);
  cacheLife("max");
  const all = await listSubmissions();
  return all
    .filter((x) => x.type === "cantine" && x.statut === "accepte" && /^\d{4}-\d{2}-\d{2}$/.test(x.data.date ?? ""))
    .map((x) => x.data.date);
}

export async function getSubmission(id: string) {
  return (await listSubmissions()).find((x) => x.id === id) ?? null;
}
