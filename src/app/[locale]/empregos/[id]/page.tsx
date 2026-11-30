import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Ad, CompanyLogo } from "@/components/ui";
import { ApplyButton, FavButton, MailAlert } from "@/components/client";
import { I } from "@/components/Icons";
import { getJob } from "@/lib/jobs";
import { SOURCES } from "@/lib/jobs/sources";
import { catName } from "@/lib/jobs/taxonomy";
import type { Job } from "@/lib/jobs/types";
import { dict, fmtDate, fmtSalary, plain, type Locale } from "@/lib/i18n";

type P = { params: Promise<{ locale: Locale; id: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { id } = await params;
  const j = await getJob(id);
  if (!j) return {};
  return {
    title: `${j.title} - ${j.remote ? j.company : j.location}`,
    description: j.excerpt,
    // Ads from other sites are indexed at their source, not here.
    robots: j.source === "lupa" ? undefined : { index: false, follow: true },
  };
}

function jsonLd(j: Job) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: j.title,
    description: j.body.join("\n"),
    datePosted: j.postedAt,
    hiringOrganization: { "@type": "Organization", name: j.company },
    employmentType: j.contract,
    ...(j.remote
      ? { jobLocationType: "TELECOMMUTE" }
      : { jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: j.location, addressRegion: j.district, addressCountry: "PT" } } }),
    ...(j.salary && {
      baseSalary: { "@type": "MonetaryAmount", currency: j.salary.currency, value: { "@type": "QuantitativeValue", minValue: j.salary.min, maxValue: j.salary.max, unitText: j.salary.period === "month" ? "MONTH" : "YEAR" } },
    }),
  };
}

function Body({ lines }: { lines: string[] }) {
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (list.length) out.push(<ul key={out.length}>{list.map((l, i) => <li key={i}>{l}</li>)}</ul>);
    list = [];
  };
  lines.forEach((l) => {
    if (l.startsWith("- ")) list.push(l.slice(2));
    else {
      flush();
      out.push(<p key={out.length}>{l}</p>);
    }
  });
  flush();
  return <div className="body">{out}</div>;
}

export default async function JobPage({ params }: P) {
  const { locale, id } = await params;
  const j = await getJob(decodeURIComponent(id));
  if (!j) notFound();
  const t = dict(locale);
  const src = j.source in SOURCES ? SOURCES[j.source as keyof typeof SOURCES] : null;
  const path = `/${locale}/empregos/${j.id}`;
  const share = (base: string) => base + encodeURIComponent(`${process.env.NEXT_PUBLIC_SITE_URL ?? ""}${path}`);

  return (
    <main className="res gut">
      {j.source === "lupa" && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(j)).replace(/</g, "\\u003c") }} />}
      <div className="wrap" style={{ paddingTop: 10 }}>
        <Link className="back" href={`/${locale}/empregos`}>
          <I n="left" />
          {t.job.back}
        </Link>
        <div className="cols dc">
          <article className="det">
            {j.featured && <span className="feat">{t.card.featured}</span>}
            <CompanyLogo job={j} big />
            <div>
              <h1>{j.title}</h1>
              <p className="co">{j.company}</p>
              <div className="dm">
                <span><I n={j.remote ? "globe" : "pin"} />{j.location}</span>
                <span><I n="cal" />{fmtDate(j.postedAt, locale)}</span>
                <span><I n="tag" />{catName(j.category, locale)}</span>
                <span><I n="euro" />{j.salary ? fmtSalary(j.salary, locale) : <span className="muted">{t.job.noSalary}</span>}</span>
                {j.contract && <span><I n="clock" />{j.contract}</span>}
              </div>
              <p className="srcl">
                {src ? (
                  <>
                    {t.job.via(src.name)} · <a href={src.site} rel="noopener" target="_blank">{src.site.replace(/^https?:\/\/(www\.)?/, "")}</a>
                  </>
                ) : j.source === "exemplo" ? (
                  t.job.example
                ) : (
                  t.job.published
                )}
              </p>
              <Body lines={j.body} />
              <div className="dact">
                <FavButton id={j.id} label={t.card.save} square />
                {j.applyUrl ? (
                  <a className="btn b" href={j.applyUrl} target="_blank" rel="noopener nofollow">
                    {t.job.applyAt(src?.name ?? "")}
                    <I n="ext" />
                  </a>
                ) : j.source === "lupa" ? (
                  <ApplyButton jobId={j.id.replace(/^lupa-/, "")} t={plain(t.job)} loginHref={`/${locale}/entrar?next=${encodeURIComponent(path)}`} />
                ) : (
                  <button className="btn b" type="button" disabled title={t.job.example}>
                    {t.job.apply}
                  </button>
                )}
              </div>
              <div className="share">
                {t.job.share}
                <div>
                  <a href={share("https://www.facebook.com/sharer/sharer.php?u=")} target="_blank" rel="noopener" aria-label="Facebook"><I n="fb" /></a>
                  <a href={share("https://www.linkedin.com/sharing/share-offsite/?url=")} target="_blank" rel="noopener" aria-label="LinkedIn"><I n="in" /></a>
                  <a href={`mailto:?subject=${encodeURIComponent(j.title)}&body=${share("")}`} aria-label="Email"><I n="mail" /></a>
                </div>
              </div>
            </div>
          </article>
          <div className="rail">
            <MailAlert t={t.mail} query={new URLSearchParams({ q: j.title }).toString()} />
            <Ad w={300} h={250} label={t.ad} />
          </div>
        </div>
      </div>
    </main>
  );
}
