import { AuthForm } from "@/components/client";
import { dict, type Locale } from "@/lib/i18n";

export const metadata = { title: "Registo", robots: { index: false } };

export default async function Signup({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = dict(locale).auth;
  return (
    <main className="res gut">
      <div className="wrap narrow">
        <div className="panel">
          <h1>{t.signup}</h1>
          <AuthForm mode="signup" locale={locale} t={t} links={{ other: `/${locale}/entrar`, next: `/${locale}` }} />
        </div>
      </div>
    </main>
  );
}
