import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { sections } from "@/lib/content/schema";
import { listSubmissions } from "@/lib/submissions";
import AdminShell, { Loading } from "@/components/admin/AdminShell";

export const metadata = { title: "Administration", robots: { index: false } };

async function Tableau({ lang }: { lang: string }) {
  const subs = await listSubmissions();
  const nouveaux = subs.filter((x) => x.statut === "nouveau").length;
  return (
    <AdminShell lang={lang} title="Tableau de bord" back={false}>
      <Link href={`/${lang}/admin/demandes`} className="block rounded-md border border-trait p-5 hover:border-bordeaux">
        <span className="font-serif text-xl">Demandes reçues</span>
        <span className="mt-1 block text-sm text-gris">
          Réservations de la cantine, inscriptions au Marathon, dons et messages. {nouveaux > 0 ? `${nouveaux} nouvelle(s).` : "Aucune nouvelle demande."}
        </span>
      </Link>
      <h2 className="mt-12 text-2xl text-bordeaux">Contenu du site</h2>
      <ul className="mt-4 divide-y divide-trait border-y border-trait">
        {sections.map((s) => (
          <li key={s.id}>
            <Link href={`/${lang}/admin/${s.id}`} className="block py-4 hover:text-bordeaux">
              <span className="font-semibold">{s.label}</span>
              <span className="block text-sm text-gris">{s.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </AdminShell>
  );
}

export default async function Page({ params }: PageProps<"/[lang]/admin">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <Suspense fallback={<Loading />}>
      <Tableau lang={lang} />
    </Suspense>
  );
}
