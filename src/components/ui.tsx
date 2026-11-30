import Link from "next/link";
import type { Job } from "@/lib/jobs/types";
import { catName } from "@/lib/jobs/taxonomy";
import { dict, fmtDate, type Locale } from "@/lib/i18n";
import { I, Logo } from "./Icons";
import { FavButton, FavCount, LogoutButton, MobileMenu, ShareButton } from "./client";

export function CompanyLogo({ job, big }: { job: Job; big?: boolean }) {
  const cls = big ? "big" : "lg0";
  if (job.logoUrl)
    // External logos come from the source feed; plain <img> avoids proxying third-party images.
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={`${cls} img`} src={job.logoUrl} alt="" loading="lazy" referrerPolicy="no-referrer" />;
  if (job.color)
    return (
      <div className={cls} style={{ background: job.color }} aria-hidden="true">
        {job.company.trim()[0]?.toUpperCase()}
      </div>
    );
  return (
    <div className={`${cls} none`} aria-hidden="true">
      <I n={job.remote ? "globe" : "bld"} />
    </div>
  );
}

export function JobCard({ job, locale }: { job: Job; locale: Locale }) {
  const t = dict(locale);
  const href = `/${locale}/empregos/${job.id}`;
  return (
    <article className="job">
      {job.featured && <span className="feat">{t.card.featured}</span>}
      <CompanyLogo job={job} />
      <div>
        <h3>
          <Link href={href}>
            {job.title} - {job.remote ? job.company : job.location}
          </Link>
        </h3>
        <p className="ex">{job.excerpt}</p>
        <div className="meta">
          <span>
            <I n={job.remote ? "globe" : "pin"} />
            {job.remote ? t.job.remote : job.district}
          </span>
          <span>
            <I n="cal" />
            {fmtDate(job.postedAt, locale)}
          </span>
          <span>
            <I n="tag" />
            {catName(job.category, locale)}
          </span>
          {job.source === "exemplo" && <span className="ex-tag">{t.card.example}</span>}
        </div>
      </div>
      <div className="side">
        <div className="acts">
          <FavButton id={job.id} label={t.card.save} />
          <ShareButton path={href} label={t.card.share} done={t.card.copied} />
        </div>
        <Link className="btn b" href={href}>
          {t.card.view}
        </Link>
      </div>
    </article>
  );
}

export function SearchBar({ locale, q, w, small }: { locale: Locale; q?: string; w?: string; small?: boolean }) {
  const t = dict(locale).search;
  return (
    <form className={`sbar${small ? " sm" : ""}`} role="search" action={`/${locale}/empregos`}>
      <label>
        <I n="search" />
        <input name="q" defaultValue={q} aria-label={t.what} placeholder={t.what} />
      </label>
      <label>
        <I n="pin" />
        <input name="w" defaultValue={w} aria-label={t.where} placeholder={t.where} />
      </label>
      <button className="btn b" type="submit" aria-label={small ? t.go : undefined}>
        {small ? <I n="search" /> : t.go}
      </button>
    </form>
  );
}

export function Ad({ w, h, label, className }: { w: number; h: number; label: string; className?: string }) {
  return (
    <div className={`ad${className ? " " + className : ""}`} aria-hidden="true">
      <div style={{ height: h }}>
        {w} x {h}
        <small>{label}</small>
      </div>
    </div>
  );
}

export function Header({ locale, user, path }: { locale: Locale; user: { email: string; role: string } | null; path: string }) {
  const t = dict(locale).nav;
  const other = locale === "pt" ? "en" : "pt";
  const switchHref = path.replace(/^\/(pt|en)/, `/${other}`) || `/${other}`;
  const soon = [t.homes, t.cars, t.travel, t.courses];
  return (
    <header className="hd gut">
      <div className="wrap">
        <Link className="logo" href={`/${locale}`} aria-label="Lupa">
          <Logo />
        </Link>
        <nav className="cats" aria-label="Lupa">
          <Link href={`/${locale}`} className="on" aria-current="page">
            {t.jobs}
          </Link>
          {soon.map((s) => (
            <span key={s} className="soon" title={t.soon}>
              {s}
            </span>
          ))}
        </nav>
        <div className="hr">
          <Link className="ib" href={`/${locale}/favoritos`} aria-label={t.favorites}>
            <I n="heart" />
            <FavCount />
          </Link>
          <a className="tx lang" href={switchHref} hrefLang={other} lang={other}>
            {other.toUpperCase()}
          </a>
          {user ? (
            <>
              {user.role === "employer" && (
                <Link className="tx" href={`/${locale}/empresas`}>
                  {t.employers}
                </Link>
              )}
              <span className="tx"><LogoutButton label={t.logout} /></span>
            </>
          ) : (
            <>
              <Link className="tx" href={`/${locale}/entrar`}>
                {t.login}
              </Link>
              <Link className="tx" href={`/${locale}/registo`}>
                {t.signup}
              </Link>
            </>
          )}
          <MobileMenu label={t.menu}>
            <Link href={`/${locale}`}>{t.jobs}</Link>
            <Link href={`/${locale}/empresas`}>{t.employers}</Link>
            {user ? (
              <span style={{ padding: "12px 0" }}><LogoutButton label={t.logout} /></span>
            ) : (
              <>
                <Link href={`/${locale}/entrar`}>{t.login}</Link>
                <Link href={`/${locale}/registo`}>{t.signup}</Link>
              </>
            )}
            <a href={switchHref} hrefLang={other}>{other === "en" ? "English" : "Português"}</a>
            <span className="soon-line">
              {soon.join(", ")}: {t.soon.toLowerCase()}
            </span>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const t = dict(locale);
  const f = t.footer;
  const L = (href: string, label: string) => (
    <li>
      <Link href={`/${locale}${href}`}>{label}</Link>
    </li>
  );
  return (
    <footer className="gut">
      <div className="wrap">
        <div>
          <Link className="logo" href={`/${locale}`} aria-label="Lupa">
            <Logo />
          </Link>
          <p className="t">{f.tagline}</p>
        </div>
        <div>
          <h4>{f.explore}</h4>
          <ul>
            {L("/empregos", t.nav.jobs)}
            {L("/empregos?loc=Remoto", t.home.remote)}
            {L("/empresas", t.nav.employers)}
            {L("/favoritos", t.nav.favorites)}
          </ul>
        </div>
        <div>
          <h4>{f.legal}</h4>
          <ul>
            {L("/legal/termos", f.terms)}
            {L("/legal/privacidade", f.privacy)}
            {L("/legal/cookies", f.cookies)}
            {L("/fontes", f.sources)}
          </ul>
        </div>
        <div>
          <h4>{f.support}</h4>
          <ul>
            {L("/entrar", t.nav.login)}
            {L("/registo", t.nav.signup)}
            {L("/empresas", f.pricing)}
          </ul>
        </div>
        <div>
          <h4>{f.follow}</h4>
          <div className="soc">
            <span aria-label="Facebook"><I n="fb" /></span>
            <span aria-label="Instagram"><I n="ig" /></span>
            <span aria-label="LinkedIn"><I n="in" /></span>
          </div>
        </div>
        <div className="cp">
          <span>
            © {new Date().getFullYear()} Lupa. {f.rights}
          </span>
        </div>
      </div>
    </footer>
  );
}
