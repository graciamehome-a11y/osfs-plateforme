import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "@/lib/i18n";
import { rubriques, typesCommunaute } from "@/lib/congregation";
import { getSection } from "@/lib/content/store";
import { list, s, tr } from "@/lib/content/read";
import type { SectionData } from "@/lib/content/schema";
import { Fiche, Texte } from "@/components/PageHead";
import { PageHero } from "@/components/ui";
import { photos } from "@/lib/photos";

export function generateStaticParams() {
  return rubriques.map((r) => ({ section: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/congregation/[section]">) {
  const { lang, section } = await params;
  const r = rubriques.find((x) => x.slug === section);
  return { title: r && hasLocale(lang) ? r.titre[lang] : "" };
}

function Communautes({ c, lang }: { c: SectionData; lang: Locale }) {
  const fr = lang === "fr";
  const items = list(c, "communautes");
  return (
    <ul className="space-y-10">
      {items.map((x) => (
        <li key={x.id} className="border-t border-trait pt-6">
          <p className="text-xs uppercase tracking-wider text-gris">
            {typesCommunaute[s(x, "type")]?.[lang]} · {[s(x, "ville"), tr(x.pays, lang)].filter(Boolean).join(", ")}
          </p>
          <h2 className="mt-1 text-2xl">{tr(x.nom, lang)}</h2>
          <Texte text={tr(x.description, lang)} className="mt-3" />
          <div className="mt-4">
            <Fiche
              items={[
                [fr ? "Horaires" : "Times", tr(x.horaires, lang)],
                ["Contact", s(x, "contact")],
              ]}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

async function Contenu({ params }: { params: PageProps<"/[lang]/congregation/[section]">["params"] }) {
  const { lang, section } = await params;
  if (!hasLocale(lang)) notFound();
  const r = rubriques.find((x) => x.slug === section);
  if (!r) notFound();
  const fr = lang === "fr";
  const c = await getSection("congregation");
  
  return (
    <>
      <PageHero lang={lang} titre={r.titre[lang]} sousTitre={fr ? "La Congrégation" : "The Congregation"} photo={r.slug === "communautes" ? photos.fideles2 : r.slug === "activites" ? photos.fideles4 : photos.fideles3} />
      <div data-reveal className="mx-auto max-w-4xl px-5 py-16">
        {r.slug === "charisme" && (
          <Image
            src="/images/saint-francois-de-sales.jpg"
            alt={fr ? "Portrait de saint François de Sales" : "Portrait of Saint Francis de Sales"}
            width={470}
            height={700}
            className="mt-6 mb-4 h-64 w-auto rounded-md sm:float-right sm:ml-8"
          />
        )}
        <div className="mt-6">
          {r.slug === "communautes" ? <Communautes c={c} lang={lang} /> : <Texte text={tr(c[r.slug], lang)} className="text-lg" />}
        </div>

        <nav aria-label={fr ? "Autres rubriques" : "Other sections"} className="clear-both mt-16 border-t border-trait pt-6">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {rubriques
              .filter((x) => x.slug !== r.slug)
              .map((x) => (
                <li key={x.slug}>
                  <Link href={`/${lang}/congregation/${x.slug}`} className="text-gris transition-colors hover:text-or-fonce">
                    {x.titre[lang]}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </div>
    </>
  );
}

export default function Page({ params }: PageProps<"/[lang]/congregation/[section]">) {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <Contenu params={params} />
    </Suspense>
  );
}
