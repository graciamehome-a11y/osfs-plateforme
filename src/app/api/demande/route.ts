import { NextResponse } from "next/server";
import { TYPES, addSubmission, type SubType } from "@/lib/submissions";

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
  if (!(TYPES as readonly string[]).includes(type) || body.consent !== true) {
    return NextResponse.json({ ok: false }, { status: 422 });
  }
  const data: Record<string, string> = {};
  for (const [k, v] of Object.entries(body)) {
    if (["type", "consent", "lang"].includes(k) || typeof v !== "string") continue;
    if (Object.keys(data).length >= 30) break;
    data[k.slice(0, 40)] = v.slice(0, 4000);
  }
  await addSubmission(type as SubType, String(body.lang ?? "fr"), data);
  return NextResponse.json({ ok: true });
}
