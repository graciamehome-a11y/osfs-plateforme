"use client";

import { useEffect, useState } from "react";
import { statutDuJour, type CalConfig } from "@/lib/calendrier";

type L = { months: string[]; days: string[]; free: string; school: string; booked: string; prev: string; next: string };

const iso = (y: number, m: number, d: number) => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

export default function CalendrierCantine({ l, cfg }: { l: L; cfg: CalConfig }) {
  const depart = cfg.rentree || "2026-09-01";
  const [cur, setCur] = useState({ y: Number(depart.slice(0, 4)), m: Number(depart.slice(5, 7)) - 1 });

  // Après chargement, on se place sur le mois en cours.
  useEffect(() => {
    const now = new Date();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCur({ y: now.getFullYear(), m: now.getMonth() });
  }, []);

  const first = new Date(cur.y, cur.m, 1);
  const offset = (first.getDay() + 6) % 7;
  const nb = new Date(cur.y, cur.m + 1, 0).getDate();
  const cells: (number | null)[] = [...Array(offset).fill(null), ...Array.from({ length: nb }, (_, i) => i + 1)];

  const go = (delta: number) => {
    const d = new Date(cur.y, cur.m + delta, 1);
    setCur({ y: d.getFullYear(), m: d.getMonth() });
  };

  const style = {
    libre: "bg-vert-pale text-vert border-[#b9dcc0] font-semibold cursor-pointer hover:scale-110 hover:bg-vert hover:text-white hover:shadow-md",
    cours: "bg-[#f3f5f8] text-[#a8b1bc] border-trait",
    reserve: "bg-[#fbe9e8] text-rouge border-[#f1c3c0]",
  } as const;

  // Une date libre cliquée est reportée dans le formulaire de réservation.
  const choisir = (date: string) => {
    const champ = document.querySelector<HTMLInputElement>('input[name="date"]');
    if (!champ) return;
    champ.value = date;
    champ.dispatchEvent(new Event("input", { bubbles: true }));
    champ.scrollIntoView({ behavior: "smooth", block: "center" });
    champ.focus({ preventScroll: true });
  };

  return (
    <div className="max-w-md rounded-xl border border-trait p-5">
      <div className="mb-3 flex items-center justify-between">
        <button type="button" onClick={() => go(-1)} aria-label={l.prev} className="rounded-full border border-trait px-3 py-1 transition hover:border-or hover:text-or-fonce">
          ‹
        </button>
        <strong className="font-serif text-lg" aria-live="polite">
          {l.months[cur.m]} {cur.y}
        </strong>
        <button type="button" onClick={() => go(1)} aria-label={l.next} className="rounded-full border border-trait px-3 py-1 transition hover:border-or hover:text-or-fonce">
          ›
        </button>
      </div>
      <div className="mb-1 grid grid-cols-7 gap-1 text-center text-xs text-gris">
        {l.days.map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((d, i) => {
          if (d === null) return <span key={`v${i}`} />;
          const st = statutDuJour(cfg, iso(cur.y, cur.m, d));
          return (
            <button
              type="button"
              key={d}
              disabled={st !== "libre"}
              onClick={() => choisir(iso(cur.y, cur.m, d))}
              title={st === "libre" ? l.free : st === "cours" ? l.school : l.booked}
              className={`grid h-10 place-items-center rounded-md border text-sm transition-all duration-200 ${style[st]}`}
            >
              {d}
            </button>
          );
        })}
      </div>
      <ul className="mt-4 flex flex-wrap gap-3 text-xs">
        <li>
          <span className="mr-1 inline-block h-3 w-3 rounded bg-vert-pale border border-[#b9dcc0]" />
          {l.free}
        </li>
        <li>
          <span className="mr-1 inline-block h-3 w-3 rounded bg-[#f3f5f8] border border-trait" />
          {l.school}
        </li>
        <li>
          <span className="mr-1 inline-block h-3 w-3 rounded bg-[#fbe9e8] border border-[#f1c3c0]" />
          {l.booked}
        </li>
      </ul>
    </div>
  );
}
