import Image from "next/image";
import Link from "next/link";
import { dict } from "@/lib/dict";
import { routes, type Locale } from "@/lib/i18n";
import LangSwitch from "./LangSwitch";

export default function Header({ lang }: { lang: Locale }) {
  const t = dict[lang];
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-trait">
      <div className="mx-auto max-w-6xl px-4 h-20 flex items-center justify-between gap-6">
        <Link href={`/${lang}`} className="flex items-center gap-3 shrink-0">
          <Image src="/blason.png" alt="Blason des OSFS" width={42} height={50} priority className="h-12 w-auto" />
          <span className="leading-tight">
            <span className="block font-serif text-xl font-semibold text-bordeaux tracking-wide">OSFS</span>
            <span className="hidden sm:block lg:hidden xl:block text-[11px] text-gris">{t.siteName}</span>
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden lg:flex items-center gap-5 xl:gap-6 whitespace-nowrap">
          {routes
            .filter((r) => r !== "dons")
            .map((r) => (
              <Link
                key={r}
                href={`/${lang}/${r}`}
                className="text-[13px] font-semibold uppercase tracking-wide text-bordeaux hover:text-or"
              >
                {r === "cantine" ? (lang === "fr" ? "Cantine" : "Canteen") : r === "marathon" ? "Marathon" : t.nav[r]}
              </Link>
            ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href={`/${lang}/dons`}
            className="hidden sm:inline-block rounded-full border-2 border-bordeaux px-4 py-1.5 text-[13px] font-semibold uppercase tracking-wide text-bordeaux hover:bg-bordeaux hover:text-white"
          >
            {t.nav.dons}
          </Link>
          <div className="text-xs text-bordeaux">
            <LangSwitch lang={lang} />
          </div>
          <details className="lg:hidden relative">
            <summary className="cursor-pointer list-none rounded-md border border-trait px-3 py-2 text-sm">
              Menu
            </summary>
            <div className="absolute right-0 mt-2 w-60 rounded-md border border-trait bg-white shadow-lg p-2 flex flex-col">
              {routes.map((r) => (
                <Link key={r} href={`/${lang}/${r}`} className="px-3 py-2 text-sm hover:bg-or-soft rounded">
                  {t.nav[r]}
                </Link>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
