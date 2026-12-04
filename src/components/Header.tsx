import { dict } from "@/lib/dict";
import type { Locale } from "@/lib/i18n";
import HeaderShell from "./HeaderShell";

export default function Header({ lang }: { lang: Locale }) {
  const t = dict[lang];
  const fr = lang === "fr";
  const L = (p: string) => `/${lang}${p}`;
  const liens = [
    { href: L(""), label: fr ? "Accueil" : "Home" },
    {
      href: L("/congregation"),
      label: t.nav.congregation,
      enfants: [
        { href: L("/congregation"), label: fr ? "Qui sommes-nous ?" : "Who are we?" },
        { href: L("/congregation#histoire"), label: fr ? "Fondation et histoire" : "Foundation and history" },
        { href: L("/congregation#charisme"), label: fr ? "Charisme et spiritualité" : "Charism and spirituality" },
        { href: L("/congregation#leadership"), label: "Leadership" },
        { href: L("/congregation#communautes"), label: fr ? "Communautés et missions" : "Communities and missions" },
        { href: L("/congregation/formation"), label: t.nav.formation },
        { href: L("/congregation#oeuvres"), label: fr ? "Œuvres" : "Works" },
      ],
    },
    { href: L("/ecole"), label: t.nav.ecole },
    { href: L("/cantine"), label: fr ? "Cantine" : "Canteen" },
    { href: L("/marathon"), label: "Marathon" },
    { href: L("/#actualites"), label: fr ? "Actualités" : "News" },
    { href: L("/contact"), label: t.nav.contact },
  ];
  return <HeaderShell lang={lang} liens={liens} don={t.nav.dons} sousTitre={t.siteName} />;
}
