import { NextResponse } from "next/server";
import { TYPES, addSubmission, type SubType } from "@/lib/submissions";
import { calendrierCantine } from "@/lib/cantine";
import { statutDuJour } from "@/lib/calendrier";

// Réception des formulaires publics : la demande est enregistrée et apparaît
// dans l'administration (Demandes reçues), où son statut est suivi.
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const type = String(body.type);
  const en = body.lang === "en";
  if (!(TYPES as readonly string[]).includes(type) || body.consent !== true) {
    return NextResponse.json({ ok: false }, { status: 422 });
  }
  const data: Record<string, string> = {};
  for (const [k, v] of Object.entries(body)) {
    if (["type", "consent", "lang"].includes(k) || typeof v !== "string") continue;
    if (Object.keys(data).length >= 30) break;
    data[k.slice(0, 40)] = v.slice(0, 4000);
  }

  if (type === "marathon" && data.regles !== "on") {
    return NextResponse.json({ ok: false }, { status: 422 });
  }

  if (type === "cantine") {
    const date = data.date ?? "";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || data.regles !== "on") {
      return NextResponse.json({ ok: false }, { status: 422 });
    }
    const statut = statutDuJour(await calendrierCantine(), date);
    if (statut !== "libre") {
      const message =
        statut === "cours"
          ? en
            ? "This date is a school day: the canteen is not available. Please choose a date shown in green."
            : "Cette date est un jour de cours : la cantine n'est pas disponible. Choisissez une date en vert dans le calendrier."
          : en
            ? "This date is already booked. Please choose another date."
            : "Cette date est déjà réservée. Choisissez une autre date.";
      return NextResponse.json({ ok: false, message });
    }
  }

  await addSubmission(type as SubType, en ? "en" : "fr", data);
  return NextResponse.json({ ok: true });
}
