import type { Locale } from "./i18n";

const fr = {
  siteName: "Oblats de Saint François de Sales",
  siteShort: "OSFS",
  tagline: "Vivre et annoncer l'Évangile dans l'esprit de Saint François de Sales",
  nav: {
    congregation: "Congrégation",
    formation: "Formation",
    ecole: "École",
    cantine: "Grande Cantine",
    marathon: "Marathon salésien",
    dons: "Faire un don",
    contact: "Contact",
    admin: "Administration",
  },
  home: {
    heroCta1: "Découvrir les OSFS",
    heroCta2: "Faire un don",
    spacesTitle: "Nos espaces",
    newsTitle: "Actualités",
    newsAll: "Toutes les actualités",
    featured: "À la une",
    readMore: "Lire la suite",
    agendaTitle: "Agenda",
    soon: "À venir",
    open: "Ouvrir",
    spaces: {
      congregation: "Identité, spiritualité, missions et œuvres des OSFS.",
      formation: "Les étapes de la formation religieuse et le contact du maître de vocation.",
      ecole: "Complexe scolaire Saint François de Sales, Salésianum de Baka et Lycée technique et professionnel SFS.",
      cantine: "Réceptions, location de la Grande Cantine et menus pour les parents.",
      marathon: "Éditions, informations officielles, inscription et paiement en ligne.",
      dons: "Soutenir les œuvres de la Congrégation, l'école ou la cantine.",
    },
    entityLabel: {
      congregation: "Congrégation",
      formation: "Formation",
      ecole: "École",
      cantine: "Cantine",
      marathon: "Marathon",
    },
  },
  footer: {
    legal: "Mentions légales",
    privacy: "Politique de confidentialité",
    intl: "Site international des OSFS",
    rights: "Tous droits réservés.",
  },
  common: {
    send: "Envoyer",
    required: "Champs obligatoires",
    consent: "J'accepte que ces informations soient utilisées pour traiter ma demande.",
    toConfirm: "À confirmer avec l'institution",
    notConnected: "Ce formulaire n'est pas encore relié au paiement ni à l'envoi d'e-mails. Les modalités sont à valider avec l'institution.",
    thanks: "Demande enregistrée. Vous recevrez une confirmation par e-mail une fois le service ouvert.",
  },
};

type Dict = typeof fr;

const en: Dict = {
  siteName: "Oblates of St Francis de Sales",
  siteShort: "OSFS",
  tagline: "Living and proclaiming the Gospel in the spirit of Saint Francis de Sales",
  nav: {
    congregation: "Congregation",
    formation: "Formation",
    ecole: "School",
    cantine: "Grande Cantine",
    marathon: "Salesian Marathon",
    dons: "Donate",
    contact: "Contact",
    admin: "Administration",
  },
  home: {
    heroCta1: "Discover the OSFS",
    heroCta2: "Donate",
    spacesTitle: "Our spaces",
    newsTitle: "News",
    newsAll: "All news",
    featured: "Featured",
    readMore: "Read more",
    agendaTitle: "Agenda",
    soon: "Coming soon",
    open: "Open",
    spaces: {
      congregation: "Identity, spirituality, missions and works of the OSFS.",
      formation: "The stages of religious formation and how to contact the vocation director.",
      ecole: "Saint François de Sales school complex, Salésianum de Baka and the SFS technical and vocational high school.",
      cantine: "Receptions, hall rental at the Grande Cantine and menus for parents.",
      marathon: "Editions, official information, online registration and payment.",
      dons: "Support the works of the Congregation, the school or the canteen.",
    },
    entityLabel: {
      congregation: "Congregation",
      formation: "Formation",
      ecole: "School",
      cantine: "Canteen",
      marathon: "Marathon",
    },
  },
  footer: {
    legal: "Legal notice",
    privacy: "Privacy policy",
    intl: "International OSFS website",
    rights: "All rights reserved.",
  },
  common: {
    send: "Send",
    required: "Required fields",
    consent: "I agree that this information may be used to process my request.",
    toConfirm: "To be confirmed with the institution",
    notConnected: "This form is not yet connected to payment or email sending. Terms are to be validated with the institution.",
    thanks: "Request recorded. You will receive an email confirmation once the service opens.",
  },
};

export const dict = { fr, en } satisfies Record<Locale, Dict>;
export type { Dict };
