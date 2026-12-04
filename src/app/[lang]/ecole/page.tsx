import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { getSection } from "@/lib/content/store";
import { formatDate, isTodo, list, paragraphs, s, tr, TODO_EN, TODO_FR } from "@/lib/content/read";
import { photos } from "@/lib/photos";
import { Bouton, Info, PageHero, Photo, Section, Titre } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/ecole">) {
  const { lang } = await params;
  return { title: lang === "en" ? "School" : "École" };
}

const statutsProjet = {
  annonce: { fr: "Annoncé", en: "Announced", cls: "bg-or-pale text-or-fonce" },
  en_cours: { fr: "En cours", en: "In progress", cls: "bg-or-pale text-or-fonce" },
  realise: { fr: "Réalisé", en: "Completed", cls: "bg-vert-pale text-vert" },
} as const;

export default async function Page({ params }: PageProps<"/[lang]/ecole">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const fr = lang === "fr";
  const todo = fr ? TODO_FR : TODO_EN;
  const e = await getSection("ecole");
  const etabs = list(e, "etablissements");
  const cal = list(e, "calendrier");
  const projets = list(e, "projets");

  return (
    <>
      <PageHero lang={lang} titre={fr ? "École" : "School"} sousTitre={fr ? "Éduquer dans l'esprit salésien" : "Educating in the Salesian spirit"} photo={photos.ecoleBatiment} />

      {tr(e.intro, lang) && (
        <Section etroite className="!pb-0 text-center">
          {paragraphs(tr(e.intro, lang)).map((p) => (
            <p key={p} data-reveal className={isTodo(p) ? "text-gris-clair" : "text-lg leading-relaxed md:text-xl"}>
              {p}
            </p>
          ))}
        </Section>
      )}

      <Section id="etablissements">
        <Titre>{fr ? "Nos établissements" : "Our schools"}</Titre>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {etabs.map((x, i) => {
            const projet = s(x, "statut") === "projet";
            return (
              <article
                key={x.id}
                id={x.id}
                data-reveal
                style={{ "--d": `${i * 130}ms` } as React.CSSProperties}
                className="carte-photo group flex flex-col overflow-hidden rounded-xl border border-trait bg-white transition-shadow duration-500 hover:shadow-xl"
              >
                <div className="relative">
                  <Photo src={s(x, "photo")} alt="" className="h-56" teinte={projet ? "bleu" : "bleu"} label={projet ? (fr ? "Bientôt" : "Coming soon") : undefined} />
                  <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-bold tracking-wider ${projet ? "bg-white/90 text-or-fonce" : "bg-vert text-white"}`}>
                    {projet ? (fr ? "PROCHAINEMENT" : "COMING SOON") : fr ? "OUVERT" : "OPEN"}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-gris">{isTodo(tr(x.lieu, lang)) ? todo : tr(x.lieu, lang)}</p>
                  <h3 className="text-2xl font-semibold text-encre">{tr(x.nom, lang)}</h3>
                  <p className={isTodo(tr(x.presentation, lang)) ? "text-sm text-gris-clair" : "text-gris"}>{paragraphs(tr(x.presentation, lang))[0]}</p>
                  {!projet && (
                    <dl className="mt-2 space-y-4 border-t border-trait pt-4">
                      <Info k={fr ? "Filières et niveaux" : "Programmes"} v={paragraphs(tr(x.filieres, lang)).join(" · ")} todo={todo} />
                      <Info k={fr ? "Admission et frais" : "Admission and fees"} v={paragraphs(tr(x.admission, lang))[0]} todo={todo} />
                      <Info k="Contact" v={s(x, "contact")} todo={todo} />
                    </dl>
                  )}
                  {!projet && (
                    <Link href={`/${lang}/dons`} className="mt-auto pt-3 font-semibold text-or-fonce">
                      {fr ? "Faire un don à l'établissement" : "Donate to the school"} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <Section id="calendrier" separateur>
        <Titre>{fr ? "Calendrier scolaire" : "School calendar"}</Titre>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cal.map((c, i) => {
            const d = [s(c, "debut"), s(c, "fin")].filter(Boolean).map((x) => formatDate(x, lang)).join(" – ");
            const lib = tr(c.libelle, lang);
            return (
              <li key={c.id} data-reveal style={{ "--d": `${i * 90}ms` } as React.CSSProperties} className="rounded-xl border border-trait p-5">
                <p className={isTodo(lib) ? "text-sm text-gris-clair" : "font-semibold"}>{lib}</p>
                <p className="mt-1 text-sm text-gris">{d || (isTodo(lib) ? "" : todo)}</p>
              </li>
            );
          })}
        </ul>
        <p data-reveal className="mt-6 text-sm text-gris-clair">
          {fr ? "Ce calendrier sert aussi à calculer les disponibilités de la cantine." : "This calendar is also used to compute the canteen's availability."}
        </p>
      </Section>

      <Section id="projets" separateur>
        <Titre>{fr ? "Projets éducatifs" : "Education projects"}</Titre>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projets.map((p, i) => {
            const st = statutsProjet[s(p, "statut") as keyof typeof statutsProjet] ?? statutsProjet.annonce;
            return (
              <article key={p.id} data-reveal style={{ "--d": `${(i % 2) * 130}ms` } as React.CSSProperties} className="carte-photo group grid overflow-hidden rounded-xl border border-trait sm:grid-cols-[220px_1fr]">
                <Photo src={s(p, "photo")} alt="" className="h-52 sm:h-full" label={fr ? "Photo [À COMPLÉTER]" : "Photo [TO BE COMPLETED]"} />
                <div className="flex flex-col gap-3 p-6">
                  <span className={`self-start rounded-full px-3 py-1 text-[11px] font-bold tracking-wider ${st.cls}`}>{st[lang].toUpperCase()}</span>
                  <h3 className="text-xl font-semibold text-encre">{tr(p.titre, lang)}</h3>
                  <p className="text-sm leading-relaxed text-gris">{tr(p.texte, lang)}</p>
                  <Link href={`/${lang}/dons`} className="mt-auto text-sm font-semibold text-or-fonce">
                    {fr ? "Soutenir ce projet" : "Support this project"} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
        <div data-reveal className="mt-14 text-center">
          <Bouton href={`/${lang}/dons`} couleur="or">
            {fr ? "Soutenir l'école" : "Support the school"}
          </Bouton>
        </div>
      </Section>
    </>
  );
}
