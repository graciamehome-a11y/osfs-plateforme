import { Suspense } from "react";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "@/lib/i18n";
import { dict } from "@/lib/dict";
import { getSection } from "@/lib/content/store";
import { isTodo, list, tr, TODO_EN, TODO_FR } from "@/lib/content/read";
import { calendrierCantine } from "@/lib/cantine";
import { Pending, Texte } from "@/components/PageHead";
import { Bouton, PageHero, Photo, Section, Titre } from "@/components/ui";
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

  const etapes = fr
    ? [
        ["Choisissez une date libre", "En vert dans le calendrier : week-ends, vacances scolaires, jours fériés."],
        ["Envoyez votre demande", "Formulaire en ligne, avec le type de réception et le nombre d'invités."],
        ["Versez l'acompte", "Après accord du responsable, l'acompte confirme la réservation. La date est alors bloquée pour vous."],
      ]
    : [
        ["Pick a free date", "Shown in green in the calendar: weekends, school holidays, public holidays."],
        ["Send your request", "Online form, with the type of reception and number of guests."],
        ["Pay the deposit", "Once the manager agrees, the deposit confirms the booking. The date is then held for you."],
      ];
  const todo = fr ? TODO_FR : TODO_EN;

  return (
    <>
      <PageHero lang={lang} titre="Grande Cantine" sousTitre={fr ? "Cantine Saint-Joseph · Réceptions et restauration" : "Saint Joseph Canteen · Receptions and catering"} teinte="or" />

      <Section>
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div data-reveal="gauche">
            <Titre couleur="text-or-fonce">{fr ? "Présentation" : "About"}</Titre>
            <Texte text={tr(cantine.presentation, lang)} className="mt-6 text-lg" />
            <dl className="mt-8 grid grid-cols-3 gap-6">
              {(fr
                ? [["Week-ends", "et vacances scolaires"], ["Acompte", "à la réservation"], ["Menus", "de la semaine"]]
                : [["Weekends", "and school holidays"], ["Deposit", "when booking"], ["Menus", "of the week"]]
              ).map(([v, l]) => (
                <div key={v}>
                  <dd className="font-serif text-2xl font-bold text-or-fonce">{v}</dd>
                  <dt className="text-sm text-gris">{l}</dt>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <Bouton href="#reservation" couleur="or">
                {fr ? "Demander une réservation" : "Request a booking"}
              </Bouton>
              <Bouton href="#disponibilites" couleur="or" variante="contour">
                {fr ? "Voir les disponibilités" : "See availability"}
              </Bouton>
            </div>
          </div>
          <div data-reveal="droite" className="carte-photo overflow-hidden rounded-xl">
            <Photo alt="" teinte="or" className="h-[420px]" label={fr ? "Photo de la salle [À COMPLÉTER]" : "Photo of the hall [TO BE COMPLETED]"} />
          </div>
        </div>
      </Section>

      <Section separateur>
        <Titre centre couleur="text-or-fonce">{fr ? "Comment réserver" : "How to book"}</Titre>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {etapes.map(([t, d], i) => (
            <li key={t} data-reveal style={{ "--d": `${i * 150}ms` } as React.CSSProperties} className="rounded-xl border border-trait p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-or-pale font-serif text-xl font-bold text-or-fonce">{i + 1}</span>
              <h3 className="mt-5 text-xl font-semibold">{t}</h3>
              <p className="mt-2 leading-relaxed text-gris">{d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="regles" separateur>
        <Titre couleur="text-or-fonce">{fr ? "Tarifs et conditions" : "Rates and conditions"}</Titre>
        <div data-reveal className="mt-8 max-w-3xl">
          <Texte text={tr(cantine.espaces, lang) || todo} />
        </div>
        {regles.length > 0 && (
          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {regles.map((r, i) => (
              <li key={r.id} data-reveal style={{ "--d": `${(i % 3) * 100}ms` } as React.CSSProperties} className="rounded-xl border border-trait p-6 leading-relaxed">
                <span className="mb-2 block font-serif text-2xl font-bold text-or">{String(i + 1).padStart(2, "0")}</span>
                <span className={isTodo(tr(r.texte, lang)) ? "text-sm text-gris-clair" : ""}>{tr(r.texte, lang)}</span>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section separateur>
        <Titre couleur="text-or-fonce">{fr ? "Menus de la semaine" : "Weekly menus"}</Titre>
        <div data-reveal className="mt-8 max-w-3xl">
          <Texte text={tr(cantine.menus, lang) || todo} />
        </div>
      </Section>

      <Section id="disponibilites" separateur>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <Titre couleur="text-or-fonce">{fr ? "Disponibilités" : "Availability"}</Titre>
            <div data-reveal className="mt-8">
              <Suspense fallback={<div className="h-96 max-w-md rounded-md border border-trait" />}>
                <Calendrier lang={lang} />
              </Suspense>
              {cantine.dates_validees !== true && (
                <div className="mt-4">
                  <Pending>{fr ? "Dates de l'année scolaire à confirmer par le responsable de la cantine." : "School year dates to be confirmed by the canteen manager."}</Pending>
                </div>
              )}
            </div>
          </div>
          <div id="reservation" data-reveal="droite" className="scroll-mt-28 rounded-2xl p-7 shadow-[0_30px_70px_-30px_rgba(18,51,94,0.45)] md:p-10">
            <h2 className="text-3xl font-bold text-encre">{fr ? "Demande de réservation" : "Booking request"}</h2>
            <p className="mt-3 text-gris">
              {fr
                ? "Votre demande est transmise au responsable de la cantine. La réservation n'est définitive qu'après son accord et le versement de l'acompte."
                : "Your request is sent to the canteen manager. The booking is final only after approval and payment of the deposit."}
            </p>
            <div className="mt-6">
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
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
