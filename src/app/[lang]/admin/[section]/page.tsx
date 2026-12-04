import { Suspense } from "react";
import { notFound } from "next/navigation";
import { hasLocale, locales } from "@/lib/i18n";
import { sectionById, sections } from "@/lib/content/schema";
import { getSection } from "@/lib/content/store";
import AdminShell, { Loading } from "@/components/admin/AdminShell";
import SectionEditor from "@/components/admin/SectionEditor";
import { saveSectionAction } from "../actions";

export const metadata = { title: "Administration", robots: { index: false } };

export function generateStaticParams() {
  return locales.flatMap((lang) => sections.map((s) => ({ lang, section: s.id })));
}

async function Editeur({ lang, id }: { lang: string; id: string }) {
  const def = sectionById(id)!;
  const data = await getSection(id);
  return (
    <AdminShell lang={lang} title={def.label}>
      <p className="mb-8 text-gris">{def.description}</p>
      <SectionEditor def={def} initial={data} save={saveSectionAction} />
    </AdminShell>
  );
}

export default async function Page({ params }: PageProps<"/[lang]/admin/[section]">) {
  const { lang, section } = await params;
  if (!hasLocale(lang) || !sectionById(section)) notFound();
  return (
    <Suspense fallback={<Loading />}>
      <Editeur lang={lang} id={section} />
    </Suspense>
  );
}
