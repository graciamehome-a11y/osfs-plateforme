// Schéma du contenu modifiable depuis l'administration.
// Chaque section du site décrit ses champs ; l'éditeur d'administration et la
// validation côté serveur sont générés à partir de ces définitions.

export type FieldType =
  | "i18n" // texte court bilingue
  | "i18n-long" // texte long bilingue (paragraphes séparés par une ligne vide)
  | "text"
  | "url"
  | "email"
  | "date"
  | "number"
  | "bool"
  | "select";

export type Field = {
  key: string;
  label: string;
  type: FieldType;
  help?: string;
  options?: { value: string; label: string }[];
};

export type ListDef = {
  key: string;
  label: string;
  item: string; // libellé d'un élément, ex. « Actualité »
  titleKey: string; // champ affiché dans le résumé de l'élément
  fields: Field[];
};

export type SectionDef = {
  id: string;
  label: string;
  description: string;
  fields: Field[];
  lists: ListDef[];
};

export type I18n = { fr: string; en: string };
export type Item = Record<string, unknown> & { id: string };
export type SectionData = Record<string, unknown>;
export type Content = Record<string, SectionData>;

const entites = [
  { value: "congregation", label: "Congrégation" },
  { value: "formation", label: "Formation" },
  { value: "ecole", label: "École" },
  { value: "cantine", label: "Cantine" },
  { value: "marathon", label: "Marathon" },
];

const intro: Field = { key: "intro", label: "Introduction", type: "i18n-long" };

