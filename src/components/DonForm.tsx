"use client";

import { useState } from "react";

type Labels = {
  destination: string;
  montant: string;
  autre: string;
  prenom: string;
  nom: string;
  email: string;
  consent: string;
  payer: string;
  attente: string;
  enregistre: string;
  erreur: string;
};

export default function DonForm({
  lang,
  destinations,
  montants,
  l,
}: {
  lang: string;
  destinations: { id: string; nom: string; texte: string }[];
  montants: number[];
  l: Labels;
}) {
  const [montant, setMontant] = useState<string>(montants[0] ? String(montants[0]) : "");
  const [etat, setEtat] = useState<"idle" | "envoi" | "enregistre" | "erreur">("idle");
  const [message, setMessage] = useState("");
  const fmt = (n: number) => n.toLocaleString(lang === "fr" ? "fr-FR" : "en-GB");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEtat("envoi");
    const d = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/don", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...d, montant, lang, consent: d.consent === "on" }),
      });
      const j = await res.json().catch(() => ({}));
      if (j.ok && j.url) {
        window.location.assign(j.url);
        return;
      }
      if (j.ok) return setEtat("enregistre");
      setMessage(typeof j.message === "string" ? j.message : "");
      setEtat("erreur");
    } catch {
      setEtat("erreur");
    }
  }

  if (etat === "enregistre") {
    return (
      <p role="status" className="rounded-md border border-or bg-or-soft px-4 py-4">
        {l.enregistre}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <fieldset>
        <legend className="text-sm font-medium">{l.destination}</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          {destinations.map((d, i) => (
            <label key={d.id} className="flex cursor-pointer gap-3 rounded-md border border-trait p-4 has-[:checked]:border-bordeaux">
              <input type="radio" name="destination" value={d.id} defaultChecked={i === 0} required className="mt-1" />
              <span>
                <span className="block font-semibold">{d.nom}</span>
                {d.texte && <span className="block text-sm text-gris">{d.texte}</span>}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-sm font-medium">{l.montant}</legend>
        {montants.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {montants.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMontant(String(m))}
                aria-pressed={montant === String(m)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold ${montant === String(m) ? "border-bordeaux bg-bordeaux text-white" : "border-trait"}`}
              >
                {fmt(m)} FCFA
              </button>
            ))}
          </div>
        )}
        <label className="mt-3 block max-w-xs text-sm">
          {l.autre}
          <span className="mt-1 flex items-center gap-2">
            <input type="number" min={100} step={1} required value={montant} onChange={(e) => setMontant(e.target.value)} className="champ" inputMode="numeric" />
            <span className="text-gris">FCFA</span>
          </span>
        </label>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">
          {l.prenom} <span className="text-bordeaux">*</span>
          <input name="prenom" required autoComplete="given-name" className="champ mt-1" />
        </label>
        <label className="text-sm font-medium">
          {l.nom} <span className="text-bordeaux">*</span>
          <input name="nom" required autoComplete="family-name" className="champ mt-1" />
        </label>
        <label className="text-sm font-medium sm:col-span-2">
          {l.email} <span className="text-bordeaux">*</span>
          <input name="email" type="email" required autoComplete="email" className="champ mt-1" />
        </label>
      </div>

      <label className="flex items-start gap-2 text-sm">
        <input type="checkbox" name="consent" required className="mt-1" />
        <span>{l.consent}</span>
      </label>

      <div>
        <button disabled={etat === "envoi"} className="rounded-md bg-bordeaux px-6 py-3 font-semibold text-white hover:bg-bordeaux-deep disabled:opacity-60">
          {etat === "envoi" ? l.attente : l.payer}
        </button>
        {etat === "erreur" && (
          <p role="alert" className="mt-3 text-sm text-red-700">
            {message || l.erreur}
          </p>
        )}
      </div>
    </form>
  );
}
