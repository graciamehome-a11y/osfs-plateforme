/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { isTodo } from "@/lib/content/read";

// Briques d'affichage communes à toutes les pages (rendu serveur).

// Titre dont les mots montent un à un au chargement.
export function Mots({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`mots ${className}`} aria-label={text.replace(/\*/g, "")}>
      {text.split(" ").map((m, i) => (
        <span key={i} className="mot" aria-hidden>
          <span style={{ "--i": i } as React.CSSProperties}>{/^\*.+\*[,.!?]?$/.test(m) ? <em>{m.replace(/\*/g, "")}</em> : m}</span>
          {" "}
        </span>
      ))}
    </span>
  );
}

// Photo ; sans adresse, un aplat coloré indique la photo à fournir.
export function Photo({
  src,
  alt,
  className = "",
  imgClassName = "",
  teinte = "bleu",
  label,
}: {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  teinte?: "bleu" | "vert" | "or";
  label?: string;
}) {
  const fonds = {
    bleu: "from-[#a3a9b1] to-[#3a4049]",
    vert: "from-[#5fa06c] to-[#1f5a2b]",
    or: "from-[#c9a14a] to-[#6e5216]",
  };
  return (
    <div className={`${className.includes("absolute") ? "" : "relative"} overflow-hidden ${className}`}>
      {src ? (
        <img src={src} alt={alt} loading="lazy" referrerPolicy="no-referrer" className={`h-full w-full object-cover ${imgClassName}`} />
      ) : (
        <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${fonds[teinte]} ${imgClassName}`}>
          <span className="px-4 text-center text-xs font-medium text-white/80">{label ?? "Photo [À COMPLÉTER]"}</span>
        </div>
      )}
    </div>
  );
}

// Bandeau photo en haut de chaque page, titre animé, fil d'Ariane.
export function PageHero({
  lang,
  titre,
  sousTitre,
  photo,
  teinte = "bleu",
  parent,
}: {
  lang: string;
  parent?: { href: string; label: string };
  titre: string;
  sousTitre?: string;
  photo?: string;
  teinte?: "bleu" | "vert" | "or";
}) {
  const voile = { bleu: "from-black/80 via-black/40", vert: "from-[#0d3318]/85 via-[#0d3318]/55", or: "from-[#3d2a08]/85 via-[#3d2a08]/50" };
  return (
    <section className="relative isolate flex min-h-[460px] items-end overflow-hidden bg-encre md:min-h-[520px]">
      <Photo src={photo} alt="" teinte={teinte} label=" " className="absolute inset-0 -z-10" imgClassName="kenburns" />
      <div className={`absolute inset-0 -z-10 bg-gradient-to-t ${voile[teinte]} to-black/20`} />
      <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-36 text-center md:pb-20">
        <p className="fondu text-sm text-white/75" style={{ "--d": "100ms" } as React.CSSProperties}>
          <Link href={`/${lang}`} className="hover:text-white">
            {lang === "fr" ? "Accueil" : "Home"}
          </Link>
          <span className="mx-2">/</span>
          {parent && (
            <>
              <Link href={parent.href} className="hover:text-white">
                {parent.label}
              </Link>
              <span className="mx-2">/</span>
            </>
          )}
          {titre.replace(/\*/g, "")}
        </p>
        <h1 className="mt-4 text-4xl font-bold text-white md:text-6xl">
          <Mots text={titre} />
        </h1>
        {sousTitre && (
          <p className="fondu manuscrit mt-3 text-4xl text-[#f3d98a] md:text-5xl" style={{ "--d": "500ms" } as React.CSSProperties}>
            {sousTitre}
          </p>
        )}
      </div>
    </section>
  );
}

export function Titre({
  children,
  centre = false,
  className = "",
  couleur = "text-encre",
}: {
  children: React.ReactNode;
  centre?: boolean;
  className?: string;
  couleur?: string;
}) {
  return (
    <h2 data-reveal className={`text-3xl font-bold md:text-[2.6rem] md:leading-tight ${couleur} ${centre ? "text-center" : ""} ${className}`}>
      {children}
    </h2>
  );
}

export function Section({
  children,
  id,
  className = "",
  separateur = false,
  etroite = false,
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
  separateur?: boolean;
  etroite?: boolean;
}) {
  return (
    <section id={id} className={`scroll-mt-24 ${separateur ? "border-t border-trait" : ""}`}>
      <div className={`mx-auto px-5 py-20 md:py-24 ${etroite ? "max-w-4xl" : "max-w-6xl"} ${className}`}>{children}</div>
    </section>
  );
}

// Carte photo avec cadre blanc intérieur et zoom au survol.
export function CartePhoto({
  href,
  titre,
  texte,
  photo,
  teinte,
  hauteur = "h-80",
  delai = 0,
}: {
  href: string;
  titre: string;
  texte?: string;
  photo?: string;
  teinte?: "bleu" | "vert" | "or";
  hauteur?: string;
  delai?: number;
}) {
  return (
    <Link
      href={href}
      data-reveal
      style={{ "--d": `${delai}ms` } as React.CSSProperties}
      className={`carte-photo group relative block overflow-hidden rounded-md ${hauteur}`}
    >
      <Photo src={photo} alt="" teinte={teinte} label=" " className="absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />
      <div className="cadre absolute inset-5 border border-white/70" />
      <div className="absolute inset-x-0 bottom-0 p-8 text-white">
        <h3 className="text-2xl font-semibold">{titre}</h3>
        {texte && <p className="mt-1 text-sm text-white/85">{texte}</p>}
        <span className="mt-3 inline-block translate-x-0 text-lg transition-transform duration-500 group-hover:translate-x-2">→</span>
      </div>
    </Link>
  );
}

// Couple libellé / valeur ; une valeur manquante affiche [À COMPLÉTER].
export function Info({ k, v, todo = "[À COMPLÉTER]" }: { k: string; v?: string; todo?: string }) {
  const vide = !v || isTodo(v);
  return (
    <div>
      <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-gris">{k}</dt>
      <dd className={`mt-1 ${vide ? "text-sm text-gris-clair" : "font-medium text-encre"}`}>{vide ? (v && isTodo(v) ? v : todo) : v}</dd>
    </div>
  );
}

export function Bouton({
  href,
  children,
  variante = "plein",
  couleur = "bleu",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variante?: "plein" | "contour" | "clair";
  couleur?: "bleu" | "vert" | "or";
  className?: string;
}) {
  const plein = { bleu: "bg-encre hover:bg-black text-white", vert: "bg-vert hover:bg-vert-fonce text-white", or: "bg-or hover:bg-[#c4921a] text-encre" };
  const contour = { bleu: "border-encre text-encre hover:bg-encre hover:text-white", vert: "border-vert text-vert hover:bg-vert hover:text-white", or: "border-or text-or-fonce hover:bg-or hover:text-encre" };
  const cls =
    variante === "plein"
      ? plein[couleur]
      : variante === "clair"
        ? "border-2 border-white/80 text-white hover:bg-white hover:text-encre"
        : `border-2 ${contour[couleur]}`;
  const ext = href.startsWith("http");
  return (
    <Link
      href={href}
      target={ext ? "_blank" : undefined}
      rel={ext ? "noopener noreferrer" : undefined}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${cls} ${className}`}
    >
      {children}
    </Link>
  );
}
