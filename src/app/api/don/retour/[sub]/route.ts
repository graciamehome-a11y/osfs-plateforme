import { NextResponse } from "next/server";
import { getSubmission, updateSubmission } from "@/lib/submissions";
import { estPaye, fedapayConfigured, statutPaiement } from "@/lib/fedapay";

// Retour de FedaPay après paiement. Le statut est revérifié auprès de FedaPay.
export async function GET(request: Request, ctx: RouteContext<"/api/don/retour/[sub]">) {
  const { sub: id } = await ctx.params;
  const sub = await getSubmission(id);
  const origin = new URL(request.url).origin;
  const lang = sub?.lang === "en" ? "en" : "fr";
  let statut: "paye" | "echec" | "attente" = "attente";

  if (sub?.type === "don" && sub.paiement?.transactionId && fedapayConfigured()) {
    try {
      const st = await statutPaiement(sub.paiement.transactionId);
      statut = estPaye(st) ? "paye" : st === "pending" ? "attente" : "echec";
      await updateSubmission(sub.id, {
        statut: statut === "paye" ? "paye" : statut === "echec" ? "echec" : "en_cours",
        paiement: { ...sub.paiement, statut: st },
      });
    } catch (e) {
      console.error("Don : vérification FedaPay impossible", e);
    }
  }
  return NextResponse.redirect(`${origin}/${lang}/dons/merci?statut=${statut}`, 303);
}
