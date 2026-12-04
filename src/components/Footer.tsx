import Image from "next/image";
import Link from "next/link";
import Reseaux from "./Reseaux";
import { dict } from "@/lib/dict";
import { routes, type Locale } from "@/lib/i18n";
import { getSection } from "@/lib/content/store";
import { s, tr } from "@/lib/content/read";

export default async function Footer({ lang }: { lang: Locale }) {
  const t = dict[lang];
  const site = await getSection("site");
  const L = (p: string) => `/${lang}/${p}`;
  return (
    <footer className="mt-24 border-t border-trait bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/blason.png" alt="" width={34} height={40} className="h-10 w-auto" />
            <span>
              <span className="block font-serif text-lg text-bordeaux">OSFS</span>
              <span className="block text-xs text-gris">{t.siteName}</span>
            </span>
          </div>
          <p className="mt-4 text-sm text-gris italic">{tr(site.tagline, lang) || t.tagline}</p>
          <div className="mt-5">
            <Reseaux lang={lang} />
          </div>
        </div>
        <ul className="grid gap-2 text-sm content-start">
          {routes.map((r) => (
            <li key={r}>
              <Link href={L(r)} className="text-encre hover:text-bordeaux">
                {t.nav[r]}
              </Link>
            </li>
          ))}
        </ul>
        <div className="space-y-2 text-sm">
          {tr(site.adresse, lang) && <p className="text-gris">{tr(site.adresse, lang)}</p>}
          {s(site, "email") && (
            <p>
              <a href={`mailto:${s(site, "email")}`} className="text-encre hover:text-bordeaux">
                {s(site, "email")}
              </a>
            </p>
          )}
          <ul className="pt-3 space-y-2">
            <li>
              <Link href={L("mentions-legales")} className="text-gris hover:text-bordeaux">
                {t.footer.legal}
              </Link>
            </li>
            <li>
              <Link href={L("confidentialite")} className="text-gris hover:text-bordeaux">
                {t.footer.privacy}
              </Link>
            </li>
            {s(site, "intl") && (
              <li>
                <a href={s(site, "intl")} target="_blank" rel="noopener noreferrer" className="text-gris hover:text-bordeaux">
                  {t.footer.intl}
                </a>
              </li>
            )}
            <li>
              <Link href={L("admin")} className="text-gris hover:text-bordeaux">
                {t.nav.admin}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-trait text-center text-xs text-gris py-5">
        © OSFS. {t.footer.rights}
      </div>
    </footer>
  );
}
