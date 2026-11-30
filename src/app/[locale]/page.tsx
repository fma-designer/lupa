import Link from "next/link";
import Image from "next/image";
import { JobCard, SearchBar } from "@/components/ui";
import { allJobs } from "@/lib/jobs";
import { CATEGORIES, DISTRICTS, REMOTE } from "@/lib/jobs/taxonomy";
import { dict, type Locale } from "@/lib/i18n";
import hero from "../../../public/hero.jpg";


export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = dict(locale);
  const jobs = await allJobs();
  const base = `/${locale}/empregos`;
  return (
    <main>
      <section className="hero gut">
        <div className="wrap">
          <Image className="ill" src={hero} alt="" priority sizes="(max-width: 900px) 100vw, 700px" />
          <small>{t.hero.kicker}</small>
          <h1>{t.hero.title}</h1>
          <p className="cnt">{t.hero.count(jobs.length)}</p>
          <SearchBar locale={locale} />
        </div>
      </section>
      <section className="sec gut first">
        <div className="wrap">
          <h2>{t.home.categories}</h2>
          <div className="links">
            {CATEGORIES.map((c) => (
              <Link key={c.id} href={`${base}?cat=${c.id}`}>
                {locale === "en" ? c.en : c.pt}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="sec gut" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>{t.home.locations}</h2>
          <div className="links">
            {DISTRICTS.map((d) => (
              <Link key={d} href={`${base}?loc=${encodeURIComponent(d)}`}>
                {d}
              </Link>
            ))}
            <Link href={`${base}?loc=${REMOTE}`}>{t.home.remote}</Link>
          </div>
        </div>
      </section>
      <section className="sec gut gray">
        <div className="wrap">
          <h2>{t.home.newest}</h2>
          <div className="two">
            {jobs.slice(0, 6).map((j) => (
              <JobCard key={j.id} job={j} locale={locale} />
            ))}
          </div>
          <div className="center">
            <Link className="btn o lg" href={base}>
              {t.home.all}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
