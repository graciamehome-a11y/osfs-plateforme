import { paragraphs, isTodo } from "@/lib/content/read";

import { Mots, Photo } from "./ui";

// Bandeau de haut de page (photo ou aplat bleu), titre animé, introduction en dessous.
export default function PageHead({
  title,
  intro,
  eyebrow,
  photo,
  children,
}: {
  title: string;
  intro?: string;
  eyebrow?: string;
  color?: string;
  photo?: string;
  children?: React.ReactNode;
}) {
  return (
    <>
      <section className="relative isolate flex min-h-[380px] items-end overflow-hidden bg-encre">
        <Photo src={photo} alt="" label=" " className="absolute inset-0 -z-10" imgClassName="kenburns" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/60 to-black/20" />
        <div className="mx-auto w-full max-w-6xl px-5 pb-14 pt-36 text-center">
          {eyebrow && <p className="fondu text-sm text-white/75" style={{ "--d": "100ms" } as React.CSSProperties}>{eyebrow}</p>}
          <h1 className="mt-3 text-4xl font-bold text-white md:text-6xl">
            <Mots text={title} />
          </h1>
        </div>
      </section>
      {(intro || children) && (
        <div className="mx-auto max-w-4xl px-5 pt-14">
          {intro && <p data-reveal className="text-lg leading-relaxed text-gris">{intro}</p>}
          {children}
        </div>
      )}
    </>
  );
}

export function Block({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="mt-16 scroll-mt-24">
      <h2 data-reveal className="text-2xl font-bold md:text-3xl text-encre">{title}</h2>
      <div className="mt-4 text-encre/90 leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

export function Pending({ children }: { children: React.ReactNode }) {
  return <p className="rounded-md border border-or/60 bg-or-pale px-4 py-3 text-sm">{children}</p>;
}

// Texte long issu de l'administration : paragraphes séparés par une ligne vide.
// Les passages marqués [À COMPLÉTER] sont signalés visuellement.
export function Texte({ text, className = "" }: { text: string; className?: string }) {
  const ps = paragraphs(text);
  if (ps.length === 0) return null;
  return (
    <div className={`space-y-4 leading-relaxed text-encre/90 ${className}`}>
      {ps.map((p, i) =>
        // Une ligne courte sans ponctuation finale sert d'intertitre.
        p.length < 70 && !p.includes("\n") && !/[.:;!?…»)]$/.test(p) && !isTodo(p) ? (
          <h3 key={i} className="pt-4 font-serif text-xl text-encre">
            {p}
          </h3>
        ) : isTodo(p) ? (
          <p key={i} className="rounded-md border border-dashed border-or bg-or-soft/60 px-3 py-2 text-sm text-encre">
            {p}
          </p>
        ) : (
          <p key={i} className="whitespace-pre-line">
            {p}
          </p>
        ),
      )}
    </div>
  );
}

// Liste de couples libellé / valeur (fiches pratiques).
export function Fiche({ items }: { items: [string, string][] }) {
  const rows = items.filter(([, v]) => v);
  if (rows.length === 0) return null;
  return (
    <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[11rem_1fr]">
      {rows.map(([k, v]) => (
        <div key={k} className="contents">
          <dt className="text-sm uppercase tracking-wider text-gris">{k}</dt>
          <dd className={isTodo(v) ? "text-sm text-gris italic" : "whitespace-pre-line"}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
