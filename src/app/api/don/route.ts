import { NextResponse } from "next/server";
import { addSubmission, updateSubmission } from "@/lib/submissions";
import { getSection } from "@/lib/content/store";
import { list, tr } from "@/lib/content/read";
import { creerPaiement, fedapayConfigured } from "@/lib/fedapay";

// Don : la demande est enregistrée (Administration > Demandes reçues > Dons),
// puis, si FedaPay est configuré, le donateur est envoyé vers la page de paiement.
export async function POST(request: Request) {
  let b: Record<string, unknown>;
  try {
    b = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const en = b.lang === "en";
  const str = (k: string, max = 200) => (typeof b[k] === "string" ? (b[k] as string).trim().slice(0, max) : "");
  const montant = Math.round(Number(b.montant));
  const prenom = str("prenom");
  const nom = str("nom");
  const email = str("email");
  const destination = str("destination", 64);

  const dons = await getSection("dons");
  const dest = list(dons, "destinations").find((d) => d.id === destination);
  if (b.consent !== true || !dest || !prenom || !nom || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ ok: false, message: en ? "Please check the form." : "Vérifiez le formulaire." });
  }
  if (!Number.isFinite(montant) || montant < 100 || montant > 10_000_000) {
    return NextResponse.json({ ok: false, message: en ? "The amount must be between 100 and 10,000,000 FCFA." : "Le montant doit être compris entre 100 et 10 000 000 FCFA." });
  }

  const sub = await addSubmission("don", en ? "en" : "fr", {
    prenom,
    nom,
    email,
    destination: tr(dest.nom, "fr"),
    montant: String(montant),
  });

  if (!fedapayConfigured()) {
    return NextResponse.json({ ok: true, enLigne: false });
  }

  const site = (process.env.SITE_URL || new URL(request.url).origin).replace(/\/$/, "");
  try {
    const p = await creerPaiement({
      montant,
      description: `Don OSFS : ${tr(dest.nom, "fr")}`,
      callbackUrl: `${site}/api/don/retour/${sub.id}`,
      prenom,
      nom,
      email,
    });
    await updateSubmission(sub.id, { statut: "en_cours", paiement: { fournisseur: "FedaPay", transactionId: p.transactionId, statut: "pending" } });
    return NextResponse.json({ ok: true, enLigne: true, url: p.url });
  } catch (e) {
    console.error("Don : création du paiement FedaPay impossible", e);
    await updateSubmission(sub.id, { note: "Paiement en ligne indisponible au moment du don." });
    return NextResponse.json({
      ok: false,
      message: en ? "Online payment is unavailable right now. Your pledge has been recorded; please try again later." : "Le paiement en ligne est indisponible pour le moment. Votre promesse de don est enregistrée ; réessayez plus tard.",
    });
  }
}
