import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { dict } from "@/lib/dict";
import { entityColor, hasLocale, type Entity, type Locale } from "@/lib/i18n";
import { getContent } from "@/lib/content/store";
import { formatDate, list, paragraphs, s, tr } from "@/lib/content/read";
import type { Item } from "@/lib/content/schema";

function Actu({ n, lang, featured = false }: { n: Item; lang: Locale; featured?: boolean }) {
  const t = dict[lang];
  const entite = s(n, "entite") as Entity;
  const texte = tr(n.texte, lang);
  const lien = s(n, "lien");
  return (
    <article className={featured ? "rounded-md border border-trait p-6 md:p-10" : "py-6"}>
      <p className="flex items-center gap-2 text-xs uppercase tracking-wider text-gris">
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: entityColor[entite] ?? "#7a1230" }} aria-hidden />
        {featured && <span className="font-semibold text-bordeaux">{t.home.featured} ·</span>}
        {t.home.entityLabel[entite] ?? ""}
        {s(n, "date") && <span>· {formatDate(s(n, "date"), lang)}</span>}
      </p>
      <h3 className={`mt-2 ${featured ? "text-3xl md:text-4xl" : "text-xl"}`}>{tr(n.titre, lang)}</h3>
      {texte && <p className={`mt-3 text-gris ${featured ? "text-lg max-w-2xl" : "line-clamp-2"}`}>{paragraphs(texte)[0]}</p>}
      {lien && (
        <a href={lien} target={lien.startsWith("/") ? undefined : "_blank"} rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-bordeaux underline underline-offset-4">
          {t.home.readMore}
        </a>
      )}
    </article>
  );
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = dict[lang];
  const L = (p: string) => `/${lang}/${p}`;
  const content = await getContent();
  const site = content.site ?? {};

  const actus = list(content.actualites ?? {}, "items")
    .filter((n) => n.publie === true)
    .sort((a, b) => s(b, "date").localeCompare(s(a, "date")));
  const une = actus.find((n) => n.une === true);
  const autres = actus.filter((n) => n !== une).slice(0, 4);

  const espaces: { key: Entity; href: string }[] = [
    { key: "congregation", href: L("congregation") },
    { key: "formation", href: L("formation") },
    { key: "ecole", href: L("ecole") },
    { key: "cantine", href: L("cantine") },
    { key: "marathon", href: L("marathon") },
  ];

  return (
    <>
      <section className="mx-auto max-w-4xl px-4 pt-16 md:pt-24 text-center">
        <Image src="/blason.png" alt="" width={68} height={80} className="mx-auto h-20 w-auto" priority />
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-gris">Vive + Jésus</p>
        <h1 className="mt-4 font-serif text-3xl md:text-5xl leading-tight text-bordeaux">{tr(site.tagline, lang) || t.tagline}</h1>
        {tr(site.intro, lang) && <p className="mx-auto mt-6 max-w-2xl text-lg text-gris leading-relaxed">{paragraphs(tr(site.intro, lang))[0]}</p>}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href={L("congregation")} className="rounded-full bg-bordeaux px-6 py-2.5 text-sm font-semibold text-white hover:bg-bordeaux-deep">
            {t.home.heroCta1}
          </Link>
          <Link href={L("dons")} className="rounded-full border-2 border-bordeaux px-6 py-2 text-sm font-semibold text-bordeaux hover:bg-bordeaux hover:text-white">
            {t.home.heroCta2}
          </Link>
        </div>
      </section>

      {une && (
        <section className="mx-auto max-w-4xl px-4 pt-20">
          <Actu n={une} lang={lang} featured />
        </section>
      )}

      <section className="mx-auto max-w-4xl px-4 pt-20">
        <h2 className="text-3xl text-bordeaux">{t.home.spacesTitle}</h2>
        <ul className="mt-6 divide-y divide-trait border-y border-trait">
          {espaces.map((e) => (
            <li key={e.key}>
              <Link href={e.href} className="group flex items-baseline gap-4 py-5">
                <span className="h-2.5 w-2.5 shrink-0 translate-y-[-2px] rounded-full" style={{ background: entityColor[e.key] }} aria-hidden />
                <span className="flex-1">
                  <span className="block font-serif text-xl text-encre group-hover:text-bordeaux">{t.nav[e.key]}</span>
                  <span className="mt-1 block text-sm text-gris">{t.home.spaces[e.key]}</span>
                </span>
                <span aria-hidden className="text-gris group-hover:text-bordeaux">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {autres.length > 0 && (
        <section className="mx-auto max-w-4xl px-4 pt-20">
          <h2 className="text-3xl text-bordeaux">{t.home.newsTitle}</h2>
          <div className="mt-2 divide-y divide-trait border-b border-trait">
            {autres.map((n) => (
              <Actu key={n.id} n={n} lang={lang} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
