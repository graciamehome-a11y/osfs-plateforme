"use client";

import { useState } from "react";

export type Lieu = {
  id: string;
  type: string;
  typeLabel: string;
  nom: string;
  ville: string;
  horaires: string;
  contact: string;
  lat: number | null;
  lng: number | null;
};

const vueGenerale = "1.45%2C9.15%2C2.85%2C9.75";

function carte(l: Lieu | undefined) {
  if (!l || l.lat === null || l.lng === null) return `https://www.openstreetmap.org/export/embed.html?bbox=${vueGenerale}&layer=mapnik&marker=9.3400%2C2.6278`;
  const d = 0.03;
  const bbox = [l.lng - d, l.lat - d * 0.6, l.lng + d, l.lat + d * 0.6].map((n) => n.toFixed(4)).join("%2C");
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${l.lat}%2C${l.lng}`;
}

// Liste filtrable des communautés et paroisses ; un clic sur un lieu le montre sur la carte.
export default function Communautes({
  lieux,
  filtres,
  todo,
  l,
}: {
  lieux: Lieu[];
  filtres: [string, string][];
  todo: string;
  l: { horaires: string; contact: string; voir: string; approx: string; sansPosition: string; carte: string; tout: string };
}) {
  const [f, setF] = useState("tous");
  const [choix, setChoix] = useState<string | null>(null);
  const vis = lieux.filter((x) => f === "tous" || x.type === f);
  const sel = lieux.find((x) => x.id === choix);
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
      <div>
        <div className="flex flex-wrap gap-2">
          {filtres.map(([k, lab]) => (
            <button
              key={k}
              type="button"
              onClick={() => setF(k)}
              aria-pressed={f === k}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all duration-300 ${
                f === k ? "bg-encre text-white shadow" : "border border-trait text-encre hover:border-or hover:text-or-fonce"
              }`}
            >
              {lab}
            </button>
          ))}
        </div>
        <ul className="mt-6 space-y-3">
          {vis.map((x, i) => {
            const actif = x.id === choix;
            const pos = x.lat !== null && x.lng !== null;
            return (
              <li key={`${f}-${x.id}`} className="fondu" style={{ "--d": `${i * 60}ms` } as React.CSSProperties}>
                <button
                  type="button"
                  onClick={() => setChoix(actif ? null : x.id)}
                  aria-pressed={actif}
                  className={`w-full rounded-lg border p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${
                    actif ? "border-or bg-or-pale/40 shadow-md" : "border-trait hover:border-or/40"
                  }`}
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-gris">
                    {x.typeLabel} · {x.ville}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-encre">{x.nom}</h3>
                  <p className="mt-2 text-sm text-gris-clair">
                    {l.horaires} : {x.horaires || todo} · {l.contact} : {x.contact || todo}
                  </p>
                  <p className="mt-3 text-sm font-semibold text-or-fonce">{pos ? `${l.voir} →` : l.sansPosition}</p>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="h-[420px] overflow-hidden rounded-xl border border-trait shadow-sm lg:h-[560px]">
          <iframe key={sel?.id ?? "tout"} title={l.carte} src={carte(sel)} className="fondu h-full w-full" loading="lazy" />
        </div>
        <p className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-gris">
          <span>{sel ? `${sel.nom} · ${l.approx}` : l.carte}</span>
          {sel && (
            <button type="button" onClick={() => setChoix(null)} className="font-semibold text-or-fonce hover:underline">
              {l.tout}
            </button>
          )}
        </p>
      </div>
    </div>
  );
}
