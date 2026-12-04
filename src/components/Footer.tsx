import Image from "next/image";
import Link from "next/link";
import Reseaux from "./Reseaux";
import { dict } from "@/lib/dict";
import type { Locale } from "@/lib/i18n";
import { getSection } from "@/lib/content/store";
import { s, tr } from "@/lib/content/read";

export default async function Footer({ lang }: { lang: Locale }) {
  const t = dict[lang];
  const fr = lang === "fr";
  const site = await getSection("site");
  const L = (p: string) => `/${lang}/${p}`;
  const colonnes: [string, [string, string][]][] = [
    [
      fr ? "Découvrir" : "Discover",
      [
        [L("congregation"), t.nav.congregation],
        [L("congregation/formation"), `${t.nav.formation} (${fr ? "Congrégation" : "Congregation"})`],
        [L("ecole"), t.nav.ecole],
        [L("cantine"), t.nav.cantine],
        [L("marathon"), t.nav.marathon],
      ],
    ],
    [
      fr ? "Participer" : "Take part",
      [
        [`${L("cantine")}#reservation`, fr ? "Réserver la cantine" : "Book the canteen"],
        [`${L("marathon")}#inscription`, fr ? "S'inscrire au Marathon" : "Register for the Marathon"],
        [L("dons"), t.nav.dons],
        [`/${lang}#actualites`, fr ? "Actualités" : "News"],
      ],
    ],
  ];
  return (
    <footer className="border-t border-trait bg-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
        <div data-reveal>
          <div className="flex items-center gap-3">
            <Image src="/blason.png" alt="" width={40} height={48} className="h-12 w-auto" style={{ width: "auto" }} />
            <span className="font-serif text-lg font-semibold leading-tight text-encre">
              Oblats de Saint
              <br />
              François de Sales
            </span>
          </div>
          <p className="mt-4 font-serif text-lg italic text-or-fonce">Vive + Jésus</p>
          <div className="mt-5">
            <Reseaux lang={lang} />
          </div>
        </div>
        {colonnes.map(([titre, liens], i) => (
          <div key={titre} data-reveal style={{ "--d": `${(i + 1) * 100}ms` } as React.CSSProperties}>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-encre">{titre}</p>
            <ul className="mt-4 space-y-3 text-[15px]">
              {liens.map(([href, l]) => (
                <li key={href}>
                  <Link href={href} className="text-gris transition-colors hover:text-or-fonce">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div data-reveal style={{ "--d": "300ms" } as React.CSSProperties}>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-encre">{fr ? "Nous joindre" : "Contact us"}</p>
          <ul className="mt-4 space-y-3 text-[15px] text-gris">
            {tr(site.adresse, lang) && <li>{tr(site.adresse, lang)}</li>}
            {s(site, "email") && (
              <li>
                <a href={`mailto:${s(site, "email")}`} className="hover:text-or-fonce">
                  {s(site, "email")}
                </a>
              </li>
            )}
            {s(site, "telephone") && <li>{s(site, "telephone")}</li>}
            <li>
              <Link href={L("contact")} className="hover:text-or-fonce">
                {t.nav.contact}
              </Link>
            </li>
            <li>
              <Link href={L("admin")} className="hover:text-or-fonce">
                {t.nav.admin}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-trait">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-sm text-gris-clair md:flex-row md:justify-between">
          <p>© OSFS – {fr ? "Province France-Afrique de l'Ouest, Entité Bénin" : "France-West Africa Province, Benin entity"}</p>
          <p className="flex gap-5">
            <Link href={L("mentions-legales")} className="hover:text-or-fonce">
              {t.footer.legal}
            </Link>
            <Link href={L("confidentialite")} className="hover:text-or-fonce">
              {t.footer.privacy}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
