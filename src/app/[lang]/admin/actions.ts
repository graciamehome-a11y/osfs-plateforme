"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { checkPassword, closeSession, openSession, requireAdmin } from "@/lib/auth";
import { sectionById } from "@/lib/content/schema";
import { CONTENT_TAG, cleanSection, saveSection } from "@/lib/content/store";
import { RESERVATIONS_TAG, STATUTS, updateSubmission, type Statut } from "@/lib/submissions";

const langOf = (v: FormDataEntryValue | null) => (v === "en" ? "en" : "fr");

export async function login(_: unknown, formData: FormData) {
  const lang = langOf(formData.get("lang"));
  if (!checkPassword(String(formData.get("password") ?? ""))) {
    return { error: "Mot de passe incorrect." };
  }
  await openSession();
  redirect(`/${lang}/admin`);
}

export async function logout(formData: FormData) {
  await closeSession();
  redirect(`/${langOf(formData.get("lang"))}/admin`);
}

export async function saveSectionAction(sectionId: string, json: string) {
  await requireAdmin();
  const def = sectionById(sectionId);
  if (!def) return { ok: false, message: "Section inconnue." };
  let raw: unknown;
  try {
    raw = JSON.parse(json);
  } catch {
    return { ok: false, message: "Données illisibles." };
  }
  await saveSection(sectionId, cleanSection(def, raw));
  updateTag(CONTENT_TAG);
  return { ok: true, message: "Enregistré. Le site est à jour." };
}

export async function updateSubmissionAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const statut = String(formData.get("statut") ?? "") as Statut;
  if (!(statut in STATUTS)) return;
  await updateSubmission(id, { statut, note: String(formData.get("note") ?? "").slice(0, 2000) });
  updateTag(RESERVATIONS_TAG);
}
