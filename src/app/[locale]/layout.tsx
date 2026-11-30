import type { Metadata, Viewport } from "next";
import { Poppins, Roboto } from "next/font/google";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import "../globals.css";
import { Footer, Header } from "@/components/ui";
import { isLocale } from "@/lib/i18n";
import { getSessionUser } from "@/lib/session";

const poppins = Poppins({ subsets: ["latin"], weight: ["600", "700"], variable: "--f-head", display: "swap" });
const roboto = Roboto({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--f-body", display: "swap" });

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const pt = locale !== "en";
  return {
    metadataBase: new URL(SITE),
    title: { default: pt ? "Lupa: ofertas de emprego em Portugal e remoto" : "Lupa: jobs in Portugal and remote", template: "%s | Lupa" },
    description: pt
      ? "Todas as ofertas de emprego num único site. Pesquise por profissão, distrito ou trabalho remoto."
      : "Every job ad in one place. Search by job title, district or remote work.",
    alternates: { languages: { "pt-PT": "/pt", en: "/en" } },
    icons: { icon: "/lupa-mark.svg" },
  };
}

export const viewport: Viewport = { themeColor: "#0069ff", viewportFit: "cover" };

// Pages read the session cookie and search parameters; external feeds stay cached by fetch().
export const dynamic = "force-dynamic";

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [user, h] = await Promise.all([getSessionUser(), headers()]);
  const path = h.get("x-pathname") ?? `/${locale}`;
  return (
    <html lang={locale === "pt" ? "pt-PT" : "en"} className={`${poppins.variable} ${roboto.variable}`}>
      <body>
        <Header locale={locale} user={user} path={path} />
        {children}
        <Footer locale={locale} />
      </body>
    </html>
  );
}
