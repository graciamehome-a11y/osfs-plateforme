import type { Locale } from "./i18n";

type Texte = Record<Locale, string>;

// Rubriques de l'espace Congrégation. Le texte de chacune se modifie dans
// Administration > Congrégation (champ du même nom).
export const rubriques: { slug: string; titre: Texte }[] = [
  { slug: "histoire", titre: { fr: "Fondation et histoire", en: "Foundation and history" } },
  { slug: "spiritualite", titre: { fr: "Spiritualité", en: "Spirituality" } },
  { slug: "charisme", titre: { fr: "Charisme", en: "Charism" } },
  { slug: "activites", titre: { fr: "Activités et œuvres", en: "Activities and works" } },
  { slug: "communautes", titre: { fr: "Communautés et paroisses", en: "Communities and parishes" } },
  { slug: "leadership", titre: { fr: "Responsables", en: "Leadership" } },
  { slug: "coordonnees", titre: { fr: "Coordonnées", en: "Contact details" } },
];

export const typesCommunaute: Record<string, Texte> = {
  communaute: { fr: "Communauté", en: "Community" },
  paroisse: { fr: "Paroisse", en: "Parish" },
  formation: { fr: "Maison de formation", en: "Formation house" },
  aumonerie: { fr: "Aumônerie", en: "Chaplaincy" },
  oeuvre: { fr: "Œuvre", en: "Work" },
};
