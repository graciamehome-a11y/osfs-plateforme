/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { typesCommunaute } from "@/lib/congregation";
import { getSection, getContent } from "@/lib/content/store";
import { formatDate, isTodo, list, paragraphs, s, tr, TODO_EN, TODO_FR } from "@/lib/content/read";
import { photos } from "@/lib/photos";
import { Bouton, Info, PageHero, Photo, Section, Titre } from "@/components/ui";
import Communautes from "@/components/Communautes";
import Galerie from "@/components/Galerie";

export async function generateMetadata({ params }: PageProps<"/[lang]/congregation">) {
  const { lang } = await params;
  return { title: lang === "en" ? "Congregation" : "Congrégation" };
}

const num = (v: string) => (v && !Number.isNaN(Number(v)) ? Number(v) : null);
const sansTodo = (t: string) => paragraphs(t).filter((p) => !isTodo(p));

// Espace Congrégation, organisé selon le cahier des charges (section 5.1) :
// histoire, charisme et spiritualité, leadership, communautés et missions (carte),
// formation, œuvres, actualités et événements, photos, fiches des membres,
// coordonnées, site international et dons.
export default async function Page({ params }: PageProps<"/[lang]/congregation">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const fr = lang === "fr";
  const todo = fr ? TODO_FR : TODO_EN;
  const L = (p: string) => `/${lang}${p}`;
  const content = await getContent();
  const c = await getSection("congregation");
  const site = content.site ?? {};

  const histoire = sansTodo(tr(c.histoire, lang));
  const charisme = sansTodo(tr(c.charisme, lang));
  const spiritualite = sansTodo(tr(c.spiritualite, lang));
  const leadershipNote = paragraphs(tr(c.leadership, lang)).find(isTodo);
  const jalons = list(c, "jalons");
  const responsables = list(c, "responsables");
  const galerie = list(c, "galerie").map((g) => ({ url: s(g, "url"), legende: tr(g.legende, lang) })).filter((g) => g.url);
  const membres = list(c, "membres").filter((m) => m.publie);
  const celebrations = list(c, "celebrations").sort((a, b) => s(a, "date").localeCompare(s(b, "date")));
  const actus = list(content.actualites ?? {}, "items")
    .filter((n) => n.publie && ["congregation", "formation"].includes(s(n, "entite")))
    .sort((a, b) => s(b, "date").localeCompare(s(a, "date")))
    .slice(0, 3);
  const oeuvres = sansTodo(tr(c.activites, lang)).map((p) => {
    const k = p.indexOf(" : ");
    return k > 0 && k < 40 ? { titre: p.slice(0, k), texte: p.charAt(k + 3).toUpperCase() + p.slice(k + 4) } : { titre: p.replace(/\.$/, ""), texte: "" };
  });
  const lieux = list(c, "communautes").map((x) => ({
    id: x.id,
    type: s(x, "type"),
    typeLabel: typesCommunaute[s(x, "type")]?.[lang] ?? "",
    nom: tr(x.nom, lang),
    ville: s(x, "ville"),
    horaires: isTodo(tr(x.horaires, lang)) ? "" : tr(x.horaires, lang),
    contact: s(x, "contact"),
    lat: num(s(x, "lat")),
    lng: num(s(x, "lng")),
  }));
  const types = [...new Set(lieux.map((x) => x.type))];

  const sommaire: [string, string][] = [
    ["histoire", fr ? "Histoire" : "History"],
    ["charisme", fr ? "Charisme" : "Charism"],
    ["leadership", "Leadership"],
    ["communautes", fr ? "Communautés" : "Communities"],
    ["formation", "Formation"],
    ["oeuvres", fr ? "Œuvres" : "Works"],
    ["actualites", fr ? "Actualités" : "News"],
    ["photos", "Photos"],
    ["membres", fr ? "Membres" : "Members"],
    ["contact", "Contact"],
  ];
  const lire = fr ? "Lire la suite" : "Read more";

  return (
    <>
      <PageHero lang={lang} titre={fr ? "Qui sommes-nous ?" : "Who are we?"} sousTitre={fr ? "Les Oblats de Saint François de Sales" : "The Oblates of St Francis de Sales"} photo={photos.fideles3} />

      {/* Sommaire de la page */}
      <nav aria-label={fr ? "Sur cette page" : "On this page"} className="sticky top-[72px] z-30 border-b border-trait bg-white/95 backdrop-blur">
        <ul className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-5 py-3 text-sm">
          {sommaire.map(([id, lab]) => (
            <li key={id}>
              <a href={`#${id}`} className="block whitespace-nowrap rounded-full px-3.5 py-1.5 font-semibold text-encre/75 transition-colors hover:bg-or-pale hover:text-or-fonce">
                {lab}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* 1. Fondation et histoire */}
      <Section id="histoire">
        <Titre centre>{fr ? <>Fondation <em>et histoire</em></> : <>Foundation <em>and history</em></>}</Titre>
        <p data-reveal className="manuscrit mt-3 text-center text-4xl text-or">{fr ? "De Troyes à Parakou" : "From Troyes to Parakou"}</p>
        <div className="mx-auto mt-12 max-w-3xl space-y-4 text-lg leading-relaxed">
          {histoire.slice(0, 2).map((p, k) => (
            <p key={p} data-reveal className={k === 0 ? "lettrine" : ""}>
              {p}
            </p>
          ))}
        </div>
        {jalons.length > 0 && (
          <ol className="-mx-5 mt-14 flex snap-x gap-4 overflow-x-auto px-5 pb-4">
            {jalons.map((j, i) => (
              <li
                key={j.id}
                data-reveal
                style={{ "--d": `${(i % 4) * 90}ms` } as React.CSSProperties}
                className="w-60 shrink-0 snap-start border-t-2 border-or pt-4"
              >
                <p className="font-serif text-4xl font-bold text-encre">{s(j, "annee")}</p>
                <p className="mt-2 text-[15px] leading-snug text-gris">{tr(j.texte, lang)}</p>
              </li>
            ))}
          </ol>
        )}
        <div className="mt-8 text-center">
          <Bouton href={L("/congregation/histoire")} variante="contour">
            {fr ? "Toute l'histoire" : "The full history"} →
          </Bouton>
        </div>
      </Section>

      {/* 2. Charisme et spiritualité */}
      <Section id="charisme" separateur>
        <Titre centre>{fr ? <>Charisme <em>et spiritualité</em></> : <>Charism <em>and spirituality</em></>}</Titre>
        <p data-reveal className="manuscrit mt-3 text-center text-4xl text-or">
          {fr ? "Vivre et transmettre l'esprit de saint François de Sales" : "Living and passing on the spirit of Saint Francis de Sales"}
        </p>
        <div className="mt-14 grid items-center gap-12 md:grid-cols-2">
          <div data-reveal="gauche" className="space-y-4 text-lg leading-relaxed">
            {charisme.slice(0, 2).map((p, k) => (
              <p key={p} className={k === 0 ? "lettrine" : ""}>
                {p}
              </p>
            ))}
            {spiritualite[1] && <p className="border-l-2 border-or pl-5 font-serif text-xl italic text-encre">{spiritualite[1]}</p>}
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm font-semibold">
              <Link href={L("/congregation/charisme")} className="text-or-fonce hover:underline">
                {fr ? "Le charisme" : "The charism"} →
              </Link>
              <Link href={L("/congregation/spiritualite")} className="text-or-fonce hover:underline">
                {fr ? "La spiritualité salésienne" : "Salesian spirituality"} →
              </Link>
            </div>
          </div>
          <div className="relative pb-12">
            <img data-reveal="zoom" src={photos.saint} alt={fr ? "Saint François de Sales" : "Saint Francis de Sales"} className="ml-auto h-[420px] w-auto rounded-lg object-cover shadow-xl" />
            <figure data-reveal="droite" style={{ "--d": "250ms" } as React.CSSProperties} className="absolute bottom-0 left-0 max-w-sm rounded-lg bg-white p-7 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)]">
              <blockquote className="font-serif text-2xl italic text-encre">« Tenui nec dimittam »</blockquote>
              <figcaption className="mt-2 text-sm text-gris">{fr ? "Je l'ai saisi et ne le lâcherai pas. Devise du blason." : "I have held him and will not let him go. Motto of the coat of arms."}</figcaption>
            </figure>
          </div>
        </div>
      </Section>

      {/* 3. Leadership */}
      <Section id="leadership" separateur>
        <Titre centre>{fr ? <>Le <em>leadership</em></> : <>Our <em>leadership</em></>}</Titre>
        <p data-reveal className="mx-auto mt-4 max-w-2xl text-center text-gris">
          {fr ? "Province France-Afrique de l'Ouest : le supérieur provincial et son conseil." : "France-West Africa Province: the provincial superior and his council."}
        </p>
        {responsables.length === 0 ? (
          <p className="mt-10 text-center text-gris-clair">{todo}</p>
        ) : (
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {responsables.map((r, i) => (
              <li
                key={r.id}
                data-reveal
                style={{ "--d": `${i * 90}ms` } as React.CSSProperties}
                className={`group rounded-xl border border-trait bg-white p-4 text-center transition-all duration-500 hover:-translate-y-1 hover:shadow-lg ${i === 0 ? "lg:border-or" : ""}`}
              >
                <Photo src={s(r, "photo") || undefined} alt={s(r, "nom")} className="mx-auto h-44 w-full rounded-lg" label={`Photo ${todo}`} />
                <p className="mt-4 font-serif text-lg font-semibold leading-tight text-encre">{s(r, "nom")}</p>
                <p className="mt-1 text-sm text-gris">{tr(r.fonction, lang)}</p>
              </li>
            ))}
          </ul>
        )}
        {leadershipNote && <p className="mt-6 text-center text-sm text-gris-clair">{leadershipNote}</p>}
      </Section>

      {/* 4. Communautés et missions, avec géolocalisation */}
      <Section id="communautes" separateur>
        <Titre>{fr ? <>Communautés <em>et missions</em></> : <>Communities <em>and missions</em></>}</Titre>
        <p data-reveal className="mt-3 max-w-2xl text-gris">
          {fr ? "Paroisses, aumônerie, communautés et maison de formation, à Parakou et à Djougou. Touchez un lieu pour le voir sur la carte." : "Parishes, chaplaincy, communities and formation house, in Parakou and Djougou. Tap a place to see it on the map."}
        </p>
        <div className="mt-8">
          <Communautes
            lieux={lieux}
            todo={todo}
            filtres={[["tous", fr ? "Toutes" : "All"], ...types.map((k) => [k, typesCommunaute[k]?.[lang] ?? k] as [string, string])]}
            l={{
              horaires: fr ? "Horaires" : "Times",
              contact: "Contact",
              voir: fr ? "Voir sur la carte" : "Show on the map",
              approx: fr ? "position approximative (quartier)" : "approximate position (neighbourhood)",
              sansPosition: fr ? "Position sur la carte : [À COMPLÉTER]" : "Map position: [TO BE COMPLETED]",
              carte: fr ? "Carte : Parakou et Djougou" : "Map: Parakou and Djougou",
              tout: fr ? "Voir tous les lieux" : "Show all places",
            }}
          />
        </div>
      </Section>

      {/* 5. Formation (fait partie de la Congrégation) */}
      <Section id="formation" separateur>
        <Link href={L("/congregation/formation")} data-reveal="zoom" className="carte-photo group relative block h-80 overflow-hidden rounded-xl">
          <Photo src={photos.fideles2} alt="" className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
          <div className="cadre absolute inset-5 border border-white/60" />
          <div className="absolute inset-y-0 left-0 flex max-w-xl flex-col justify-center p-10 text-white md:p-14">
            <p className="manuscrit text-4xl text-or">{fr ? "Devenir Oblat" : "Becoming an Oblate"}</p>
            <h2 className="mt-1 text-4xl font-bold">Formation</h2>
            <p className="mt-3 text-white/85">{fr ? "Postulat, noviciat, scolasticat : les trois étapes, et le maître de vocation pour en parler." : "Postulancy, novitiate, scholasticate: the three stages, and the vocation director to talk to."}</p>
            <span className="mt-4 text-lg transition-transform duration-500 group-hover:translate-x-2">→</span>
          </div>
        </Link>
      </Section>

      {/* 6. Œuvres */}
      <Section id="oeuvres" separateur>
        <Titre centre>{fr ? <>Nos <em>œuvres</em></> : <>Our <em>works</em></>}</Titre>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {oeuvres.map((o, i) => (
            <li
              key={o.titre}
              data-reveal
              style={{ "--d": `${(i % 3) * 100}ms` } as React.CSSProperties}
              className="rounded-xl border border-trait border-t-4 border-t-or bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="font-serif text-2xl font-semibold text-encre">{o.titre}</h3>
              {o.texte && <p className="mt-3 leading-relaxed text-gris">{o.texte}</p>}
            </li>
          ))}
        </ul>
        <p data-reveal className="mt-8 text-center text-sm">
          <Link href={L("/ecole")} className="font-semibold text-or-fonce hover:underline">{fr ? "L'école" : "The school"} →</Link>
          <span className="mx-3 text-gris-clair">·</span>
          <Link href={L("/cantine")} className="font-semibold text-or-fonce hover:underline">{fr ? "La cantine" : "The canteen"} →</Link>
          <span className="mx-3 text-gris-clair">·</span>
          <Link href={L("/marathon")} className="font-semibold text-or-fonce hover:underline">{fr ? "Le Marathon" : "The Marathon"} →</Link>
        </p>
      </Section>

      {/* 7. Actualités et événements */}
      <Section id="actualites" separateur>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Titre>{fr ? <>Actualités <em>de la communauté</em></> : <>Community <em>news</em></>}</Titre>
            {actus.length === 0 ? (
              <p className="mt-8 text-gris-clair">{todo}</p>
            ) : (
              <ul className="mt-8 space-y-4">
                {actus.map((n, i) => (
                  <li key={n.id} data-reveal style={{ "--d": `${i * 90}ms` } as React.CSSProperties} className="rounded-xl border border-trait p-6 transition-shadow hover:shadow-md">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-or-fonce">{formatDate(s(n, "date"), lang)}</p>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-encre">{tr(n.titre, lang)}</h3>
                    <p className="mt-2 line-clamp-3 text-gris">{tr(n.texte, lang)}</p>
                    {s(n, "lien") && (
                      <a href={s(n, "lien")} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-or-fonce hover:underline">
                        {lire} →
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <Titre>{fr ? <>Événements <em>et célébrations</em></> : <>Events <em>and celebrations</em></>}</Titre>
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
        </div>
      </Section>

      {/* 8. Photographies */}
      {galerie.length > 0 && (
        <Section id="photos" separateur>
          <Titre centre>{fr ? <>En <em>images</em></> : <>In <em>pictures</em></>}</Titre>
          <div className="mt-12">
            <Galerie photos={galerie} l={{ fermer: fr ? "Fermer" : "Close", prec: fr ? "Photo précédente" : "Previous photo", suiv: fr ? "Photo suivante" : "Next photo" }} />
          </div>
        </Section>
      )}

      {/* 9. Fiches d'identification des membres (célébret) */}
      <Section id="membres" separateur>
        <Titre centre>{fr ? <>Les <em>membres</em></> : <>Our <em>members</em></>}</Titre>
        {membres.length === 0 ? (
          <div data-reveal className="mx-auto mt-10 max-w-2xl rounded-xl border border-dashed border-or/60 bg-or-pale/30 p-8 text-center">
            <p className="font-serif text-xl text-encre">{fr ? "Fiches d'identification des Oblats" : "Identification pages for each Oblate"}</p>
            <p className="mt-3 text-gris">
              {fr
                ? "Chaque Oblat aura une fiche (nom, fonction, communauté, photo) en lien avec son célébret. La forme exacte est à confirmer avec la Congrégation."
                : "Each Oblate will have a page (name, role, community, photo) linked to his celebret. The exact form is to be confirmed with the Congregation."}
            </p>
            <p className="mt-3 text-sm text-gris-clair">{todo}</p>
          </div>
        ) : (
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {membres.map((m) => (
              <li key={m.id} data-reveal className="rounded-xl border border-trait p-4 text-center">
                <Photo src={s(m, "photo") || undefined} alt={s(m, "nom")} className="h-48 rounded-lg" label={`Photo ${todo}`} />
                <p className="mt-4 font-serif text-lg font-semibold text-encre">{s(m, "nom")}</p>
                <p className="text-sm text-gris">{tr(m.fonction, lang)}</p>
                <p className="text-sm text-gris-clair">{s(m, "communaute")}</p>
              </li>
            ))}
          </ul>
        )}
      </Section>

      {/* 10. Coordonnées, site international, don */}
      <Section id="contact" separateur>
        <div className="grid gap-6 md:grid-cols-3">
          <div data-reveal className="rounded-xl p-8 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.35)]">
            <h3 className="text-2xl font-bold text-encre">{fr ? "Nous contacter" : "Contact us"}</h3>
            <dl className="mt-6 space-y-5">
              <Info k={fr ? "Adresse" : "Address"} v={tr(site.adresse, lang)} todo={todo} />
              <Info k="E-mail" v={s(site, "email")} todo={todo} />
              <Info k={fr ? "Téléphone" : "Phone"} v={s(site, "telephone")} todo={todo} />
            </dl>
            <Bouton href={L("/contact")} className="mt-8">
              {fr ? "Écrire à la communauté" : "Write to the community"}
            </Bouton>
          </div>
          <div data-reveal style={{ "--d": "120ms" } as React.CSSProperties} className="flex flex-col rounded-xl bg-encre p-8 text-white">
            <p className="manuscrit text-4xl text-or">{fr ? "Une famille mondiale" : "A worldwide family"}</p>
            <h3 className="mt-2 text-2xl font-bold">{fr ? "Les OSFS dans le monde" : "The OSFS worldwide"}</h3>
            <p className="mt-3 flex-1 text-white/80">
              {fr ? "Afrique, Amériques, Asie, Europe : découvrez les autres entités de la congrégation." : "Africa, the Americas, Asia, Europe: discover the other entities of the congregation."}
            </p>
            {s(site, "intl") && (
              <Bouton href={s(site, "intl")} variante="clair" className="mt-6 self-start">
                {fr ? "Site international" : "International website"} ↗
              </Bouton>
            )}
          </div>
          <div data-reveal style={{ "--d": "240ms" } as React.CSSProperties} className="flex flex-col rounded-xl border-2 border-or p-8">
            <p className="manuscrit text-4xl text-or">{fr ? "Soutenir" : "Support"}</p>
            <h3 className="mt-2 text-2xl font-bold text-encre">{fr ? "Faire un don" : "Make a donation"}</h3>
            <p className="mt-3 flex-1 text-gris">
              {fr ? "Votre don soutient la Congrégation des Oblats et ses œuvres." : "Your gift supports the Congregation of the Oblates and its works."}
            </p>
            <Bouton href={L("/dons")} couleur="or" className="mt-6 self-start">
              {fr ? "Je donne" : "I give"} →
            </Bouton>
          </div>
        </div>
      </Section>
    </>
  );
}
