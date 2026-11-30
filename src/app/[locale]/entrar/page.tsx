import { AuthForm } from "@/components/client";
import { dict, type Locale } from "@/lib/i18n";

export const metadata = { title: "Entrar", robots: { index: false } };

export default async function Login({ params, searchParams }: { params: Promise<{ locale: Locale }>; searchParams: Promise<{ next?: string }> }) {
  const [{ locale }, sp] = await Promise.all([params, searchParams]);
  const t = dict(locale).auth;
  const next = sp.next?.startsWith("/") && !sp.next.startsWith("//") ? sp.next : `/${locale}`;
  return (
    <main className="res gut">
      <div className="wrap narrow">
        <div className="panel">
          <h1>{t.login}</h1>
          <AuthForm mode="login" locale={locale} t={t} links={{ other: `/${locale}/registo`, next }} />
        </div>
      </div>
    </main>
  );
}
