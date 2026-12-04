import { Suspense } from "react";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { sectionById, sections } from "@/lib/content/schema";
import { getSection } from "@/lib/content/store";
import AdminShell, { Loading } from "@/components/admin/AdminShell";
import SectionEditor from "@/components/admin/SectionEditor";
import { saveSectionAction } from "../actions";

export const metadata = { title: "Administration", robots: { index: false } };

export function generateStaticParams() {
  return sections.map((s) => ({ section: s.id }));
}

async function Editeur({ params }: { params: PageProps<"/[lang]/admin/[section]">["params"] }) {
  const { lang, section: id } = await params;
  const def = sectionById(id);
  if (!hasLocale(lang) || !def) notFound();
  const data = await getSection(id);
  return (
    <AdminShell lang={lang} title={def.label}>
      <p className="mb-8 text-gris">{def.description}</p>
      <SectionEditor def={def} initial={data} save={saveSectionAction} />
    </AdminShell>
  );
}

export default function Page({ params }: PageProps<"/[lang]/admin/[section]">) {
  return (
    <Suspense fallback={<Loading />}>
      <Editeur params={params} />
    </Suspense>
  );
}
