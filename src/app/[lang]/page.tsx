import { notFound } from "next/navigation";
import { dict } from "@/lib/dict";
import { hasLocale, type Entity, type Locale } from "@/lib/i18n";
import { getContent } from "@/lib/content/store";
import { formatDate, list, paragraphs, s, tr, isTodo } from "@/lib/content/read";
import type { Item } from "@/lib/content/schema";
import { photos } from "@/lib/photos";
import { Bouton, CartePhoto, Mots, Photo, Section, Titre } from "@/components/ui";
import { Compteur, Diaporama, Pensees } from "@/components/anim";

// Met en italique doré les trois derniers mots du titre (ex. « saint François de Sales »).
function accent(t: string) {
  const m = t.split(" ");
  return m.map((w, i) => (i >= m.length - 3 ? `*${w}*` : w)).join(" ");
}

function lienActu(n: Item, lang: Locale) {
  const l = s(n, "lien");
  return l || `/${lang}/${s(n, "entite") || "congregation"}`;
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const fr = lang === "fr";
  const t = dict[lang];
  const L = (p: string) => `/${lang}/${p}`;
  const content = await getContent();
  const site = content.site ?? {};
  const marathon = content.marathon ?? {};

  const actus = list(content.actualites ?? {}, "items")
    .filter((n) => n.publie === true)
    .sort((a, b) => s(b, "date").localeCompare(s(a, "date")));
  const une = actus.find((n) => n.une === true);
  const autres = actus.filter((n) => n !== une).slice(0, 3);
  const pensees = list(site, "pensees")
    .map((p) => ({ texte: tr(p.texte, lang), auteur: s(p, "auteur") }))
    .filter((p) => p.texte);

  const espaces: { key: Entity; photo?: string; teinte?: "bleu" | "vert" | "or" }[] = [
    { key: "congregation", photo: photos.fideles1 },
    { key: "ecole", photo: photos.ecoleBatiment },
    { key: "cantine", teinte: "or" },
    { key: "marathon", photo: photos.marathonDepart },
  ];

  return (
    <>
      {/* Héros */}
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-encre">
        <Diaporama photos={[photos.fideles3, photos.marathonFoule, photos.ecoleBatiment, photos.fideles4]} />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/60 to-black/20" />
        <div className="mx-auto w-full max-w-7xl px-5 pb-24 pt-32">
          <p className="fondu manuscrit text-5xl text-or md:text-6xl" style={{ "--d": "50ms" } as React.CSSProperties}>
            Vive + Jésus
          </p>
          <h1 className="mt-6 max-w-4xl text-[2.6rem] font-bold leading-[1.1] text-white md:text-7xl">
            <Mots text={accent(tr(site.tagline, lang) || t.tagline)} />
          </h1>
          {tr(site.intro, lang) && (
            <p className="fondu mt-8 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl" style={{ "--d": "900ms" } as React.CSSProperties}>
              {paragraphs(tr(site.intro, lang))[0]}
            </p>
          )}
          <div className="fondu mt-10 flex flex-wrap gap-4" style={{ "--d": "1200ms" } as React.CSSProperties}>
            <Bouton href={L("congregation")} couleur="or">
              {fr ? "Découvrir la Congrégation" : "Discover the Congregation"}
            </Bouton>
            <Bouton href={L("dons")} variante="clair">
              {fr ? "Nous soutenir" : "Support us"}
            </Bouton>
          </div>
        </div>
        <a href="#suite" aria-label={fr ? "Défiler vers le bas" : "Scroll down"} className="rebond absolute bottom-8 left-1/2 -translate-x-1/2 text-3xl text-white/80">
          ↓
        </a>
      </section>

      {/* À la une */}
      <div id="suite" />
      {une && (
        <Section className="!pb-0">
          <article data-reveal="zoom" className="group grid overflow-hidden rounded-xl bg-white shadow-[0_24px_60px_-30px_rgba(18,51,94,0.45)] md:grid-cols-[1.15fr_1fr]">
            <div className="carte-photo relative min-h-[280px] overflow-hidden">
              <Photo src={s(une, "photo")} alt="" className="absolute inset-0" label={fr ? "Photo de l'actualité [À COMPLÉTER]" : "News photo [TO BE COMPLETED]"} />
            </div>
            <div className="flex flex-col justify-center gap-4 p-8 md:p-12">
              <p className="flex flex-wrap items-center gap-3 text-sm text-gris">
                <span className="rounded-full bg-or-pale px-3 py-1 text-xs font-bold tracking-wider text-or-fonce">{t.home.featured.toUpperCase()}</span>
                {t.home.entityLabel[s(une, "entite") as Entity]}
                {s(une, "date") && ` · ${formatDate(s(une, "date"), lang)}`}
              </p>
              <h2 className="text-3xl font-semibold leading-tight text-encre md:text-4xl">{tr(une.titre, lang)}</h2>
              <p className="text-lg leading-relaxed text-gris">{paragraphs(tr(une.texte, lang))[0]}</p>
              <a href={lienActu(une, lang)} target="_blank" rel="noopener noreferrer" className="font-semibold text-or-fonce">
                {t.home.readMore} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>
          </article>
        </Section>
      )}

      {/* Qui sommes-nous + pensées */}
      <Section className="text-center" etroite>
        <Titre centre>{fr ? <>Qui sommes-<em>nous</em> ?</> : <>Who are <em>we</em>?</>}</Titre>
        <p data-reveal style={{ "--d": "100ms" } as React.CSSProperties} className="manuscrit mt-2 text-4xl text-or">
          {fr ? "Notre charisme" : "Our charism"}
        </p>
        <p data-reveal style={{ "--d": "200ms" } as React.CSSProperties} className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed md:text-xl">
          {fr
            ? "Une congrégation de prêtres et de frères fondée à Troyes par le Père Louis Brisson, présente au Bénin, à Parakou et à Djougou. Nous vivons et transmettons l'esprit de saint François de Sales : imiter le Christ tel que ce saint l'a reçu, vécu et enseigné."
            : "A congregation of priests and brothers founded in Troyes by Father Louis Brisson, present in Benin, in Parakou and Djougou. We live and pass on the spirit of Saint Francis de Sales: to imitate Christ as this saint received, lived and taught him."}
        </p>
        <div data-reveal style={{ "--d": "300ms" } as React.CSSProperties} className="mt-16 border-t border-trait pt-14">
          <Pensees items={pensees} label={fr ? "Pensée salésienne" : "Salesian thought"} />
        </div>
      </Section>

      {/* Nos espaces */}
      <Section separateur>
        <Titre centre>{fr ? <>Nos <em>espaces</em></> : <>Our <em>spaces</em></>}</Titre>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {espaces.map((e, i) => (
            <CartePhoto
              key={e.key}
              href={L(e.key)}
              titre={t.home.entityLabel[e.key]}
              texte={e.key === "congregation" ? (fr ? "Spiritualité, communautés, paroisses et formation des futurs Oblats." : "Spirituality, communities, parishes and the formation of future Oblates.") : t.home.spaces[e.key]}
              photo={e.photo}
              teinte={e.teinte}
              hauteur="h-80 lg:h-[440px]"
              delai={i * 110}
            />
          ))}
        </div>
      </Section>

      {/* Actualités */}
      {autres.length > 0 && (
        <Section id="actualites" separateur>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Titre>{fr ? <>Les <em>actualités</em></> : <>Latest <em>news</em></>}</Titre>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {autres.map((n, i) => (
              <a key={n.id} href={lienActu(n, lang)} target="_blank" rel="noopener noreferrer" data-reveal style={{ "--d": `${i * 120}ms` } as React.CSSProperties} className="carte-photo group block">
                <Photo src={s(n, "photo")} alt="" className="h-56 rounded-lg" />
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-gris">
                  {t.home.entityLabel[s(n, "entite") as Entity]} {s(n, "date") && `· ${formatDate(s(n, "date"), lang)}`}
                </p>
                <h3 className="mt-2 text-2xl font-semibold leading-snug transition-colors group-hover:text-or-fonce">{tr(n.titre, lang)}</h3>
              </a>
            ))}
          </div>
        </Section>
      )}

      {/* Marathon */}
      <Section separateur>
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div data-reveal="gauche" className="carte-photo overflow-hidden rounded-xl">
            <Photo src={photos.marathonBanderole} alt={fr ? "Départ du Marathon salésien" : "Start of the Salesian Marathon"} className="h-[420px]" />
          </div>
          <div data-reveal="droite">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-vert">
              {isTodo(tr(marathon.prochaine_titre, lang)) ? (fr ? "Parakou · chaque année en février" : "Parakou · every February") : `${fr ? "Bientôt" : "Coming soon"} · ${tr(marathon.prochaine_titre, lang)}`}
            </p>
            <h2 className="mt-3 text-4xl font-bold text-vert md:text-5xl">{fr ? <>Marathon <em>salésien</em></> : <>Salesian <em>Marathon</em></>}</h2>
            <p className="manuscrit mt-1 text-3xl text-or">{fr ? "Courir, prier, réfléchir" : "Run, pray, reflect"}</p>
            <p className="mt-5 text-lg leading-relaxed text-gris">{paragraphs(tr(marathon.presentation, lang))[0]}</p>
            <dl className="mt-8 flex flex-wrap gap-10">
              {list(marathon, "chiffres").map((c) => (
                <div key={c.id}>
                  <dd className="font-serif text-4xl font-bold text-vert">
                    <Compteur valeur={s(c, "valeur")} />
                  </dd>
                  <dt className="text-sm text-gris">{tr(c.libelle, lang)}</dt>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <Bouton href={`${L("marathon")}#inscription`} couleur="vert">
                {fr ? "S'inscrire" : "Register"}
              </Bouton>
              <Bouton href={`${L("marathon")}#courses`} couleur="vert" variante="contour">
                {fr ? "Les courses" : "The races"}
              </Bouton>
            </div>
          </div>
        </div>
      </Section>

      {/* Soutenir */}
      <Section separateur className="text-center" etroite>
        <Titre centre>{fr ? <>Soutenir nos <em>œuvres</em></> : <>Support our <em>works</em></>}</Titre>
        <p data-reveal className="manuscrit mt-2 text-4xl text-or">{fr ? "Chaque don compte" : "Every gift counts"}</p>
        <p data-reveal className="mx-auto mt-5 max-w-2xl text-lg text-gris">
          {fr
            ? "Formation des jeunes religieux, école, cantine, projets pour la jeunesse : chaque don compte."
            : "Training young religious, the school, the canteen, youth projects: every gift counts."}
        </p>
        <ul data-reveal className="mt-8 flex flex-wrap justify-center gap-3">
          {["MTN Mobile Money", "Moov Money", "Celtiis", "Mastercard / Visa", "FedaPay"].map((m) => (
            <li key={m} className="rounded-full border border-trait px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5 hover:border-or">
              {m}
            </li>
          ))}
        </ul>
        <div data-reveal className="mt-10">
          <Bouton href={L("dons")} couleur="or">
            {t.nav.dons}
          </Bouton>
        </div>
      </Section>
    </>
  );
}
