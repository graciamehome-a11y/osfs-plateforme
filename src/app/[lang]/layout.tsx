import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Great_Vibes, Inter, Playfair_Display } from "next/font/google";
import "../globals.css";
import { hasLocale, locales } from "@/lib/i18n";
import { dict } from "@/lib/dict";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const script = Great_Vibes({ variable: "--font-script", subsets: ["latin"], weight: "400" });
const serif = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], style: ["normal", "italic"] });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return {
    title: { default: dict[lang].siteName, template: `%s | ${dict[lang].siteShort}` },
    description: dict[lang].tagline,
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={lang} className={`${inter.variable} ${serif.variable} ${script.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Header lang={lang} />
        <main className="flex-1">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
