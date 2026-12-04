import Link from "next/link";
import { notFound } from "next/navigation";
import { entityColor, hasLocale } from "@/lib/i18n";
import { dict } from "@/lib/dict";
import { getSection } from "@/lib/content/store";
import { formatDate, isTodo, list, s, tr } from "@/lib/content/read";
import { champsInscription } from "@/lib/marathon-fields";
import PageHead, { Block, Fiche, Pending, Texte } from "@/components/PageHead";
import DemandeForm from "@/components/DemandeForm";

export async function generateMetadata({ params }: PageProps<"/[lang]/marathon">) {
  const { lang } = await params;
  return { title: lang === "en" ? "Salesian Marathon" : "Marathon salésien" };
}

const fcfa = (n: unknown, lang: string) => (typeof n === "number" ? `${n.toLocaleString(lang === "fr" ? "fr-FR" : "en-GB")} FCFA` : "");

export default async function Page({ params }: PageProps<"/[lang]/marathon">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const fr = lang === "fr";
  const c = dict[lang].common;
  const m = await getSection("marathon");
  const vert = entityColor.marathon;

  const chiffres = list(m, "chiffres");
  const courses = list(m, "courses");
  const regles = list(m, "regles");
  const editions = list(m, "editions");
  const sponsors = list(m, "sponsors");
  const prochaine = tr(m.prochaine_titre, lang);
  const date = s(m, "prochaine_date");

  const sommaire: [string, string][] = [
    ["courses", fr ? "Les courses" : "Races"],
    ["reglement", fr ? "Règlement" : "Rules"],
    ["inscription", fr ? "Inscription" : "Registration"],
    ["editions", fr ? "Éditions" : "Editions"],
    ["partenaires", fr ? "Partenaires" : "Partners"],
  ];

  return (
    <>
      <PageHead eyebrow={tr(m.lieu, lang) || "Parakou"} title={fr ? "Marathon salésien" : "Salesian Marathon"} color={vert} />
      <div className="mx-auto max-w-4xl px-4 pb-16">
        <Texte text={tr(m.presentation, lang)} className="text-lg" />

        {(prochaine || date) && (
          <div className="mt-10 rounded-md border border-trait p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-gris">{fr ? "Prochaine édition" : "Next edition"}</p>
            <p className={`mt-1 font-serif text-2xl ${isTodo(prochaine) ? "text-base italic text-gris" : ""}`}>{prochaine}</p>
            {date && (
              <p className="mt-1 text-lg" style={{ color: vert }}>
                {formatDate(date, lang)}
              </p>
            )}
            {m.inscriptions_ouvertes === true && (
              <a href="#inscription" className="mt-4 inline-block rounded-full px-6 py-2.5 text-sm font-semibold text-white" style={{ background: vert }}>
                {fr ? "S'inscrire" : "Register"}
              </a>
            )}
          </div>
        )}

        {chiffres.length > 0 && (
          <dl className="mt-10 grid grid-cols-3 gap-4 border-y border-trait py-6">
            {chiffres.map((x) => (
              <div key={x.id}>
                <dd className="font-serif text-3xl md:text-4xl" style={{ color: vert }}>
                  {s(x, "valeur")}
                </dd>
                <dt className="mt-1 text-xs uppercase tracking-wider text-gris">{tr(x.libelle, lang)}</dt>
              </div>
            ))}
          </dl>
        )}

        <nav className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label={fr ? "Sur cette page" : "On this page"}>
          {sommaire.map(([id, l]) => (
            <a key={id} href={`#${id}`} className="font-semibold underline underline-offset-4" style={{ color: vert }}>
              {l}
            </a>
          ))}
        </nav>

        <Block id="courses" title={fr ? "Les courses" : "The races"}>
          <ul className="divide-y divide-trait border-y border-trait">
            {courses.map((x) => (
              <li key={x.id} className="py-5">
                <h3 className="text-xl">
                  <span style={{ color: vert }}>{s(x, "distance")}</span> · {tr(x.nom, lang)}
                </h3>
                <div className="mt-3 text-sm">
                  <Fiche
                    items={[
                      [fr ? "Tarif Bénin" : "Benin fee", fcfa(x.prix_benin, lang)],
                      [fr ? "Tarif hors Bénin" : "Outside Benin", fcfa(x.prix_ext, lang)],
                      [fr ? "Départ" : "Start", s(x, "depart")],
                    ]}
                  />
                </div>
                <Texte text={tr(x.details, lang)} className="mt-3 text-sm text-gris" />
              </li>
            ))}
          </ul>
        </Block>

        {regles.length > 0 && (
          <Block id="reglement" title={fr ? "Règlement" : "Rules"}>
            <ol className="list-decimal space-y-2 pl-5">
              {regles.map((r) => (
                <li key={r.id} className={isTodo(tr(r.texte, lang)) ? "text-sm italic text-gris" : ""}>
                  {tr(r.texte, lang)}
                </li>
              ))}
            </ol>
          </Block>
        )}

        <Block id="inscription" title={fr ? "Inscription" : "Registration"}>
          {m.inscriptions_ouvertes === true ? (
            <>
              <Texte text={tr(m.inscriptions, lang)} />
              <div className="mt-6 rounded-md border border-trait p-5 md:p-8">
                <DemandeForm
                  type="marathon"
                  fields={champsInscription(
                    lang,
                    courses.map((x) => ({ value: x.id, label: `${s(x, "distance")} · ${tr(x.nom, lang)}` })),
                  )}
                  labels={{
                    send: fr ? "Envoyer mon inscription" : "Send my registration",
                    consent: c.consent,
                    thanks: fr ? "Inscription reçue. L'organisation vous contactera pour la confirmer." : "Registration received. The organisers will contact you to confirm it.",
                    error: fr ? "Envoi impossible, réessayez." : "Could not send, please retry.",
                  }}
                />
              </div>
            </>
          ) : (
            <Pending>{fr ? "Les inscriptions ne sont pas encore ouvertes." : "Registration is not open yet."}</Pending>
          )}
          {s(m, "contact") && (
            <p className="text-sm text-gris">
              {fr ? "Contact de l'organisation : " : "Organisers' contact: "}
              {s(m, "contact")}
            </p>
          )}
        </Block>

        {editions.length > 0 && (
          <Block id="editions" title={fr ? "Éditions passées" : "Past editions"}>
            <ol className="border-l-2 pl-6" style={{ borderColor: vert }}>
              {editions.map((e) => (
                <li key={e.id} className="pb-6">
                  <p className="text-sm font-semibold" style={{ color: vert }}>
                    {s(e, "date") ? formatDate(s(e, "date"), lang) : s(e, "annee")}
                  </p>
                  <p className="font-serif text-xl">{tr(e.titre, lang)}</p>
                  {tr(e.texte, lang) && <p className="text-gris">{tr(e.texte, lang)}</p>}
                  {s(e, "lien") && (
                    <a href={s(e, "lien")} target="_blank" rel="noopener noreferrer" className="text-sm underline underline-offset-4" style={{ color: vert }}>
                      {fr ? "Résultats" : "Results"}
                    </a>
                  )}
                </li>
              ))}
            </ol>
          </Block>
        )}

        <Block id="partenaires" title={fr ? "Sponsors et partenaires" : "Sponsors and partners"}>
          {sponsors.length > 0 && (
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {sponsors.map((p) => {
                const inner = (
                  <>
                    {s(p, "logo") ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={s(p, "logo")} alt={s(p, "nom")} className="h-12 w-auto object-contain" />
                    ) : (
                      <span className="font-semibold">{s(p, "nom")}</span>
                    )}
                    <span className="mt-1 text-xs text-gris">{tr(p.niveau, lang)}</span>
                  </>
                );
                const cls = "flex h-28 flex-col items-center justify-center rounded-md border border-trait px-3 text-center";
                return (
                  <li key={p.id}>
                    {s(p, "url") ? (
                      <a href={s(p, "url")} target="_blank" rel="noopener noreferrer" className={`${cls} hover:border-current`}>
                        {inner}
                      </a>
                    ) : (
                      <div className={cls}>{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
          <p className="text-sm text-gris">
            {fr ? "Votre entreprise souhaite soutenir le Marathon ? " : "Would your company like to support the Marathon? "}
            <Link href={`/${lang}/contact`} className="text-bordeaux underline underline-offset-4">
              {fr ? "Devenir partenaire" : "Become a partner"}
            </Link>
          </p>
        </Block>
      </div>
    </>
  );
}
