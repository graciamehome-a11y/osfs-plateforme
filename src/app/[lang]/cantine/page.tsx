import { Suspense } from "react";
import { notFound } from "next/navigation";
import { entityColor, hasLocale, type Locale } from "@/lib/i18n";
import { dict } from "@/lib/dict";
import { getSection } from "@/lib/content/store";
import { list, tr } from "@/lib/content/read";
import { calendrierCantine } from "@/lib/cantine";
import PageHead, { Block, Pending, Texte } from "@/components/PageHead";
import CalendrierCantine from "@/components/CalendrierCantine";
import DemandeForm, { type Field } from "@/components/DemandeForm";

export async function generateMetadata({ params }: PageProps<"/[lang]/cantine">) {
  const { lang } = await params;
  return { title: hasLocale(lang) ? "Grande Cantine" : "" };
}

const libCal = {
  fr: {
    months: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"],
    days: ["L", "M", "M", "J", "V", "S", "D"],
    free: "Disponible",
    school: "Jour de cours",
    booked: "Réservé",
    prev: "Mois précédent",
    next: "Mois suivant",
  },
  en: {
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    days: ["M", "T", "W", "T", "F", "S", "S"],
    free: "Available",
    school: "School day",
    booked: "Booked",
    prev: "Previous month",
    next: "Next month",
  },
};

// Le calendrier dépend des réservations acceptées : il est rendu à part.
async function Calendrier({ lang }: { lang: Locale }) {
  return <CalendrierCantine l={libCal[lang]} cfg={await calendrierCantine()} />;
}

export default async function Page({ params }: PageProps<"/[lang]/cantine">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const fr = lang === "fr";
  const c = dict[lang].common;
  const cantine = await getSection("cantine");
  const color = entityColor.cantine;
  const regles = list(cantine, "regles");

  const fields: Field[] = [
    { name: "nom", label: fr ? "Nom et prénom" : "Full name", required: true },
    { name: "email", label: fr ? "E-mail" : "Email", type: "email", required: true },
    { name: "tel", label: fr ? "Téléphone" : "Phone", type: "tel", required: true },
    { name: "date", label: fr ? "Date souhaitée" : "Desired date", type: "date", required: true },
    {
      name: "type_evt",
      label: fr ? "Type de réception" : "Type of reception",
      type: "select",
      required: true,
      options: [
        { value: "mariage", label: fr ? "Mariage" : "Wedding" },
        { value: "fete", label: fr ? "Fête" : "Party" },
        { value: "conference", label: fr ? "Conférence" : "Conference" },
        { value: "autre", label: fr ? "Autre" : "Other" },
      ],
    },
    { name: "invites", label: fr ? "Nombre d'invités" : "Number of guests", type: "number" },
    { name: "message", label: fr ? "Précisions" : "Details", type: "textarea" },
    { name: "regles", label: fr ? "J'ai lu les règles d'usage et je m'engage à les respecter." : "I have read the rules of use and agree to follow them.", type: "checkbox", required: true },
  ];

  return (
    <>
      <PageHead eyebrow={fr ? "Réceptions et restauration" : "Receptions and catering"} title="Grande Cantine" color={color} />
      <div className="mx-auto max-w-4xl px-4 pb-16">
        <Texte text={tr(cantine.presentation, lang)} className="text-lg" />

        <nav className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label={fr ? "Sur cette page" : "On this page"}>
          {[
            ["regles", fr ? "Règles d'usage" : "Rules of use"],
            ["disponibilites", fr ? "Disponibilités" : "Availability"],
            ["reservation", fr ? "Demande de réservation" : "Booking request"],
          ].map(([id, l]) => (
            <a key={id} href={`#${id}`} className="font-semibold underline underline-offset-4" style={{ color }}>
              {l}
            </a>
          ))}
        </nav>

        {tr(cantine.espaces, lang) && (
          <Block title={fr ? "Espaces et tarifs" : "Spaces and rates"}>
            <Texte text={tr(cantine.espaces, lang)} />
          </Block>
        )}

        {regles.length > 0 && (
          <Block id="regles" title={fr ? "Règles d'usage" : "Rules of use"}>
            <ol className="list-decimal space-y-2 pl-5">
              {regles.map((r) => (
                <li key={r.id}>{tr(r.texte, lang)}</li>
              ))}
            </ol>
          </Block>
        )}

        <Block id="disponibilites" title={fr ? "Disponibilités" : "Availability"}>
          <Suspense fallback={<div className="h-96 max-w-md rounded-md border border-trait" />}>
            <Calendrier lang={lang} />
          </Suspense>
          {cantine.dates_validees !== true && (
            <Pending>{fr ? "Dates de l'année scolaire à confirmer par le responsable de la cantine." : "School year dates to be confirmed by the canteen manager."}</Pending>
          )}
        </Block>

        <Block id="reservation" title={fr ? "Demande de réservation" : "Booking request"}>
          <p className="text-gris">
            {fr
              ? "Votre demande est transmise au responsable de la cantine, qui vous répond pour confirmer la date et les conditions. La réservation n'est définitive qu'après sa confirmation."
              : "Your request is sent to the canteen manager, who will reply to confirm the date and conditions. The booking is final only once confirmed."}
          </p>
          <DemandeForm
            type="cantine"
            fields={fields}
            labels={{
              send: fr ? "Envoyer la demande" : "Send request",
              consent: c.consent,
              thanks: fr ? "Demande envoyée. Le responsable de la cantine vous répondra pour confirmer." : "Request sent. The canteen manager will reply to confirm.",
              error: fr ? "Envoi impossible, réessayez." : "Could not send, please retry.",
            }}
          />
        </Block>

        {tr(cantine.menus, lang) && (
          <Block title={fr ? "Menus de la semaine" : "Weekly menus"}>
            <Texte text={tr(cantine.menus, lang)} />
          </Block>
        )}
      </div>
    </>
  );
}