export const sections: SectionDef[] = [
  {
    id: "site",
    label: "Paramètres du site",
    description: "Réseaux sociaux, coordonnées générales et phrase d'accroche.",
    fields: [
      { key: "tagline", label: "Phrase d'accroche", type: "i18n" },
      { key: "intro", label: "Présentation sur l'accueil", type: "i18n-long" },
      { key: "email", label: "E-mail de contact", type: "email" },
      { key: "adresse", label: "Adresse postale", type: "i18n" },
      { key: "telephone", label: "Téléphone", type: "text" },
      { key: "intl", label: "Site international des OSFS", type: "url" },
    ],
    lists: [
      {
        key: "reseaux",
        label: "Réseaux sociaux",
        item: "Réseau",
        titleKey: "nom",
        fields: [
          { key: "nom", label: "Nom (Facebook, TikTok, YouTube…)", type: "text" },
          { key: "url", label: "Adresse de la page", type: "url", help: "Laisser vide pour masquer le réseau." },
        ],
      },
      {
        key: "pensees",
        label: "Pensées salésiennes (défilent sur l'accueil)",
        item: "Pensée",
        titleKey: "texte",
        fields: [
          { key: "texte", label: "Pensée", type: "i18n" },
          { key: "auteur", label: "Auteur", type: "text" },
        ],
      },
    ],
  },
  {
    id: "actualites",
    label: "Actualités",
    description: "Actualités affichées sur l'accueil. Une actualité « À la une » est mise en avant en haut de l'accueil.",
    fields: [],
    lists: [
      {
        key: "items",
        label: "Actualités",
        item: "Actualité",
        titleKey: "titre",
        fields: [
          { key: "titre", label: "Titre", type: "i18n" },
          { key: "date", label: "Date", type: "date" },
          { key: "entite", label: "Rubrique", type: "select", options: entites },
          { key: "texte", label: "Texte", type: "i18n-long" },
          { key: "lien", label: "Lien (facultatif)", type: "url" },
          { key: "photo", label: "Photo (adresse de l'image)", type: "url", help: "Ex. /photos/mon-image.jpg ou une adresse https." },
          { key: "une", label: "À la une", type: "bool", help: "Une seule actualité à la une : la plus récente cochée est affichée." },
          { key: "publie", label: "Publiée", type: "bool" },
        ],
      },
    ],
  },
  {
    id: "congregation",
    label: "Congrégation",
    description: "Présentation, histoire et dates clés, spiritualité, charisme, leadership, communautés (avec carte), œuvres, célébrations, photos et fiches des membres.",
    fields: [
      intro,
      { key: "histoire", label: "Fondation et histoire", type: "i18n-long" },
      { key: "spiritualite", label: "Spiritualité", type: "i18n-long" },
      { key: "charisme", label: "Charisme", type: "i18n-long" },
      { key: "activites", label: "Activités et œuvres", type: "i18n-long" },
      { key: "leadership", label: "Responsables", type: "i18n-long" },
      { key: "coordonnees", label: "Coordonnées", type: "i18n-long" },
    ],
    lists: [
      {
        key: "communautes",
        label: "Communautés et paroisses",
        item: "Communauté ou paroisse",
        titleKey: "nom",
        fields: [
          { key: "nom", label: "Nom", type: "i18n" },
          {
            key: "type",
            label: "Type",
            type: "select",
            options: [
              { value: "communaute", label: "Communauté" },
              { value: "paroisse", label: "Paroisse" },
              { value: "formation", label: "Maison de formation" },
              { value: "aumonerie", label: "Aumônerie" },
              { value: "oeuvre", label: "Œuvre" },
            ],
          },
          { key: "ville", label: "Ville", type: "text" },
          { key: "pays", label: "Pays", type: "i18n" },
          { key: "description", label: "Présentation", type: "i18n-long" },
          { key: "horaires", label: "Horaires (messes, accueil)", type: "i18n-long" },
          { key: "contact", label: "Contact", type: "text" },
          { key: "lat", label: "Latitude (carte)", type: "text", help: "Ex. 9.3220. Trouver le point sur openstreetmap.org, clic droit > Afficher l'adresse." },
          { key: "lng", label: "Longitude (carte)", type: "text", help: "Ex. 2.6140." },
        ],
      },
      {
        key: "celebrations",
        label: "Calendrier des célébrations",
        item: "Célébration",
        titleKey: "titre",
        fields: [
          { key: "titre", label: "Célébration", type: "i18n" },
          { key: "date", label: "Date", type: "date" },
          { key: "heure", label: "Heure", type: "text" },
          { key: "lieu", label: "Lieu", type: "i18n" },
        ],
      },
      {
        key: "jalons",
        label: "Fondation et histoire : dates clés",
        item: "Date clé",
        titleKey: "annee",
        fields: [
          { key: "annee", label: "Année", type: "text" },
          { key: "texte", label: "Événement", type: "i18n" },
        ],
      },
      {
        key: "responsables",
        label: "Leadership : responsables",
        item: "Responsable",
        titleKey: "nom",
        fields: [
          { key: "nom", label: "Nom", type: "text" },
          { key: "fonction", label: "Fonction", type: "i18n" },
          { key: "photo", label: "Photo (adresse de l'image)", type: "url" },
        ],
      },
      {
        key: "galerie",
        label: "Photographies",
        item: "Photo",
        titleKey: "legende",
        fields: [
          { key: "url", label: "Adresse de l'image", type: "url" },
          { key: "legende", label: "Légende", type: "i18n" },
        ],
      },
      {
        key: "membres",
        label: "Membres : fiches d'identification (célébret)",
        item: "Membre",
        titleKey: "nom",
        fields: [
          { key: "nom", label: "Nom", type: "text" },
          { key: "fonction", label: "Fonction ou statut", type: "i18n" },
          { key: "communaute", label: "Communauté", type: "text" },
          { key: "photo", label: "Photo (adresse de l'image)", type: "url" },
          { key: "celebret", label: "Célébret : référence ou validité", type: "text", help: "Forme exacte à confirmer avec la Congrégation." },
          { key: "publie", label: "Fiche publiée", type: "bool" },
        ],
      },
    ],
  },
  {
    id: "formation",
    label: "Formation",
    description: "Les étapes de la formation religieuse et le bloc « Maître de vocation ».",
    fields: [
      intro,
      { key: "vocation_nom", label: "Maître de vocation : nom", type: "text" },
      { key: "vocation_contact", label: "Maître de vocation : téléphone / e-mail", type: "text" },
      { key: "vocation_lieu", label: "Maître de vocation : lieu de réception", type: "i18n" },
      { key: "vocation_jours", label: "Maître de vocation : jours de réception", type: "i18n" },
      { key: "vocation_heures", label: "Maître de vocation : heures de réception", type: "i18n" },
      { key: "vocation_texte", label: "Maître de vocation : message aux jeunes", type: "i18n-long" },
    ],
    lists: [
      {
        key: "etapes",
        label: "Étapes de la formation",
        item: "Étape",
        titleKey: "titre",
        fields: [
          { key: "titre", label: "Nom de l'étape", type: "i18n" },
          { key: "quoi", label: "Ce que c'est", type: "i18n-long" },
          { key: "but", label: "Le but", type: "i18n-long" },
          { key: "duree", label: "Durée", type: "i18n" },
          { key: "lieu", label: "Lieu", type: "i18n" },
          { key: "maitre", label: "Maître responsable", type: "text" },
          { key: "quotidien", label: "Le quotidien des formés", type: "i18n-long" },
        ],
      },
    ],
  },
  {
    id: "ecole",
    label: "École",
    description: "Établissements, filières et formations, calendrier scolaire et projets.",
    fields: [intro],
    lists: [
      {
        key: "etablissements",
        label: "Établissements",
        item: "Établissement",
        titleKey: "nom",
        fields: [
          { key: "nom", label: "Nom", type: "i18n" },
          {
            key: "statut",
            label: "Statut",
            type: "select",
            options: [
              { value: "ouvert", label: "Ouvert" },
              { value: "projet", label: "En projet" },
            ],
          },
          { key: "lieu", label: "Lieu", type: "i18n" },
          { key: "presentation", label: "Présentation", type: "i18n-long" },
          { key: "filieres", label: "Filières et formations", type: "i18n-long", help: "Une filière par paragraphe." },
          { key: "admission", label: "Admission et frais", type: "i18n-long" },
          { key: "contact", label: "Contact", type: "text" },
          { key: "photo", label: "Photo (adresse de l'image)", type: "url" },
        ],
      },
      {
        key: "calendrier",
        label: "Calendrier scolaire",
        item: "Date",
        titleKey: "libelle",
        fields: [
          { key: "libelle", label: "Événement", type: "i18n" },
          { key: "debut", label: "Date (ou début)", type: "date" },
          { key: "fin", label: "Fin (facultatif)", type: "date" },
        ],
      },
      {
        key: "projets",
        label: "Projets",
        item: "Projet",
        titleKey: "titre",
        fields: [
          { key: "titre", label: "Titre", type: "i18n" },
          {
            key: "statut",
            label: "Avancement",
            type: "select",
            options: [
              { value: "annonce", label: "Annoncé" },
              { value: "en_cours", label: "En cours" },
              { value: "realise", label: "Réalisé" },
            ],
          },
          { key: "texte", label: "Description", type: "i18n-long" },
          { key: "photo", label: "Photo (adresse de l'image)", type: "url" },
        ],
      },
    ],
  },
  {
    id: "cantine",
    label: "Cantine",
    description: "Présentation, règles d'usage, espaces et tarifs, calendrier de disponibilité. Les demandes de réservation se suivent dans « Demandes reçues ».",
    fields: [
      { key: "presentation", label: "Présentation", type: "i18n-long" },
      { key: "espaces", label: "Espaces, capacité et tarifs", type: "i18n-long" },
      { key: "menus", label: "Menus de la semaine (année scolaire)", type: "i18n-long" },
      { key: "rentree", label: "Année scolaire : rentrée", type: "date", help: "Les jours de cours, la cantine sert les élèves et n'est pas louée." },
      { key: "fin", label: "Année scolaire : fin des cours", type: "date" },
      { key: "dates_validees", label: "Dates du calendrier validées", type: "bool", help: "Tant que la case n'est pas cochée, un avertissement « dates à confirmer » s'affiche sous le calendrier." },
    ],
    lists: [
      {
        key: "regles",
        label: "Règles d'usage",
        item: "Règle",
        titleKey: "texte",
        fields: [{ key: "texte", label: "Règle", type: "i18n" }],
      },
      {
        key: "vacances",
        label: "Vacances scolaires",
        item: "Période",
        titleKey: "libelle",
        fields: [
          { key: "libelle", label: "Nom", type: "i18n" },
          { key: "debut", label: "Début", type: "date" },
          { key: "fin", label: "Fin", type: "date" },
        ],
      },
      {
        key: "feries",
        label: "Jours fériés",
        item: "Jour férié",
        titleKey: "libelle",
        fields: [
          { key: "libelle", label: "Nom", type: "i18n" },
          { key: "date", label: "Date", type: "date" },
        ],
      },
      {
        key: "bloquees",
        label: "Dates indisponibles (hors réservations du site)",
        item: "Date",
        titleKey: "date",
        fields: [
          { key: "date", label: "Date", type: "date" },
          { key: "motif", label: "Motif (interne)", type: "text" },
        ],
      },
    ],
  },
  {
    id: "marathon",
    label: "Marathon salésien",
    description: "Présentation, prochaine édition, éditions passées, courses, règlement, inscriptions, sponsors et partenaires.",
    fields: [
      { key: "presentation", label: "Présentation", type: "i18n-long" },
      { key: "prochaine_titre", label: "Prochaine édition : nom", type: "i18n", help: "Ex. : 19e édition" },
      { key: "prochaine_date", label: "Prochaine édition : date", type: "date" },
      { key: "lieu", label: "Lieu de départ", type: "i18n" },
      { key: "inscriptions_ouvertes", label: "Inscriptions ouvertes", type: "bool" },
      { key: "inscriptions", label: "Informations sur l'inscription", type: "i18n-long", help: "Pièces à fournir, retrait des dossards, paiement…" },
      { key: "contact", label: "Contact de l'organisation", type: "text" },
    ],
    lists: [
      {
        key: "chiffres",
        label: "Chiffres clés",
        item: "Chiffre",
        titleKey: "valeur",
        fields: [
          { key: "valeur", label: "Valeur", type: "text" },
          { key: "libelle", label: "Libellé", type: "i18n" },
        ],
      },
      {
        key: "courses",
        label: "Courses",
        item: "Course",
        titleKey: "distance",
        fields: [
          { key: "distance", label: "Distance (ex. 21,1 km)", type: "text" },
          { key: "nom", label: "Nom", type: "i18n" },
          { key: "prix_benin", label: "Tarif Bénin (FCFA)", type: "number" },
          { key: "prix_ext", label: "Tarif hors Bénin (FCFA)", type: "number" },
          { key: "depart", label: "Heure de départ", type: "text" },
          { key: "details", label: "Détails (âge, parcours, catégories…)", type: "i18n-long" },
        ],
      },
      {
        key: "regles",
        label: "Règlement",
        item: "Règle",
        titleKey: "texte",
        fields: [{ key: "texte", label: "Règle", type: "i18n" }],
      },
      {
        key: "editions",
        label: "Éditions passées",
        item: "Édition",
        titleKey: "titre",
        fields: [
          { key: "titre", label: "Nom (ex. 16e édition)", type: "i18n" },
          { key: "date", label: "Date", type: "date" },
          { key: "annee", label: "Année (si la date exacte est inconnue)", type: "text" },
          { key: "texte", label: "Résumé", type: "i18n-long" },
          { key: "lien", label: "Lien (résultats, photos)", type: "url" },
        ],
      },
      {
        key: "sponsors",
        label: "Sponsors et partenaires",
        item: "Partenaire",
        titleKey: "nom",
        fields: [
          { key: "nom", label: "Nom", type: "text" },
          { key: "niveau", label: "Rôle (ex. Sponsor officiel 2023)", type: "i18n" },
          { key: "url", label: "Site web", type: "url" },
          { key: "logo", label: "Logo (adresse de l'image)", type: "url", help: "Ex. /photos/logo-partenaire.png ou une adresse https." },
        ],
      },
    ],
  },
  {
    id: "dons",
    label: "Faire un don",
    description: "Texte de la page de don, destinations, montants proposés et moyens de paiement affichés.",
    fields: [
      intro,
      { key: "montants", label: "Montants proposés (FCFA)", type: "text", help: "Séparés par des virgules, ex. 5000, 10000, 25000. Laisser vide pour un montant libre uniquement." },
      { key: "autres", label: "Autres façons de donner (virement, sur place…)", type: "i18n-long" },
      { key: "recu", label: "Reçu et utilisation des dons", type: "i18n-long" },
    ],
    lists: [
      {
        key: "destinations",
        label: "Destinations du don",
        item: "Destination",
        titleKey: "nom",
        fields: [
          { key: "nom", label: "Nom", type: "i18n" },
          { key: "texte", label: "Description courte", type: "i18n" },
        ],
      },
      {
        key: "moyens",
        label: "Moyens de paiement affichés",
        item: "Moyen",
        titleKey: "nom",
        fields: [
          { key: "nom", label: "Nom", type: "text" },
          { key: "texte", label: "Précision", type: "i18n" },
        ],
      },
    ],
  },
  {
    id: "legal",
    label: "Mentions légales et confidentialité",
    description: "Textes des pages Mentions légales et Politique de confidentialité.",
    fields: [
      { key: "mentions", label: "Mentions légales", type: "i18n-long" },
      { key: "confidentialite", label: "Politique de confidentialité", type: "i18n-long" },
      { key: "maj", label: "Date de mise à jour", type: "date" },
    ],
    lists: [],
  },
];

export const sectionById = (id: string) => sections.find((s) => s.id === id);

export { intro, entites };
