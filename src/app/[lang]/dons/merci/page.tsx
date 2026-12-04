import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "@/lib/i18n";
import PageHead from "@/components/PageHead";

export const metadata = { robots: { index: false } };

const textes = {
  paye: {
    fr: ["Merci pour votre don !", "Votre paiement a bien été reçu. Un reçu vous sera envoyé par e-mail."],
    en: ["Thank you for your donation!", "Your payment has been received. A receipt will be sent to you by email."],
  },
  attente: {
    fr: ["Paiement en cours de confirmation", "Votre paiement n'est pas encore confirmé. S'il aboutit, vous recevrez un reçu par e-mail."],
    en: ["Payment being confirmed", "Your payment is not confirmed yet. If it goes through, you will receive a receipt by email."],
  },
  echec: {
    fr: ["Le paiement n'a pas abouti", "Aucun montant n'a été prélevé. Vous pouvez réessayer."],
    en: ["The payment did not go through", "No amount has been charged. You can try again."],
  },
} as const;

async function Message({ lang, searchParams }: { lang: Locale; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const k = sp.statut === "paye" || sp.statut === "echec" ? sp.statut : "attente";
  const [titre, texte] = textes[k][lang];
  return (
    <>
      <PageHead eyebrow={lang === "fr" ? "Faire un don" : "Donate"} title={titre} />
      <div className="mx-auto max-w-4xl px-5 pb-20 pt-6">
        <p className="text-lg text-gris">{texte}</p>
        <Link href={`/${lang}${k === "echec" ? "/dons" : ""}`} className="mt-8 inline-block rounded-full bg-bordeaux px-6 py-2.5 text-sm font-semibold text-white">
          {k === "echec" ? (lang === "fr" ? "Réessayer" : "Try again") : lang === "fr" ? "Retour à l'accueil" : "Back to home"}
        </Link>
      </div>
    </>
  );
}

export default async function Page({ params, searchParams }: PageProps<"/[lang]/dons/merci">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <Suspense fallback={<div className="min-h-[50vh]" />}>
      <Message lang={lang} searchParams={searchParams} />
    </Suspense>
  );
}
