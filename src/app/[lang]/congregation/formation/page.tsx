import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { getSection } from "@/lib/content/store";
import { isTodo, list, paragraphs, s, tr, TODO_EN, TODO_FR } from "@/lib/content/read";
import { Bouton, Info, PageHero, Photo, Section } from "@/components/ui";
import { photos } from "@/lib/photos";

export async function generateMetadata({ params }: PageProps<"/[lang]/congregation/formation">) {
  const { lang } = await params;
  return { title: hasLocale(lang) ? "Formation" : "" };
}

const verbes = { fr: ["Discerner", "S'engager", "Se former"], en: ["Discern", "Commit", "Study"] };

export default async function Page({ params }: PageProps<"/[lang]/congregation/formation">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const fr = lang === "fr";
  const todo = fr ? TODO_FR : TODO_EN;
  const f = await getSection("formation");
  const etapes = list(f, "etapes");

  return (
    <>
      <PageHero lang={lang} parent={{ href: `/${lang}/congregation`, label: fr ? "Congrégation" : "Congregation" }} titre="Formation" sousTitre={fr ? "Devenir Oblat de Saint François de Sales" : "Becoming an Oblate of St Francis de Sales"} photo={photos.fideles2} />

      <Section etroite className="text-center">
        {paragraphs(tr(f.intro, lang)).map((p, k) => (
          <p key={p} data-reveal className={`text-left text-lg leading-relaxed md:text-xl ${k === 0 ? "lettrine" : ""}`}>
            {p}
          </p>
        ))}
        {/* Frise des étapes */}
        <ol className="mt-14 flex flex-wrap items-start justify-center gap-6 md:gap-0">
          {etapes.map((e, i) => (
            <li key={e.id} className="flex items-start">
              <a href={`#${e.id}`} data-reveal style={{ "--d": `${i * 180}ms` } as React.CSSProperties} className="group flex w-44 flex-col items-center gap-3">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-or font-serif text-2xl font-bold text-or-fonce transition-all duration-500 group-hover:scale-110 group-hover:bg-encre group-hover:text-white">
                  {i + 1}
                </span>
                <span className="font-serif text-xl font-semibold text-encre">{tr(e.titre, lang)}</span>
                <span className="text-sm text-gris">{verbes[lang][i] ?? ""}</span>
              </a>
              {i < etapes.length - 1 && <span aria-hidden className="mt-7 hidden text-2xl text-gris-clair md:block">→</span>}
            </li>
          ))}
        </ol>
      </Section>

      {etapes.map((e, i) => {
        const pair = i % 2 === 0;
        return (
          <section key={e.id} id={e.id} className="scroll-mt-24 border-t border-trait">
            <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:gap-16">
              <div data-reveal={pair ? "gauche" : "droite"} className={`carte-photo overflow-hidden rounded-xl ${pair ? "" : "md:order-2"}`}>
                <Photo alt="" className="h-[380px]" label={`${fr ? "Photo" : "Photo"} : ${tr(e.titre, lang)} ${todo}`} />
              </div>
              <div data-reveal={pair ? "droite" : "gauche"}>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-or-fonce">
                  {fr ? "Étape" : "Stage"} {i + 1}
                </p>
                <h2 className="mt-2 text-4xl font-bold text-encre md:text-5xl">{tr(e.titre, lang)}</h2>
                <p className="manuscrit mt-1 text-3xl text-or">{verbes[lang][i]}</p>
                <h3 className="mt-8 text-xs font-bold uppercase tracking-[0.14em] text-or-fonce">{fr ? "Ce que c'est" : "What it is"}</h3>
                <p className="mt-2 text-lg leading-relaxed">{tr(e.quoi, lang)}</p>
                <h3 className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-or-fonce">{fr ? "Le but" : "Purpose"}</h3>
                <p className="mt-2 text-lg leading-relaxed">{tr(e.but, lang)}</p>
                <dl className="mt-8 grid gap-5 rounded-xl border border-trait p-5 sm:grid-cols-3">
                  <Info k={fr ? "Durée" : "Length"} v={tr(e.duree, lang)} todo={todo} />
                  <Info k={fr ? "Lieu" : "Place"} v={tr(e.lieu, lang)} todo={todo} />
                  <Info k={fr ? "Maître responsable" : "Formator"} v={s(e, "maitre")} todo={todo} />
                </dl>
                {tr(e.quotidien, lang) && !isTodo(tr(e.quotidien, lang)) && <p className="mt-6 text-gris">{tr(e.quotidien, lang)}</p>}
              </div>
            </div>
          </section>
        );
      })}

      {/* Maître de vocation */}
      <Section id="vocation" separateur>
        <div data-reveal="zoom" className="grid items-center gap-10 rounded-2xl p-8 shadow-[0_30px_70px_-30px_rgba(18,51,94,0.5)] md:grid-cols-[220px_1fr] md:p-14">
          <Photo alt="" className="mx-auto h-52 w-52 rounded-full" label={`${fr ? "Portrait" : "Portrait"} ${todo}`} />
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-or-fonce">{fr ? "Tu te poses la question ?" : "Are you wondering?"}</p>
            <h2 className="mt-2 text-3xl font-bold text-encre md:text-4xl">{fr ? <>Rencontrer le <em>maître de vocation</em></> : <>Meet the <em>vocation director</em></>}</h2>
            <p className="mt-4 text-lg text-gris">{tr(f.vocation_texte, lang)}</p>
            <dl className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <Info k={fr ? "Nom" : "Name"} v={s(f, "vocation_nom")} todo={todo} />
              <Info k="Contact" v={s(f, "vocation_contact")} todo={todo} />
              <Info k={fr ? "Lieu" : "Place"} v={tr(f.vocation_lieu, lang)} todo={todo} />
              <Info k={fr ? "Jours et heures" : "Days and hours"} v={[tr(f.vocation_jours, lang), tr(f.vocation_heures, lang)].filter((x) => x && !isTodo(x)).join(", ")} todo={todo} />
            </dl>
            <div className="mt-8">
              <Bouton href={`/${lang}/contact`}>{fr ? "Écrire au maître de vocation" : "Write to the vocation director"}</Bouton>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
