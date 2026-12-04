import Link from "next/link";
import { notFound } from "next/navigation";
import { entityColor, hasLocale } from "@/lib/i18n";
import { rubriques } from "@/lib/congregation";
import { getSection } from "@/lib/content/store";
import { paragraphs, tr } from "@/lib/content/read";
import PageHead, { Texte } from "@/components/PageHead";

export async function generateMetadata({ params }: PageProps<"/[lang]/congregation">) {
  const { lang } = await params;
  return { title: lang === "en" ? "Congregation" : "Congrégation" };
}

export default async function Page({ params }: PageProps<"/[lang]/congregation">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const fr = lang === "fr";
  const c = await getSection("congregation");

  return (
    <>
      <PageHead
        eyebrow="OSFS"
        color={entityColor.congregation}
        title={fr ? "La Congrégation" : "The Congregation"}
      />
      <div className="mx-auto max-w-4xl px-4 pb-16">
        <Texte text={tr(c.intro, lang)} className="text-lg" />
        <ul className="mt-12 divide-y divide-trait border-y border-trait">
          {rubriques.map((r) => {
            const extrait = r.slug === "communautes" ? "" : paragraphs(tr(c[r.slug], lang))[0] ?? "";
            return (
              <li key={r.slug}>
                <Link href={`/${lang}/congregation/${r.slug}`} className="group flex items-baseline gap-4 py-5">
                  <span className="flex-1">
                    <span className="block font-serif text-xl group-hover:text-bordeaux">{r.titre[lang]}</span>
                    {extrait && <span className="mt-1 block text-sm text-gris line-clamp-1">{extrait}</span>}
                  </span>
                  <span aria-hidden className="text-gris group-hover:text-bordeaux">→</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-10">
          <Link href={`/${lang}/dons`} className="font-semibold text-bordeaux underline underline-offset-4">
            {fr ? "Soutenir les œuvres de la Congrégation" : "Support the works of the Congregation"}
          </Link>
        </p>
      </div>
    </>
  );
}
