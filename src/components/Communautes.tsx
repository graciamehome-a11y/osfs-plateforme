"use client";

import { useState } from "react";

export type Lieu = { id: string; type: string; typeLabel: string; nom: string; ville: string; horaires: string; contact: string };

// Liste filtrable des communautés et paroisses.
export default function Communautes({ lieux, filtres, todo, l }: { lieux: Lieu[]; filtres: [string, string][]; todo: string; l: { horaires: string; contact: string } }) {
  const [f, setF] = useState("tous");
  const vis = lieux.filter((x) => f === "tous" || x.type === f);
  return (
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
        {vis.map((x, i) => (
          <li
            key={`${f}-${x.id}`}
            className="fondu rounded-lg border border-trait p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-or/40 hover:shadow-md"
            style={{ "--d": `${i * 60}ms` } as React.CSSProperties}
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-gris">
              {x.typeLabel} · {x.ville}
            </p>
            <h3 className="mt-1 text-xl font-semibold text-encre">{x.nom}</h3>
            <p className="mt-2 text-sm text-gris-clair">
              {l.horaires} : {x.horaires || todo} · {l.contact} : {x.contact || todo}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
