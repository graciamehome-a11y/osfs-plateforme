import Link from "next/link";
import { notFound } from "next/navigation";
import { entityColor, hasLocale } from "@/lib/i18n";
import { getSection } from "@/lib/content/store";
import { formatDate, isTodo, list, paragraphs, s, tr } from "@/lib/content/read";
import PageHead, { Block, Fiche, Texte } from "@/components/PageHead";

export async function generateMetadata({ params }: PageProps<"/[lang]/ecole">) {
  const { lang } = await params;
  return { title: lang === "en" ? "School" : "École" };
}

const statutsProjet = {
  annonce: { fr: "Annoncé", en: "Announced" },
  en_cours: { fr: "En cours", en: "In progress" },
  realise: { fr: "Réalisé", en: "Completed" },
} as const;

export default async function Page({ params }: PageProps<"/[lang]/ecole">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const fr = lang === "fr";
  const e = await getSection("ecole");
  const color = entityColor.ecole;
  const etabs = list(e, "etablissements");
  const cal = list(e, "calendrier");
  const projets = list(e, "projets");

  return (
    <>
      <PageHead eyebrow={fr ? "Enseignement" : "Education"} title={fr ? "Nos établissements" : "Our schools"} color={color} />
      <div className="mx-auto max-w-4xl px-4 pb-16">
        <Texte text={tr(e.intro, lang)} className="text-lg" />

        {etabs.map((x) => {
          const filieres = paragraphs(tr(x.filieres, lang));
          return (
            <section key={x.id} id={x.id} className="mt-16 scroll-mt-24 border-t border-trait pt-10">
              <p className="text-xs uppercase tracking-wider text-gris">
                {s(x, "statut") === "projet" ? (fr ? "En projet" : "Planned") : fr ? "Ouvert" : "Open"}
                {tr(x.lieu, lang) && !isTodo(tr(x.lieu, lang)) && ` · ${tr(x.lieu, lang)}`}
              </p>
              <h2 className="mt-1 text-3xl" style={{ color }}>
                {tr(x.nom, lang)}
              </h2>
              <Texte text={tr(x.presentation, lang)} className="mt-4" />
              {filieres.length > 0 && (
                <>
                  <h3 className="mt-8 text-xl">{fr ? "Filières et formations" : "Programmes"}</h3>
                  {filieres.length === 1 || filieres.some(isTodo) ? (
                    <Texte text={tr(x.filieres, lang)} className="mt-2" />
                  ) : (
                    <ul className="mt-2 list-disc space-y-1 pl-5">
                      {filieres.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  )}
                </>
              )}
              {tr(x.admission, lang) && (
                <>
                  <h3 className="mt-8 text-xl">{fr ? "Admission et frais" : "Admission and fees"}</h3>
                  <Texte text={tr(x.admission, lang)} className="mt-2" />
                </>
              )}
              {s(x, "contact") && (
                <div className="mt-6">
                  <Fiche items={[["Contact", s(x, "contact")]]} />
                </div>
              )}
            </section>
          );
        })}

        {cal.length > 0 && (
          <Block id="calendrier" title={fr ? "Calendrier scolaire" : "School calendar"}>
            <ul className="divide-y divide-trait border-y border-trait">
              {cal.map((c) => {
                const d = [s(c, "debut"), s(c, "fin")].filter(Boolean).map((x) => formatDate(x, lang)).join(" – ");
                return (
                  <li key={c.id} className="grid gap-1 py-3 sm:grid-cols-[14rem_1fr]">
                    <span className="text-sm text-gris">{d}</span>
                    <span className={isTodo(tr(c.libelle, lang)) ? "text-sm italic text-gris" : ""}>{tr(c.libelle, lang)}</span>
                  </li>
                );
              })}
            </ul>
          </Block>
        )}

        {projets.length > 0 && (
          <Block id="projets" title={fr ? "Projets" : "Projects"}>
            <ul className="space-y-6">
              {projets.map((p) => (
                <li key={p.id}>
                  <p className="text-xs uppercase tracking-wider" style={{ color }}>
                    {statutsProjet[s(p, "statut") as keyof typeof statutsProjet]?.[lang]}
                  </p>
                  <h3 className="mt-1 text-xl">{tr(p.titre, lang)}</h3>
                  <Texte text={tr(p.texte, lang)} className="mt-1 text-gris" />
                </li>
              ))}
            </ul>
          </Block>
        )}

        <p className="mt-16">
          <Link href={`/${lang}/dons`} className="font-semibold text-bordeaux underline underline-offset-4">
            {fr ? "Soutenir l'école" : "Support the school"}
          </Link>
        </p>
      </div>
    </>
  );
}
