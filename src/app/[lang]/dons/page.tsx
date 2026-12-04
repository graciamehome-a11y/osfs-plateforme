import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { dict } from "@/lib/dict";
import { getSection } from "@/lib/content/store";
import { list, s, tr } from "@/lib/content/read";
import { fedapayConfigured, fedapayMode } from "@/lib/fedapay";
import PageHead, { Block, Pending, Texte } from "@/components/PageHead";
import DonForm from "@/components/DonForm";

export async function generateMetadata({ params }: PageProps<"/[lang]/dons">) {
  const { lang } = await params;
  return { title: lang === "en" ? "Donate" : "Faire un don" };
}

export default async function Page({ params }: PageProps<"/[lang]/dons">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const fr = lang === "fr";
  const d = await getSection("dons");
  const enLigne = fedapayConfigured();
  const moyens = list(d, "moyens");
  const montants = s(d, "montants")
    .split(/[,;\s]+/)
    .map((x) => Number(x))
    .filter((n) => Number.isInteger(n) && n >= 100);

  return (
    <>
      <PageHead eyebrow={fr ? "Soutenir" : "Support"} title={fr ? "Faire un *don*" : "*Donate*"} photo="https://desaleswa.org/wp-content/uploads/2024/10/WhatsApp-Image-2024-10-11-a-22.44.50_49b1fe25.jpg" />
      <div className="mx-auto max-w-4xl px-4 pb-16">
        <Texte text={tr(d.intro, lang)} className="text-lg" />

        {moyens.length > 0 && (
          <ul className="mt-8 flex flex-wrap gap-2" aria-label={fr ? "Moyens de paiement" : "Payment methods"}>
            {moyens.map((m) => (
              <li key={m.id} title={tr(m.texte, lang)} className="rounded-full border border-trait px-4 py-1.5 text-sm">
                {s(m, "nom")}
              </li>
            ))}
          </ul>
        )}

        <Block title={fr ? "Votre don" : "Your donation"}>
          {!enLigne && (
            <Pending>
              {fr
                ? "Le paiement en ligne n'est pas encore activé : votre promesse de don sera enregistrée et la Congrégation vous recontactera."
                : "Online payment is not active yet: your pledge will be recorded and the Congregation will contact you."}
            </Pending>
          )}
          {enLigne && fedapayMode() === "sandbox" && (
            <Pending>{fr ? "Mode test : aucun paiement réel ne sera effectué." : "Test mode: no real payment will be made."}</Pending>
          )}
          <div className="mt-6">
            <DonForm
              lang={lang}
              montants={montants}
              destinations={list(d, "destinations").map((x) => ({ id: x.id, nom: tr(x.nom, lang), texte: tr(x.texte, lang) }))}
              l={{
                destination: fr ? "Je soutiens" : "I support",
                montant: fr ? "Montant" : "Amount",
                autre: fr ? "Montant de votre choix" : "Amount of your choice",
                prenom: fr ? "Prénom" : "First name",
                nom: fr ? "Nom" : "Last name",
                email: fr ? "E-mail (pour le reçu)" : "Email (for the receipt)",
                consent: dict[lang].common.consent,
                payer: enLigne ? (fr ? "Continuer vers le paiement" : "Continue to payment") : fr ? "Enregistrer ma promesse de don" : "Record my pledge",
                attente: fr ? "Un instant…" : "One moment…",
                enregistre: fr ? "Merci ! Votre promesse de don est enregistrée. La Congrégation vous recontactera." : "Thank you! Your pledge has been recorded. The Congregation will contact you.",
                erreur: fr ? "Envoi impossible, réessayez." : "Could not send, please retry.",
              }}
            />
          </div>
          <p className="text-xs text-gris">
            {fr
              ? "Le paiement se fait sur la page sécurisée de FedaPay. Le site ne voit ni ne conserve aucune donnée de carte ou de compte Mobile Money."
              : "Payment takes place on FedaPay's secure page. The website never sees or stores any card or Mobile Money account data."}
          </p>
        </Block>

        {tr(d.autres, lang) && (
          <Block title={fr ? "Autres façons de donner" : "Other ways to give"}>
            <Texte text={tr(d.autres, lang)} />
          </Block>
        )}
        {tr(d.recu, lang) && (
          <Block title={fr ? "Reçu et utilisation des dons" : "Receipts and use of donations"}>
            <Texte text={tr(d.recu, lang)} />
          </Block>
        )}
      </div>
    </>
  );
}
