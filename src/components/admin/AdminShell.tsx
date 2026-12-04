import Link from "next/link";
import { adminConfigured, isAdmin } from "@/lib/auth";
import { logout } from "@/app/[lang]/admin/actions";
import LoginForm from "./LoginForm";

// Enveloppe commune aux pages d'administration : vérifie la session,
// affiche la connexion si besoin, sinon le contenu.
export default async function AdminShell({
  lang,
  title,
  back = true,
  children,
}: {
  lang: string;
  title: string;
  back?: boolean;
  children: React.ReactNode;
}) {
  const ok = await isAdmin();
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gris">Administration</p>
          <h1 className="mt-1 text-4xl text-bordeaux">{ok ? title : "Connexion"}</h1>
        </div>
        {ok && (
          <form action={logout}>
            <input type="hidden" name="lang" value={lang} />
            <button className="text-sm text-gris underline underline-offset-4">Se déconnecter</button>
          </form>
        )}
      </div>
      {ok && back && (
        <Link href={`/${lang}/admin`} className="mt-4 inline-block text-sm text-bordeaux underline underline-offset-4">
          ← Tableau de bord
        </Link>
      )}
      <div className="mt-10">
        {ok ? (
          children
        ) : adminConfigured() ? (
          <LoginForm lang={lang} />
        ) : (
          <p className="rounded-md border border-or bg-or-soft px-4 py-3 text-sm">
            L&apos;administration n&apos;est pas configurée : définir <code>ADMIN_PASSWORD</code> et <code>ADMIN_SECRET</code> (16 caractères minimum) dans
            le fichier <code>.env.local</code>, puis relancer le serveur.
          </p>
        )}
      </div>
    </div>
  );
}

export function Loading() {
  return <p className="mx-auto max-w-4xl px-4 py-12 text-gris">Chargement…</p>;
}
