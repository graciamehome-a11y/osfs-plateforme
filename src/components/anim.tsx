"use client";

import { useEffect, useRef, useState } from "react";

// Pensées salésiennes qui défilent toutes les 6 secondes.
export function Pensees({ items, label }: { items: { texte: string; auteur: string }[]; label: string }) {
  const [i, setI] = useState(0);
  const [pause, setPause] = useState(false);
  useEffect(() => {
    if (pause || items.length < 2) return;
    const t = setInterval(() => setI((x) => (x + 1) % items.length), 6000);
    return () => clearInterval(t);
  }, [pause, items.length]);
  if (items.length === 0) return null;
  const go = (d: number) => setI((x) => (x + d + items.length) % items.length);
  return (
    <div className="text-center" onMouseEnter={() => setPause(true)} onMouseLeave={() => setPause(false)} aria-roledescription="carousel" aria-label={label}>
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-or-fonce">{label}</p>
      <div className="mt-6 flex items-center justify-center gap-4 md:gap-10">
        <button type="button" onClick={() => go(-1)} aria-label="Précédente" className="rounded-full p-2 text-3xl text-gris-clair transition hover:text-or-fonce">
          ‹
        </button>
        <div className="relative min-h-[150px] w-full max-w-3xl md:min-h-[130px]">
          {items.map((p, k) => (
            <figure
              key={k}
              aria-hidden={k !== i}
              className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-700 ${
                k === i ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
              }`}
            >
              <blockquote className="font-serif text-2xl italic leading-snug text-encre md:text-4xl">« {p.texte} »</blockquote>
              {p.auteur && <figcaption className="mt-4 text-sm text-gris">{p.auteur}</figcaption>}
            </figure>
          ))}
        </div>
        <button type="button" onClick={() => go(1)} aria-label="Suivante" className="rounded-full p-2 text-3xl text-gris-clair transition hover:text-or-fonce">
          ›
        </button>
      </div>
      <div className="mt-6 flex justify-center gap-2">
        {items.map((_, k) => (
          <button
            key={k}
            type="button"
            onClick={() => setI(k)}
            aria-label={`${k + 1}`}
            className={`h-2 rounded-full transition-all duration-500 ${k === i ? "w-6 bg-encre" : "w-2 bg-trait hover:bg-gris-clair"}`}
          />
        ))}
      </div>
    </div>
  );
}

// Nombre qui défile jusqu'à sa valeur quand il apparaît. Les valeurs non numériques s'affichent telles quelles.
export function Compteur({ valeur, className = "" }: { valeur: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const m = valeur.match(/^([^\d]*)([\d\s.,]+)(.*)$/);
  const cible = m ? Number(m[2].replace(/[\s.,]/g, "")) : NaN;
  const annee = cible >= 1900 && cible <= 2100;
  const [n, setN] = useState(annee || isNaN(cible) ? cible : 0);
  useEffect(() => {
    if (isNaN(cible) || annee) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / 1600);
        setN(Math.round(cible * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [cible, annee]);
  if (!m || isNaN(cible)) return <span className={className}>{valeur}</span>;
  return (
    <span ref={ref} className={className}>
      {m[1]}
      {annee ? m[2] : n.toLocaleString("fr-FR")}
      {m[3]}
    </span>
  );
}

// Compte à rebours jusqu'à la prochaine édition du Marathon.
export function Rebours({ date, l }: { date: string; l: { j: string; h: string; m: string; s: string } }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const t0 = setTimeout(() => setNow(Date.now()), 0);
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => {
      clearTimeout(t0);
      clearInterval(t);
    };
  }, []);
  const fin = new Date(`${date}T06:00:00`).getTime();
  if (isNaN(fin) || (now !== null && fin < now)) return null;
  const d = now === null ? 0 : Math.max(0, fin - now);
  const parts: [number, string][] = [
    [Math.floor(d / 864e5), l.j],
    [Math.floor((d / 36e5) % 24), l.h],
    [Math.floor((d / 6e4) % 60), l.m],
    [Math.floor((d / 1e3) % 60), l.s],
  ];
  return (
    <div className="flex gap-3" aria-live="off">
      {parts.map(([v, k]) => (
        <div key={k} className="min-w-[76px] rounded-lg bg-white/15 px-4 py-3 text-center backdrop-blur-sm">
          <div className="font-serif text-3xl font-bold tabular-nums text-white">{now === null ? "–" : String(v).padStart(2, "0")}</div>
          <div className="text-xs text-white/80">{k}</div>
        </div>
      ))}
    </div>
  );
}

// Diaporama du héros : fondu enchaîné entre les photos, chacune avance lentement.
export function Diaporama({ photos }: { photos: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (photos.length < 2) return;
    const t = setInterval(() => setI((x) => (x + 1) % photos.length), 6500);
    return () => clearInterval(t);
  }, [photos.length]);
  return (
    <div className="absolute inset-0 -z-10" aria-hidden>
      {photos.map((src, k) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          referrerPolicy="no-referrer"
          alt=""
          loading={k === 0 ? "eager" : "lazy"}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1800ms] ${k === i ? "kenburns opacity-100" : "opacity-0"}`}
        />
      ))}
    </div>
  );
}
