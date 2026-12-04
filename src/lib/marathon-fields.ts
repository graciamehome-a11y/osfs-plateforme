import type { Field } from "@/components/DemandeForm";
import type { Locale } from "./i18n";

const tailles = ["S", "M", "L", "XL", "XXL"].map((v) => ({ value: v, label: v }));

// Champs du formulaire d'inscription. Les courses proposées viennent de l'administration.
export function champsInscription(lang: Locale, courses: { value: string; label: string }[]): Field[] {
  const fr = lang === "fr";
  return [
    { name: "nom", label: fr ? "Nom" : "Last name", required: true },
    { name: "prenom", label: fr ? "Prénom" : "First name", required: true },
    { name: "naissance", label: fr ? "Date de naissance" : "Date of birth", type: "date", required: true },
    { name: "email", label: fr ? "E-mail" : "Email", type: "email", required: true },
    { name: "tel", label: fr ? "Téléphone" : "Phone", type: "tel", required: true },
    { name: "pays", label: fr ? "Pays" : "Country", required: true },
    { name: "urgence", label: fr ? "Personne à contacter en cas d'urgence" : "Emergency contact", required: true },
    { name: "distance", label: fr ? "Course choisie" : "Chosen race", type: "select", required: true, options: courses },
    { name: "tshirt", label: fr ? "Taille de t-shirt" : "T-shirt size", type: "select", options: tailles },
    { name: "regles", label: fr ? "J'ai lu le règlement et je m'engage à le respecter." : "I have read the rules and agree to follow them.", type: "checkbox", required: true },
  ];
}
