import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { isAdmin } from "@/lib/auth";
import { STATUTS, TYPES, listSubmissions, type SubType } from "@/lib/submissions";
import AdminShell, { Loading } from "@/components/admin/AdminShell";
import { updateSubmissionAction } from "../actions";

export const metadata = { title: "Demandes", robots: { index: false } };

const libelles: Record<SubType, string> = {
  cantine: "Réservations cantine",
  marathon: "Inscriptions Marathon",
  don: "Dons",
  contact: "Messages",
};

const champs: Record<string, string> = {
  nom: "Nom",
  prenom: "Prénom",
  email: "E-mail",
  tel: "Téléphone",
  date: "Date souhaitée",
  type_evt: "Type de réception",
  invites: "Invités",
  message: "Message",
  regles: "Règles acceptées",
  naissance: "Date de naissance",
  pays: "Pays",
  urgence: "Contact d'urgence",
  distance: "Course",
  tshirt: "T-shirt",
  destination: "Destination du don",
  montant: "Montant (FCFA)",
  moyen: "Moyen de paiement",
};

async function Liste({ lang, searchParams }: { lang: string; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const type = (TYPES as readonly string[]).includes(String(sp.type)) ? (sp.type as SubType) : "cantine";
  const subs = (await isAdmin()) ? (await listSubmissions()).filter((x) => x.type === type) : [];

  return (
    <AdminShell lang={lang} title="Demandes reçues">
      <nav className="flex flex-wrap gap-2" aria-label="Type de demande">
        {TYPES.map((t) => (
          <Link
            key={t}
            href={`/${lang}/admin/demandes?type=${t}`}
            aria-current={t === type ? "page" : undefined}
            className={`rounded-full border px-4 py-1.5 text-sm ${t === type ? "border-bordeaux bg-bordeaux text-white" : "border-trait"}`}
          >
            {libelles[t]}
          </Link>
        ))}
      </nav>

      {subs.length === 0 ? (
        <p className="mt-8 text-gris">Aucune demande pour le moment.</p>
      ) : (
        <ul className="mt-8 space-y-3">
          {subs.map((s) => (
            <li key={s.id}>
              <details className="rounded-md border border-trait">
                <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-2 px-4 py-3">
                  <span className="font-semibold">
                    {s.data.nom || s.data.prenom || "Sans nom"}
                    {s.data.date && <span className="font-normal text-gris"> · {s.data.date}</span>}
                    {s.data.montant && <span className="font-normal text-gris"> · {s.data.montant} FCFA</span>}
                  </span>
                  <span className="text-xs text-gris">
                    {STATUTS[s.statut]} · reçue le {new Date(s.createdAt).toLocaleDateString("fr-FR")}
                  </span>
                </summary>
                <div className="space-y-4 border-t border-trait px-4 py-4 text-sm">
                  <dl className="grid gap-x-6 gap-y-1 sm:grid-cols-[10rem_1fr]">
                    {Object.entries(s.data).map(([k, v]) => (
                      <div key={k} className="contents">
                        <dt className="text-gris">{champs[k] ?? k}</dt>
                        <dd className="break-words">{v === "on" ? "Oui" : v}</dd>
                      </div>
                    ))}
                    {s.paiement && (
                      <div className="contents">
                        <dt className="text-gris">paiement</dt>
                        <dd>
                          {s.paiement.fournisseur} n° {s.paiement.transactionId} : {s.paiement.statut}
                        </dd>
                      </div>
                    )}
                  </dl>
                  <form key={`${s.statut}-${s.note}`} action={updateSubmissionAction} className="grid gap-3 sm:grid-cols-[14rem_1fr_auto] sm:items-end">
                    <input type="hidden" name="id" value={s.id} />
                    <label className="block space-y-1">
                      Statut
                      <select name="statut" defaultValue={s.statut} className="champ">
                        {Object.entries(STATUTS).map(([k, v]) => (
                          <option key={k} value={k}>
                            {v}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="block space-y-1">
                      Note interne
                      <input name="note" defaultValue={s.note} className="champ" />
                    </label>
                    <button className="rounded-md bg-bordeaux px-4 py-2.5 font-semibold text-white">Mettre à jour</button>
                  </form>
                  {s.type === "cantine" && (
                    <p className="text-xs text-gris">Une réservation « Acceptée » bloque sa date dans le calendrier public de la cantine.</p>
                  )}
                </div>
              </details>
            </li>
          ))}
        </ul>
      )}
    </AdminShell>
  );
}

export default async function Page({ params, searchParams }: PageProps<"/[lang]/admin/demandes">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <Suspense fallback={<Loading />}>
      <Liste lang={lang} searchParams={searchParams} />
    </Suspense>
  );
}
