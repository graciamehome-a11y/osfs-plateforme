import { redirect } from "next/navigation";

// La formation fait partie de la Congrégation : l'ancienne adresse redirige.
export default async function Page({ params }: PageProps<"/[lang]/formation">) {
  const { lang } = await params;
  redirect(`/${lang}/congregation/formation`);
}
