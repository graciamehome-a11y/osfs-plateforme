"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import LangSwitch from "./LangSwitch";
import type { Locale } from "@/lib/i18n";

type Lien = { href: string; label: string; enfants?: Lien[] };

// En-tête transparent sur la photo du haut de page, blanc avec ombre dès qu'on fait défiler.
export default function HeaderShell({ lang, liens, don, sousTitre }: { lang: Locale; liens: Lien[]; don: string; sousTitre: string }) {
  const pathname = usePathname() || "";
  const sansPhoto = pathname.includes("/admin");
  const [defile, setDefile] = useState(false);
  const [ouvert, setOuvert] = useState(false);

  useEffect(() => {
    const f = () => setDefile(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  // Le menu mobile se referme quand on change de page.
  const [page, setPage] = useState(pathname);
  if (page !== pathname) {
    setPage(pathname);
    setOuvert(false);
  }
  useEffect(() => {
    document.body.style.overflow = ouvert ? "hidden" : "";
  }, [ouvert]);

  const plein = defile || sansPhoto || ouvert;
  const actif = (href: string) => (href === `/${lang}` ? pathname === href : pathname.startsWith(href.split("#")[0]) && !href.includes("#"));

  return (
    <header
      className={`${sansPhoto ? "sticky" : "fixed"} inset-x-0 top-0 z-50 transition-all duration-500 ${
        plein ? "bg-white/95 shadow-[0_6px_24px_-12px_rgba(18,51,94,0.25)] backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className={`mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 transition-all duration-500 ${plein ? "h-[72px]" : "h-[92px]"}`}>
        <Link href={`/${lang}`} className="flex shrink-0 items-center gap-3">
          <Image src="/blason.png" alt="Blason des OSFS" width={44} height={52} priority className="h-12 w-auto drop-shadow" style={{ width: "auto" }} />
          <span className="leading-tight">
            <span className={`block font-serif text-[22px] font-bold transition-colors ${plein ? "text-encre" : "text-white"}`}>OSFS</span>
            <span className={`hidden text-[11px] transition-colors sm:block lg:hidden xl:block ${plein ? "text-gris" : "text-white/80"}`}>{sousTitre}</span>
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-6 whitespace-nowrap lg:flex">
          {liens.map((l) => (
            <div key={l.href} className="group/menu relative">
              <Link
                href={l.href}
                aria-current={actif(l.href) ? "page" : undefined}
                className={`group relative flex items-center gap-1 py-2 text-[14px] font-semibold transition-colors ${
                  plein ? (actif(l.href) ? "text-encre" : "text-encre/80 hover:text-encre") : "text-white hover:text-white"
                }`}
              >
                {l.label}
                {l.enfants && <span className="text-[10px] transition-transform duration-300 group-hover/menu:rotate-180">▾</span>}
                <span
                  className={`absolute -bottom-0.5 left-0 h-[2px] w-full origin-left bg-or transition-transform duration-300 ${
                    actif(l.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
              {l.enfants && (
                <div className="invisible absolute left-1/2 top-full z-10 w-64 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-300 group-hover/menu:visible group-hover/menu:translate-y-0 group-hover/menu:opacity-100 group-focus-within/menu:visible group-focus-within/menu:opacity-100">
                  <ul className="rounded-xl border border-trait bg-white p-2 shadow-xl">
                    {l.enfants.map((e) => (
                      <li key={e.href}>
                        <Link href={e.href} className="block rounded-lg px-4 py-2.5 text-sm text-encre transition-colors hover:bg-or-pale hover:text-or-fonce">
                          {e.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className={`text-xs transition-colors ${plein ? "text-gris" : "text-white"}`}>
            <LangSwitch lang={lang} />
          </div>
          <Link
            href={`/${lang}/dons`}
            className="hidden rounded-full bg-or px-5 py-2.5 text-[13px] font-bold text-encre shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:inline-block"
          >
            {don}
          </Link>
          <button
            type="button"
            onClick={() => setOuvert((o) => !o)}
            aria-expanded={ouvert}
            aria-label="Menu"
            className={`flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-lg border lg:hidden ${plein ? "border-trait" : "border-white/70"}`}
          >
            {[0, 1, 2].map((k) => (
              <span
                key={k}
                className={`block h-[2px] w-5 transition-all duration-300 ${plein ? "bg-encre" : "bg-white"} ${
                  ouvert ? (k === 0 ? "translate-y-[7px] rotate-45" : k === 1 ? "opacity-0" : "-translate-y-[7px] -rotate-45") : ""
                }`}
              />
            ))}
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto bg-white px-6 pb-10 transition-all duration-500 lg:hidden ${
          ouvert ? "visible translate-y-0 opacity-100" : "invisible -translate-y-4 opacity-0"
        }`}
      >
        <ul className="divide-y divide-trait">
          {liens.map((l, i) => (
            <li key={l.href} style={{ transitionDelay: ouvert ? `${80 + i * 40}ms` : "0ms" }} className={`transition-all duration-500 ${ouvert ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"}`}>
              <Link href={l.href} className={`flex items-center justify-between py-4 font-serif text-2xl ${actif(l.href) ? "text-or-fonce" : "text-encre"}`}>
                {l.label}
                <span className="text-lg text-gris-clair">→</span>
              </Link>
              {l.enfants && (
                <ul className="-mt-2 mb-3 space-y-1 border-l-2 border-or/40 pl-4">
                  {l.enfants.map((e) => (
                    <li key={e.href}>
                      <Link href={e.href} className="block py-1.5 text-base text-gris">
                        {e.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <Link href={`/${lang}/dons`} className="mt-8 inline-block rounded-full bg-or px-6 py-3 font-bold text-encre">
          {don}
        </Link>
      </div>
    </header>
  );
}
