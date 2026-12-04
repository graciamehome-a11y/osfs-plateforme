import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { dict } from "@/lib/dict";
import { getSection } from "@/lib/content/store";
import { s, tr } from "@/lib/content/read";
import PageHead, { Block, Fiche } from "@/components/PageHead";
import DemandeForm, { type Field } from "@/components/DemandeForm";

export const metadata = { title: "Contact" };

export default async function Page({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const fr = lang === "fr";
  const c = dict[lang].common;
  const site = await getSection("site");
  const fields: Field[] = [
    { name: "nom", label: fr ? "Nom et prénom" : "Full name", required: true },
    { name: "email", label: fr ? "E-mail" : "Email", type: "email", required: true },
    { name: "message", label: "Message", type: "textarea", required: true },
  ];
  return (
    <>
      <PageHead eyebrow={fr ? "Nous joindre" : "Get in touch"} title="Contact" />
      <div className="mx-auto max-w-4xl px-5 pb-20 pt-6">
        <div className="mt-6">
          <Fiche
            items={[
              [fr ? "Adresse" : "Address", tr(site.adresse, lang)],
              ["E-mail", s(site, "email")],
              [fr ? "Téléphone" : "Phone", s(site, "telephone")],
            ]}
          />
        </div>
        <Block title={fr ? "Nous écrire" : "Write to us"}>
          <DemandeForm
            type="contact"
            fields={fields}
            labels={{
              send: c.send,
              consent: c.consent,
              thanks: fr ? "Message envoyé. Nous vous répondrons par e-mail." : "Message sent. We will reply by email.",
              error: fr ? "Envoi impossible, réessayez." : "Could not send, please retry.",
            }}
          />
        </Block>
      </div>
    </>
  );
}
