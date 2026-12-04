import Link from "next/link";
import { notFound } from "next/navigation";
import { entityColor, hasLocale } from "@/lib/i18n";
import { getSection } from "@/lib/content/store";
import { list, s, tr } from "@/lib/content/read";
import PageHead, { Fiche, Texte } from "@/components/PageHead";

export async function generateMetadata({ params }: PageProps<"/[lang]/formation">) {
  const { lang } = await params;
  return { title: hasLocale(lang) ? "Formation" : "" };
}

export default async function Page({ params }: PageProps<"/[lang]/formation">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const fr = lang === "fr";
  const f = await getSection("formation");
  const color = entityColor.formation;
  const etapes = list(f, "etapes");

  return (
    <>
      <PageHead eyebrow={fr ? "Devenir Oblat" : "Becoming an Oblate"} title="Formation" color={color} />
      <div className="mx-auto max-w-4xl px-4 pb-16">
        <Texte text={tr(f.intro, lang)} className="text-lg" />

        {etapes.length > 0 && (
          <nav aria-label={fr ? "Étapes" : "Stages"} className="mt-10">
            <ol className="flex flex-wrap gap-3">
              {etapes.map((e, i) => (
                <li key={e.id}>
                  <a href={`#${e.id}`} className="inline-flex items-center gap-2 rounded-full border border-trait px-4 py-2 text-sm hover:border-current" style={{ color }}>
                    <span className="font-semibold">{i + 1}</span>
                    <span className="text-encre">{tr(e.titre, lang)}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {etapes.map((e, i) => (
          <section key={e.id} id={e.id} className="mt-16 scroll-mt-24 border-t border-trait pt-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em]" style={{ color }}>
              {fr ? "Étape" : "Stage"} {i + 1}
            </p>
            <h2 className="mt-2 text-3xl md:text-4xl">{tr(e.titre, lang)}</h2>
            <Texte text={tr(e.quoi, lang)} className="mt-5 text-lg" />
            <h3 className="mt-8 text-xl">{fr ? "Le but" : "Purpose"}</h3>
            <Texte text={tr(e.but, lang)} className="mt-2" />
            <div className="mt-8">
              <Fiche
                items={[
                  [fr ? "Durée" : "Length", tr(e.duree, lang)],
                  [fr ? "Lieu" : "Place", tr(e.lieu, lang)],
                  [fr ? "Responsable" : "Formator", s(e, "maitre")],
                ]}
              />
            </div>
            <h3 className="mt-8 text-xl">{fr ? "Le quotidien" : "Daily life"}</h3>
            <Texte text={tr(e.quotidien, lang)} className="mt-2" />
          </section>
        ))}

        <section id="vocation" className="mt-20 scroll-mt-24 rounded-md border border-trait p-6 md:p-10">
          <h2 className="text-3xl" style={{ color }}>
            {fr ? "Maître de vocation" : "Vocation director"}
          </h2>
          <Texte text={tr(f.vocation_texte, lang)} className="mt-4" />
          <div className="mt-6">
            <Fiche
              items={[
                [fr ? "Nom" : "Name", s(f, "vocation_nom")],
                ["Contact", s(f, "vocation_contact")],
                [fr ? "Lieu" : "Place", tr(f.vocation_lieu, lang)],
                [fr ? "Jours" : "Days", tr(f.vocation_jours, lang)],
                [fr ? "Heures" : "Hours", tr(f.vocation_heures, lang)],
              ]}
            />
          </div>
          <Link href={`/${lang}/contact`} className="mt-8 inline-block rounded-full px-6 py-2.5 text-sm font-semibold text-white" style={{ background: color }}>
            {fr ? "Écrire au maître de vocation" : "Write to the vocation director"}
          </Link>
        </section>
      </div>
    </>
  );
}
