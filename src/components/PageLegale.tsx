import { getSection } from "@/lib/content/store";
import { formatDate, s, tr } from "@/lib/content/read";
import type { Locale } from "@/lib/i18n";
import PageHead, { Texte } from "./PageHead";

export default async function PageLegale({ lang, champ, title }: { lang: Locale; champ: "mentions" | "confidentialite"; title: string }) {
  const legal = await getSection("legal");
  const maj = s(legal, "maj");
  return (
    <>
      <PageHead title={title} eyebrow="OSFS" />
      <div className="mx-auto max-w-4xl px-5 pb-20 pt-6">
        <Texte text={tr(legal[champ], lang)} className="mt-6 text-base" />
        {maj && (
          <p className="mt-10 text-sm text-gris">
            {lang === "fr" ? "Dernière mise à jour : " : "Last updated: "}
            {formatDate(maj, lang)}
          </p>
        )}
      </div>
    </>
  );
}
