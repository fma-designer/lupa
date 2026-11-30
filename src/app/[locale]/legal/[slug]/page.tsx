import { notFound } from "next/navigation";
import type { Locale } from "@/lib/i18n";

const PAGES: Record<string, { pt: string; en: string }> = {
  termos: { pt: "Termos de Utilização", en: "Terms of use" },
  privacidade: { pt: "Política de Privacidade", en: "Privacy policy" },
  cookies: { pt: "Política de Cookies", en: "Cookie policy" },
};

export default async function Legal({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const p = PAGES[slug];
  if (!p) notFound();
  return (
    <main className="res gut">
      <div className="wrap mid">
        <div className="panel prose">
          <h1>{p[locale]}</h1>
          <p className="muted">
            {locale === "pt"
              ? "Texto em preparação. Este documento tem de ser revisto por um jurista antes do lançamento (RGPD e Lei n.º 58/2019)."
              : "Text in preparation. This document must be reviewed by a lawyer before launch (GDPR)."}
          </p>
        </div>
      </div>
    </main>
  );
}
