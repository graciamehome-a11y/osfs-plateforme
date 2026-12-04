/* eslint-disable @next/next/no-img-element */
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { rubriques, typesCommunaute } from "@/lib/congregation";
import { getSection, getContent } from "@/lib/content/store";
import { formatDate, list, paragraphs, s, tr, TODO_EN, TODO_FR } from "@/lib/content/read";
import { photos } from "@/lib/photos";
import { Bouton, CartePhoto, Info, PageHero, Photo, Section, Titre } from "@/components/ui";
import Communautes from "@/components/Communautes";

export async function generateMetadata({ params }: PageProps<"/[lang]/congregation">) {
  const { lang } = await params;
  return { title: lang === "en" ? "Congregation" : "Congrégation" };
}

const photosRubriques: Record<string, string | undefined> = {
  activites: photos.fideles4,
  communautes: photos.fideles2,
  charisme: photos.saint,
};

export default async function Page({ params }: PageProps<"/[lang]/congregation">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const fr = lang === "fr";
  const todo = fr ? TODO_FR : TODO_EN;
  const c = await getSection("congregation");
  const site = (await getContent()).site ?? {};
  const charisme = paragraphs(tr(c.charisme, lang)).filter((p) => !p.startsWith("["));
  const celebrations = list(c, "celebrations").sort((a, b) => s(a, "date").localeCompare(s(b, "date")));
  const lieux = list(c, "communautes").map((x) => ({
    id: x.id,
    type: s(x, "type"),
    typeLabel: typesCommunaute[s(x, "type")]?.[lang] ?? "",
    nom: tr(x.nom, lang),
    ville: s(x, "ville"),
    horaires: tr(x.horaires, lang),
    contact: s(x, "contact"),
  }));
  const types = [...new Set(lieux.map((x) => x.type))];

  return (
    <>
      <PageHero lang={lang} titre={fr ? "Qui sommes-nous ?" : "Who are we?"} sousTitre={fr ? "Les Oblats de Saint François de Sales" : "The Oblates of St Francis de Sales"} photo={photos.fideles3} />

      {/* Charisme */}
      <Section>
        <Titre centre>{fr ? <>Notre <em>charisme</em></> : <>Our <em>charism</em></>}</Titre>
        <p data-reveal className="manuscrit mt-3 text-center text-4xl text-or">
          {fr ? "Vivre et transmettre l'esprit de saint François de Sales" : "Living and passing on the spirit of Saint Francis de Sales"}
        </p>
        <div className="mt-14 grid items-center gap-12 md:grid-cols-[1fr_1fr]">
          <div data-reveal="gauche" className="space-y-4 text-lg leading-relaxed">
            {(charisme.length ? charisme : paragraphs(tr(c.intro, lang))).slice(0, 3).map((p, k) => (
              <p key={p} className={k === 0 ? "lettrine" : ""}>
                {p}
              </p>
            ))}
          </div>
          <div className="relative">
            <img data-reveal="zoom" src={photos.saint} alt={fr ? "Saint François de Sales" : "Saint Francis de Sales"} className="ml-auto h-[420px] w-auto rounded-lg object-cover shadow-xl" />
            <figure data-reveal="droite" style={{ "--d": "250ms" } as React.CSSProperties} className="absolute -bottom-10 left-0 max-w-sm rounded-lg bg-white p-7 shadow-[0_20px_50px_-20px_rgba(18,51,94,0.45)]">
              <blockquote className="font-serif text-2xl italic text-encre">« Tenui nec dimittam »</blockquote>
              <figcaption className="mt-2 text-sm text-gris">{fr ? "Je l'ai saisi et ne le lâcherai pas. Devise du blason." : "I have held him and will not let him go. Motto of the coat of arms."}</figcaption>
            </figure>
          </div>
        </div>
      </Section>

      {/* Découvrir */}
      <Section separateur>
        <Titre centre>{fr ? <>Découvrir la <em>Congrégation</em></> : <>Discover the <em>Congregation</em></>}</Titre>
        {/* La formation fait partie de la Congrégation : mise en avant. */}
        <a href={`/${lang}/congregation/formation`} data-reveal="zoom" className="carte-photo group relative mt-12 block h-72 overflow-hidden rounded-xl md:h-80">
          <Photo src={photos.fideles2} alt="" className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
          <div className="cadre absolute inset-5 border border-white/60" />
          <div className="absolute inset-y-0 left-0 flex max-w-xl flex-col justify-center p-10 text-white md:p-14">
            <p className="manuscrit text-4xl text-or">{fr ? "Devenir Oblat" : "Becoming an Oblate"}</p>
            <h3 className="mt-1 text-4xl font-bold">Formation</h3>
            <p className="mt-3 text-white/85">{fr ? "Postulat, noviciat, scolasticat : les trois étapes, et le maître de vocation pour en parler." : "Postulancy, novitiate, scholasticate: the three stages, and the vocation director to talk to."}</p>
            <span className="mt-4 text-lg transition-transform duration-500 group-hover:translate-x-2">→</span>
          </div>
        </a>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rubriques
            .filter((r) => r.slug !== "coordonnees")
            .map((r, i) => (
              <CartePhoto
                key={r.slug}
                href={`/${lang}/congregation/${r.slug}`}
                titre={r.titre[lang]}
                photo={photosRubriques[r.slug]}
                teinte={i % 3 === 0 ? "bleu" : i % 3 === 1 ? "bleu" : "vert"}
                hauteur="h-72"
                delai={(i % 3) * 120}
              />
            ))}
        </div>
      </Section>

      {/* Communautés et paroisses */}
      <Section id="communautes" separateur>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <Titre>{fr ? <>Communautés <em>et paroisses</em></> : <>Communities <em>and parishes</em></>}</Titre>
            <div className="mt-8">
              <Communautes
                lieux={lieux}
                todo={todo}
                filtres={[["tous", fr ? "Toutes" : "All"], ...types.map((k) => [k, typesCommunaute[k]?.[lang] ?? k] as [string, string])]}
                l={{ horaires: fr ? "Horaires" : "Times", contact: "Contact" }}
              />
            </div>
          </div>
          <div data-reveal="droite" className="h-[480px] overflow-hidden rounded-xl border border-trait shadow-sm lg:sticky lg:top-28 lg:h-[620px]">
            <iframe
              title={fr ? "Carte : Parakou et Djougou" : "Map: Parakou and Djougou"}
              src="https://www.openstreetmap.org/export/embed.html?bbox=1.45%2C9.15%2C2.85%2C9.75&layer=mapnik&marker=9.3372%2C2.6303"
              className="h-full w-full"
              loading="lazy"
            />
          </div>
        </div>
      </Section>

      {/* Célébrations + contact */}
      <Section separateur>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Titre>{fr ? "Calendrier des célébrations" : "Celebrations calendar"}</Titre>
            {celebrations.length === 0 ? (
              <p data-reveal className="mt-8 rounded-lg border border-dashed border-trait p-6 text-gris-clair">
                {todo} {fr ? "Les célébrations sont ajoutées par chaque communauté depuis l'administration." : "Celebrations are added by each community from the administration."}
              </p>
            ) : (
              <ul className="mt-8 space-y-3">
                {celebrations.map((x, i) => {
                  const d = s(x, "date");
                  return (
                    <li key={x.id} data-reveal style={{ "--d": `${i * 80}ms` } as React.CSSProperties} className="flex items-center gap-5 rounded-lg border border-trait p-4">
                      <div className="w-16 rounded-lg bg-or-pale py-2 text-center text-or-fonce">
                        <div className="font-serif text-2xl font-bold">{d ? d.slice(8, 10) : "–"}</div>
                        <div className="text-[10px] font-bold uppercase">{d ? formatDate(d, lang).split(" ")[1]?.slice(0, 4) : ""}</div>
                      </div>
                      <div>
                        <p className="font-semibold">{tr(x.titre, lang)}</p>
                        <p className="text-sm text-gris">{[tr(x.lieu, lang), s(x, "heure")].filter(Boolean).join(" · ")}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
          <div data-reveal="droite" className="self-start rounded-xl p-8 shadow-[0_20px_50px_-24px_rgba(18,51,94,0.45)]">
            <h3 className="text-2xl font-bold text-encre">{fr ? "Nous contacter" : "Contact us"}</h3>
            <dl className="mt-6 space-y-5">
              <Info k={fr ? "Adresse" : "Address"} v={tr(site.adresse, lang)} todo={todo} />
              <Info k="E-mail" v={s(site, "email")} todo={todo} />
            </dl>
            <Bouton href={`/${lang}/contact`} className="mt-8">
              {fr ? "Écrire à la communauté" : "Write to the community"}
            </Bouton>
          </div>
        </div>
      </Section>
    </>
  );
}
