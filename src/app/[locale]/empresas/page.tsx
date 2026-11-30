import Link from "next/link";
import { supabaseReady, supabaseServer } from "@/lib/supabase/server";
import { getSessionUser } from "@/lib/session";
import { CATEGORIES, DISTRICTS } from "@/lib/jobs/taxonomy";
import { dict, fmtDate, type Locale } from "@/lib/i18n";
import { JobForm } from "./JobForm";
import { closeJob } from "./actions";

export const metadata = { title: "Área de empresas", robots: { index: false } };
export const dynamic = "force-dynamic";

type Mine = { id: string; title: string; status: string; published_at: string; applications: { count: number }[] };

export default async function Employers({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = dict(locale);
  const e = t.employer;
  const user = await getSessionUser();

  let body: React.ReactNode;
  if (!supabaseReady) body = <p className="notice">{t.auth.notReady}</p>;
  else if (!user)
    body = (
      <p>
        {e.needLogin}{" "}
        <Link href={`/${locale}/entrar?next=/${locale}/empresas`}>{t.nav.login}</Link> · <Link href={`/${locale}/registo`}>{t.nav.signup}</Link>
      </p>
    );
  else if (user.role !== "employer") body = <p>{e.notEmployer}</p>;
  else {
    const sb = (await supabaseServer())!;
    const { data } = await sb
      .from("jobs")
      .select("id, title, status, published_at, applications(count)")
      .eq("owner_id", user.id)
      .order("published_at", { ascending: false });
    const mine = (data ?? []) as Mine[];
    body = (
      <>
        <h2>{e.newJob}</h2>
        <JobForm t={Object.fromEntries(Object.entries(e).filter(([, v]) => typeof v === "string")) as Record<string, string>} locale={locale} cats={CATEGORIES.map((c) => ({ v: c.id, label: locale === "en" ? c.en : c.pt }))} districts={DISTRICTS} />
        <h2 style={{ marginTop: 40 }}>{e.mine}</h2>
        {mine.length ? (
          <ul className="mine">
            {mine.map((j) => (
              <li key={j.id}>
                <div>
                  <Link href={`/${locale}/empregos/lupa-${j.id}`}>{j.title}</Link>
                  <span className="muted"> · {fmtDate(j.published_at, locale)} · {e.applicants(j.applications[0]?.count ?? 0)}</span>
                </div>
                {j.status === "published" ? (
                  <form action={closeJob}>
                    <input type="hidden" name="id" value={j.id} />
                    <button className="btn o" type="submit">{e.close}</button>
                  </form>
                ) : (
                  <span className="muted">{e.closed}</span>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">{e.none}</p>
        )}
      </>
    );
  }

  return (
    <main className="res gut">
      <div className="wrap mid">
        <div className="panel">
          <h1>{e.title}</h1>
          <p className="muted" style={{ marginBottom: 24 }}>{user?.companyName ?? e.intro}</p>
          {body}
        </div>
      </div>
    </main>
  );
}
