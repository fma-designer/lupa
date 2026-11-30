import Link from "next/link";
import type { Metadata } from "next";
import { Suspense } from "react";
import { Ad, JobCard, SearchBar } from "@/components/ui";
import { Filters, MailAlert } from "@/components/client";
import { I } from "@/components/Icons";
import { allJobs, filterJobs, PER_PAGE } from "@/lib/jobs";
import { CATEGORIES, DISTRICTS, REMOTE } from "@/lib/jobs/taxonomy";
import { dict, plain, type Locale } from "@/lib/i18n";

type SP = Record<string, string | string[] | undefined>;
const arr = (v: string | string[] | undefined) => (v === undefined ? [] : Array.isArray(v) ? v : [v]);
const one = (v: string | string[] | undefined) => arr(v)[0] ?? "";

export async function generateMetadata({ params, searchParams }: { params: Promise<{ locale: Locale }>; searchParams: Promise<SP> }): Promise<Metadata> {
  const [{ locale }, sp] = await Promise.all([params, searchParams]);
  const q = one(sp.q), w = one(sp.w);
  const pt = locale === "pt";
  const what = q || (pt ? "Ofertas de emprego" : "Jobs");
  return { title: w ? `${what} ${pt ? "em" : "in"} ${w}` : what, robots: Object.keys(sp).length > 1 ? { index: false } : undefined };
}

export default async function Results({ params, searchParams }: { params: Promise<{ locale: Locale }>; searchParams: Promise<SP> }) {
  const [{ locale }, sp] = await Promise.all([params, searchParams]);
  const t = dict(locale);
  const q = one(sp.q), w = one(sp.w);
  const query = { q, w, date: Number(one(sp.date)) || 0, cats: arr(sp.cat), locs: arr(sp.loc) };
  const found = filterJobs(await allJobs(), query);
  const pages = Math.max(1, Math.ceil(found.length / PER_PAGE));
  const page = Math.min(pages, Math.max(1, Number(one(sp.page)) || 1));
  const slice = found.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const pageHref = (p: number) => {
    const u = new URLSearchParams();
    Object.entries(sp).forEach(([k, v]) => k !== "page" && arr(v).forEach((x) => u.append(k, x)));
    if (p > 1) u.set("page", String(p));
    return `/${locale}/empregos${u.size ? "?" + u : ""}`;
  };
  const near = Array.from({ length: pages }, (_, i) => i + 1).filter((p) => p === 1 || p === pages || Math.abs(p - page) <= 2);

  return (
    <main className="res gut">
      <div className="wrap">
        <h1 className="sr-only">{q || t.nav.jobs}</h1>
        <SearchBar locale={locale} q={q} w={w} small />
        <div className="rbar">
          <span>{t.results.found(found.length)}</span>
        </div>
        <div className="cols">
          <Suspense>
            <Filters
              t={plain(t.results)}
              cats={CATEGORIES.map((c) => ({ v: c.id, label: locale === "en" ? c.en : c.pt }))}
              locs={[...DISTRICTS.map((d) => ({ v: d, label: d })), { v: REMOTE, label: t.home.remote }]}
            />
          </Suspense>
          <div>
            <div className="list">
              {slice.length ? (
                slice.map((j, i) => (
                  <div key={j.id} style={{ display: "contents" }}>
                    <JobCard job={j} locale={locale} />
                    {i === 2 && <Ad w={728} h={90} label={t.ad} className="wide" />}
                  </div>
                ))
              ) : (
                <div className="empty">
                  <h2>{t.results.empty}</h2>
                  <p>{t.results.emptyHint}</p>
                  <Link className="btn o" href={`/${locale}/empregos`}>
                    {t.results.clearAll}
                  </Link>
                </div>
              )}
            </div>
            {pages > 1 && (
              <nav className="pg" aria-label={t.results.pages}>
                <Link href={pageHref(Math.max(1, page - 1))} aria-label={t.results.prev} aria-disabled={page === 1}>
                  <I n="left" size={12} />
                </Link>
                {near.map((p, i) => (
                  <span key={p} style={{ display: "contents" }}>
                    {i > 0 && p - near[i - 1] > 1 && <span className="gap">…</span>}
                    <Link href={pageHref(p)} aria-current={p === page ? "page" : undefined}>
                      {p}
                    </Link>
                  </span>
                ))}
                <Link href={pageHref(Math.min(pages, page + 1))} aria-label={t.results.next} aria-disabled={page === pages}>
                  <I n="right" size={12} />
                </Link>
              </nav>
            )}
          </div>
          <div className="rail">
            <MailAlert t={t.mail} query={new URLSearchParams({ q, w }).toString()} />
            <Ad w={300} h={250} label={t.ad} />
            <Ad w={300} h={600} label={t.ad} className="tall" />
          </div>
        </div>
      </div>
    </main>
  );
}
