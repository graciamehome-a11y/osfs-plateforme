import { getSection } from "@/lib/content/store";
import { list, s } from "@/lib/content/read";
import type { Locale } from "@/lib/i18n";

const icones: Record<string, React.ReactNode> = {
  facebook: <path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.7V11H7v4h2.5v9h4v-9h3l.5-4h-3.5V9c0-.6.4-1 1-1z" />,
  youtube: <path d="M23 7.5a3 3 0 0 0-2.1-2.1C19 5 12 5 12 5s-7 0-8.9.4A3 3 0 0 0 1 7.5 31 31 0 0 0 .6 12 31 31 0 0 0 1 16.5a3 3 0 0 0 2.1 2.1C5 19 12 19 12 19s7 0 8.9-.4a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-4.5 31 31 0 0 0-.4-4.5zM9.8 15V9l5.4 3-5.4 3z" />,
  tiktok: <path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.4v13.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V10.4a6 6 0 1 0 5.2 6V9.6a7.7 7.7 0 0 0 4.5 1.4V7.6a4.3 4.3 0 0 1-3.4-1.8z" />,
  web: <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-3a15.7 15.7 0 0 0-1.4-3.6A8 8 0 0 1 18.9 8zM12 4c.8 1.2 1.5 2.5 1.9 4h-3.8c.4-1.5 1.1-2.8 1.9-4zM4.3 14a8.2 8.2 0 0 1 0-4h3.4a16.5 16.5 0 0 0 0 4H4.3zm.8 2h3a15.7 15.7 0 0 0 1.4 3.6A8 8 0 0 1 5.1 16zm3-8h-3a8 8 0 0 1 4.4-3.6A15.7 15.7 0 0 0 8.1 8zM12 20c-.8-1.2-1.5-2.5-1.9-4h3.8c-.4 1.5-1.1 2.8-1.9 4zm2.3-6H9.7a14.7 14.7 0 0 1 0-4h4.6a14.7 14.7 0 0 1 0 4zm.3 5.6c.6-1.1 1.1-2.3 1.4-3.6h3a8 8 0 0 1-4.4 3.6zm1.7-5.6a16.5 16.5 0 0 0 0-4h3.4a8.2 8.2 0 0 1 0 4h-3.4z" />,
};

// Liens vers les réseaux sociaux et le site international, gérés dans Administration > Paramètres du site.
export default async function Reseaux({ lang }: { lang: Locale }) {
  const site = await getSection("site");
  const items = list(site, "reseaux")
    .filter((r) => s(r, "url"))
    .map((r) => ({ id: r.id, nom: s(r, "nom"), url: s(r, "url"), icone: icones[s(r, "nom").toLowerCase()] ?? icones.web }));
  if (s(site, "intl")) items.push({ id: "intl", nom: lang === "fr" ? "Site international des OSFS" : "International OSFS website", url: s(site, "intl"), icone: icones.web });
  if (items.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-3" aria-label={lang === "fr" ? "Réseaux sociaux" : "Social media"}>
      {items.map((r) => (
        <li key={r.id}>
          <a
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            title={r.nom}
            aria-label={r.nom}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-trait text-or-fonce transition-all duration-300 hover:-translate-y-1 hover:border-or hover:bg-encre hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden>
              {r.icone}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
