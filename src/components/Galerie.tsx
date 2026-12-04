"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";

// Mosaïque de photos ; un clic agrandit la photo, flèches et Échap pour naviguer.
export default function Galerie({ photos, l }: { photos: { url: string; legende: string }[]; l: { fermer: string; prec: string; suiv: string } }) {
  const [i, setI] = useState<number | null>(null);
  const n = photos.length;

  useEffect(() => {
    if (i === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setI(null);
      if (e.key === "ArrowRight") setI((x) => (x === null ? x : (x + 1) % n));
      if (e.key === "ArrowLeft") setI((x) => (x === null ? x : (x - 1 + n) % n));
    };
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [i, n]);

  return (
    <>
      <ul className="grid auto-rows-[200px] grid-cols-2 gap-3 md:auto-rows-[240px] md:grid-cols-4">
        {photos.map((p, k) => (
          <li
            key={p.url}
            data-reveal="zoom"
            style={{ "--d": `${(k % 4) * 90}ms` } as React.CSSProperties}
            className={k === 0 ? "col-span-2 row-span-2" : k >= 3 ? "md:col-span-2" : ""}
          >
            <button type="button" onClick={() => setI(k)} className="carte-photo group relative block h-full w-full overflow-hidden rounded-lg">
              <img src={p.url} alt={p.legende} loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
              <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/80 to-transparent p-4 text-left text-sm text-white transition-transform duration-500 group-hover:translate-y-0">
                {p.legende}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {i !== null && (
        <div role="dialog" aria-modal="true" aria-label={photos[i].legende} className="fondu fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4" onClick={() => setI(null)}>
          <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img src={photos[i].url} alt={photos[i].legende} referrerPolicy="no-referrer" className="max-h-[80vh] w-auto rounded-lg object-contain" />
            <figcaption className="mt-3 text-center text-white/85">
              {photos[i].legende} <span className="text-white/50">· {i + 1}/{n}</span>
            </figcaption>
          </figure>
          {[
            [l.prec, "‹", "left-3", -1],
            [l.suiv, "›", "right-3", 1],
          ].map(([lab, sym, pos, d]) => (
            <button
              key={String(lab)}
              type="button"
              aria-label={String(lab)}
              onClick={(e) => {
                e.stopPropagation();
                setI((i + Number(d) + n) % n);
              }}
              className={`absolute ${pos} top-1/2 h-12 w-12 -translate-y-1/2 rounded-full bg-white/15 text-3xl text-white transition-colors hover:bg-white/30`}
            >
              {sym}
            </button>
          ))}
          <button type="button" aria-label={l.fermer} onClick={() => setI(null)} className="absolute right-4 top-4 h-11 w-11 rounded-full bg-white/15 text-2xl text-white hover:bg-white/30">
            ×
          </button>
        </div>
      )}
    </>
  );
}
