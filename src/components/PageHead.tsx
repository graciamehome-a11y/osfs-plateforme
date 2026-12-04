import { paragraphs, isTodo } from "@/lib/content/read";

// En-tête de page sobre, sur fond blanc : surtitre, titre, introduction.
export default function PageHead({
  title,
  intro,
  eyebrow,
  color = "#7a1230",
  children,
}: {
  title: string;
  intro?: string;
  eyebrow?: string;
  color?: string;
  photoName?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-4xl px-4 pt-14 pb-6 md:pt-20">
        {eyebrow && (
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-gris">
            <span className="h-0.5 w-10" style={{ background: color }} />
            {eyebrow}
          </p>
        )}
        <h1 className="mt-4 text-4xl md:text-6xl font-semibold leading-[1.05]" style={{ color }}>
          {title}
        </h1>
        {intro && <p className="mt-5 max-w-2xl text-lg text-gris leading-relaxed">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function Block({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="mt-16 scroll-mt-24">
      <h2 className="text-2xl md:text-3xl text-bordeaux">{title}</h2>
      <div className="mt-4 text-encre/90 leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

export function Pending({ children }: { children: React.ReactNode }) {
  return <p className="rounded-md border border-or bg-or-soft px-4 py-3 text-sm">{children}</p>;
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
