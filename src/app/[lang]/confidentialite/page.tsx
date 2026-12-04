import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { dict } from "@/lib/dict";
import PageLegale from "@/components/PageLegale";

export async function generateMetadata({ params }: PageProps<"/[lang]/confidentialite">) {
  const { lang } = await params;
  return { title: hasLocale(lang) ? dict[lang].footer.privacy : "" };
}

export default async function Page({ params }: PageProps<"/[lang]/confidentialite">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <PageLegale lang={lang} champ="confidentialite" title={dict[lang].footer.privacy} />;
}
