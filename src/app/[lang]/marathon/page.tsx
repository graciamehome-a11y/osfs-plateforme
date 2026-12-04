/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { dict } from "@/lib/dict";
import { getSection } from "@/lib/content/store";
import { formatDate, isTodo, list, paragraphs, s, tr, TODO_EN, TODO_FR } from "@/lib/content/read";
import { champsInscription } from "@/lib/marathon-fields";
import { photos } from "@/lib/photos";
import { Pending } from "@/components/PageHead";
import { Bouton, Mots, Photo, Section, Titre } from "@/components/ui";
import { Compteur, Rebours } from "@/components/anim";
import DemandeForm from "@/components/DemandeForm";

export async function generateMetadata({ params }: PageProps<"/[lang]/marathon">) {
  const { lang } = await params;
  return { title: lang === "en" ? "Salesian Marathon" : "Marathon salésien" };
}

const fcfa = (n: unknown, lang: string) => (typeof n === "number" ? `${n.toLocaleString(lang === "fr" ? "fr-FR" : "en-GB")} FCFA` : "");
const photosEditions = [photos.marathonArrivee, photos.marathon1, photos.marathon2, photos.marathon3];

export default async function Page({ params }: PageProps<"/[lang]/marathon">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const fr = lang === "fr";
  const todo = fr ? TODO_FR : TODO_EN;
  const c = dict[lang].common;
  const m = await getSection("marathon");

  const chiffres = list(m, "chiffres");
  const courses = list(m, "courses");
  const regles = list(m, "regles");
  const editions = list(m, "editions");
  const sponsors = list(m, "sponsors");
  const prochaine = tr(m.prochaine_titre, lang);
  const date = s(m, "prochaine_date");
  const ouvert = m.inscriptions_ouvertes === true;

  return (
    <>
      {/* Héros */}
      <section className="relative isolate flex min-h-[92svh] items-center overflow-hidden bg-vert-fonce">
        <img referrerPolicy="no-referrer" src={photos.marathonFoule} alt="" className="kenburns absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0d3318]/90 via-[#0d3318]/55 to-[#0d3318]/15" />
        <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-32">
          <p className="fondu text-sm font-bold uppercase tracking-[0.3em] text-or" style={{ "--d": "50ms" } as React.CSSProperties}>
            {tr(m.lieu, lang) || "Parakou"} · {fr ? "depuis 2007" : "since 2007"}
          </p>
          <h1 className="mt-5 text-5xl font-bold text-white md:text-8xl">
            <Mots text={fr ? "Marathon salésien" : "Salesian Marathon"} />
          </h1>
          <p className="fondu mt-5 font-serif text-2xl italic text-[#e3f1e6] md:text-3xl" style={{ "--d": "700ms" } as React.CSSProperties}>
            {fr ? "Courir, prier et réfléchir ensemble." : "Running, praying and reflecting together."}
          </p>
          <div className="fondu mt-8 space-y-3" style={{ "--d": "1000ms" } as React.CSSProperties}>
            {date ? (
              <Rebours date={date} l={fr ? { j: "jours", h: "heures", m: "minutes", s: "secondes" } : { j: "days", h: "hours", m: "minutes", s: "seconds" }} />
            ) : null}
            {!isTodo(prochaine) && (
              <p className="inline-flex items-center gap-3 rounded-full border border-or/60 bg-black/25 px-5 py-2 backdrop-blur">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-or">{fr ? "Prochaine édition" : "Next edition"}</span>
                <span className="font-serif text-xl text-white">{prochaine}</span>
              </p>
            )}
            <p className="text-white/85">
              {date
                ? `${fr ? "Le " : "On "}${formatDate(date, lang)}`
                : isTodo(prochaine)
                  ? fr
                    ? "Prochaine édition : chaque année en février, date [À COMPLÉTER]"
                    : "Next edition: every February, date [TO BE COMPLETED]"
                  : fr
                    ? "Date exacte : [À COMPLÉTER]"
                    : "Exact date: [TO BE COMPLETED]"}
            </p>
          </div>
          <div className="fondu mt-8 flex flex-wrap gap-4" style={{ "--d": "1250ms" } as React.CSSProperties}>
            <Bouton href="#inscription" couleur="or">
              {fr ? "S'inscrire" : "Register"}
            </Bouton>
            <Bouton href="#courses" variante="clair">
              {fr ? "Voir les courses" : "See the races"}
            </Bouton>
          </div>
        </div>
      </section>

      {/* Chiffres */}
      {chiffres.length > 0 && (
        <section className="border-b border-trait">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 py-14 md:grid-cols-4">
            {chiffres.slice(0, 4).map((x, i) => (
              <div key={x.id} data-reveal style={{ "--d": `${i * 120}ms` } as React.CSSProperties} className="text-center">
                <dd className="font-serif text-5xl font-bold text-vert">
                  <Compteur valeur={s(x, "valeur")} />
                </dd>
                <dt className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-gris">{tr(x.libelle, lang)}</dt>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* Présentation */}
      <Section>
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div data-reveal="gauche">
            <Titre couleur="text-vert-fonce">{fr ? "L'esprit du Marathon" : "The spirit of the Marathon"}</Titre>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-gris">
              {paragraphs(tr(m.presentation, lang)).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div data-reveal="droite" className="grid grid-cols-2 gap-4">
            <Photo src={photos.marathonDepart} alt="" className="carte-photo h-64 rounded-xl" />
            <Photo src={photos.marathonBanderole} alt="" className="carte-photo mt-10 h-64 rounded-xl" />
          </div>
        </div>
      </Section>

      {/* Courses */}
      <Section id="courses" separateur>
        <Titre couleur="text-vert-fonce">{fr ? "Les courses" : "The races"}</Titre>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {courses.map((x, i) => {
            const [km, ...unite] = s(x, "distance").split(" ");
            return (
              <article key={x.id} data-reveal style={{ "--d": `${i * 100}ms` } as React.CSSProperties} className="group flex flex-col rounded-xl border border-trait p-6 transition-all duration-500 hover:-translate-y-2 hover:border-vert/40 hover:shadow-xl">
                <p className="font-serif text-4xl font-bold text-vert transition-transform duration-500 group-hover:scale-105">
                  {km} <span className="font-sans text-base font-semibold">{unite.join(" ") || "km"}</span>
                </p>
                <h3 className="mt-2 text-lg font-semibold">{tr(x.nom, lang)}</h3>
                <dl className="mt-4 space-y-2 border-t border-trait pt-4 text-sm">
                  <div className="flex justify-between gap-2">
                    <dt className="text-gris">{fr ? "Bénin" : "Benin"}</dt>
                    <dd className="font-semibold">{fcfa(x.prix_benin, lang) || todo}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-gris">{fr ? "Hors Bénin" : "Abroad"}</dt>
                    <dd className="font-semibold">{fcfa(x.prix_ext, lang) || todo}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-gris">{fr ? "Départ" : "Start"}</dt>
                    <dd className={s(x, "depart") && !isTodo(s(x, "depart")) ? "font-semibold" : "text-gris-clair"}>{s(x, "depart") || todo}</dd>
                  </div>
                </dl>
              </article>
            );
          })}
        </div>
      </Section>

      {/* Règlement + inscription */}
      <Section id="inscription" separateur>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <Titre couleur="text-vert-fonce">{fr ? "Règles à respecter" : "Rules"}</Titre>
            <div className="mt-8 space-y-3">
              {regles.map((r, i) => (
                <div key={r.id} data-reveal style={{ "--d": `${i * 70}ms` } as React.CSSProperties} className="flex gap-4 rounded-lg border border-trait px-5 py-4 transition-all duration-300 hover:border-vert/40 hover:shadow-sm">
                  <span className="font-serif text-xl font-bold text-vert">{String(i + 1).padStart(2, "0")}</span>
                  <p className={`leading-relaxed ${isTodo(tr(r.texte, lang)) ? "text-sm text-gris-clair" : ""}`}>{tr(r.texte, lang)}</p>
                </div>
              ))}
            </div>
            {s(m, "contact") && (
              <p data-reveal className="mt-6 text-sm text-gris">
                {fr ? "Contact de l'organisation : " : "Organisers' contact: "}
                {s(m, "contact")}
              </p>
            )}
          </div>
          <div data-reveal="droite" className="self-start rounded-2xl p-7 shadow-[0_30px_70px_-30px_rgba(13,51,24,0.5)] md:p-10">
            <h2 className="text-3xl font-bold text-vert-fonce">{fr ? "Inscription" : "Registration"}</h2>
            <ol className="mt-6 space-y-3">
              {(fr
                ? ["Choisissez votre course", "Remplissez le formulaire", "Réglez les frais (Mobile Money, carte)", "Recevez votre reçu par e-mail"]
                : ["Choose your race", "Fill in the form", "Pay the fee (Mobile Money, card)", "Receive your receipt by email"]
              ).map((t, i) => (
                <li key={t} className="flex items-center gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-vert-pale text-sm font-bold text-vert">{i + 1}</span>
                  {t}
                </li>
              ))}
            </ol>
            <div className="mt-8">
              {ouvert ? (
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
              ) : (
                <Pending>{fr ? "Les inscriptions ne sont pas encore ouvertes." : "Registration is not open yet."}</Pending>
              )}
            </div>
          </div>
        </div>
      </Section>

      {/* Historique */}
      {editions.length > 0 && (
        <Section id="editions" separateur>
          <Titre couleur="text-vert-fonce">{fr ? "Historique des éditions" : "History of the editions"}</Titre>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {editions.map((e, i) => (
              <article key={e.id} data-reveal style={{ "--d": `${(i % 4) * 110}ms` } as React.CSSProperties} className="carte-photo group">
                <Photo src={photosEditions[i]} alt="" teinte="vert" className="h-44 rounded-xl" label={fr ? "Photo [À COMPLÉTER]" : "Photo [TO BE COMPLETED]"} />
                <p className="mt-4 font-serif text-3xl font-bold text-vert">{s(e, "date") ? s(e, "date").slice(0, 4) : s(e, "annee")}</p>
                <p className="font-semibold">{tr(e.titre, lang)}</p>
                {tr(e.texte, lang) && <p className={`mt-1 text-sm ${isTodo(tr(e.texte, lang)) ? "text-gris-clair" : "text-gris"}`}>{tr(e.texte, lang)}</p>}
                {s(e, "lien") && (
                  <a href={s(e, "lien")} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-vert">
                    {fr ? "Résultats" : "Results"} →
                  </a>
                )}
              </article>
            ))}
          </div>
        </Section>
      )}

      {/* Partenaires */}
      <Section id="partenaires" separateur className="text-center">
        <Titre centre couleur="text-vert-fonce">{fr ? "Sponsors et partenaires" : "Sponsors and partners"}</Titre>
        {sponsors.length > 0 && (
          <div data-reveal className="relative mt-12 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
            <ul className="defile flex w-max gap-4">
              {[...sponsors, ...sponsors, ...sponsors, ...sponsors].map((p, k) => (
                <li key={`${p.id}-${k}`} className="flex h-28 w-52 shrink-0 flex-col items-center justify-center rounded-xl border border-trait px-4">
                  {s(p, "logo") ? <img referrerPolicy="no-referrer" src={s(p, "logo")} alt={s(p, "nom")} className="h-12 w-auto object-contain" /> : <span className="font-semibold">{s(p, "nom")}</span>}
                  <span className="mt-1 text-xs text-gris">{tr(p.niveau, lang)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <p data-reveal className="mt-10">
          <Link href={`/${lang}/contact`} className="inline-flex rounded-full border-2 border-vert px-6 py-3 text-sm font-semibold text-vert transition-all hover:bg-vert hover:text-white">
            {fr ? "Devenir partenaire" : "Become a partner"}
          </Link>
        </p>
      </Section>
    </>
  );
}
