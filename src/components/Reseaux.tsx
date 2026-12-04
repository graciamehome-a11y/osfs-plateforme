import { getSection } from "@/lib/content/store";
import { list, s } from "@/lib/content/read";
import type { Locale } from "@/lib/i18n";

// Liens vers les réseaux sociaux, gérés dans Administration > Paramètres du site.
export default async function Reseaux({ lang }: { lang: Locale }) {
  const site = await getSection("site");
  const items = list(site, "reseaux").filter((r) => s(r, "url"));
  if (items.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm" aria-label={lang === "fr" ? "Réseaux sociaux" : "Social media"}>
      {items.map((r) => (
        <li key={r.id}>
          <a href={s(r, "url")} target="_blank" rel="noopener noreferrer" className="text-gris hover:text-bordeaux underline-offset-4 hover:underline">
            {s(r, "nom")}
          </a>
        </li>
      ))}
    </ul>
  );
}
