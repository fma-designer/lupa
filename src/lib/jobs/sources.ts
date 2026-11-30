import type { Job, SourceId } from "./types";
import { guessCategory, REMOTE } from "./taxonomy";

/**
 * Public job feeds that allow re-publication with attribution.
 * Every source here must be listed on the /fontes page with its terms.
 * Never add a source by scraping a site: only official APIs or feeds
 * whose terms allow it, or partner APIs under a signed agreement.
 */
export const SOURCES: Record<Exclude<SourceId, "lupa" | "exemplo">, { name: string; site: string; terms: string }> = {
  remotive: { name: "Remotive", site: "https://remotive.com", terms: "https://github.com/remotive-com/remote-jobs-api" },
  arbeitnow: { name: "Arbeitnow", site: "https://www.arbeitnow.com", terms: "https://www.arbeitnow.com/blog/job-board-api" },
  jobicy: { name: "Jobicy", site: "https://jobicy.com", terms: "https://jobicy.com/jobs-rss-feed" },
};

/** Six hours: these feeds ask for a few requests per day at most. */
export const REVALIDATE = 60 * 60 * 6;
const UA = { "User-Agent": "LupaJobs/1.0 (+https://lupa.pt/fontes)" };

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", "#39": "'" };

/** HTML to plain text lines. We never render a source's HTML. */
export function htmlToLines(html: string): string[] {
  const text = html
    .replace(/<\s*(script|style)[^>]*>[\s\S]*?<\/\s*\1\s*>/gi, "")
    .replace(/<\s*li[^>]*>/gi, "\n- ")
    .replace(/<\s*(br|\/p|\/div|\/h\d|\/ul|\/ol|\/li)[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&(#?\w+);/g, (m, e) => ENTITIES[e] ?? (e.startsWith("#") ? String.fromCharCode(parseInt(e.slice(1).replace(/^x/, "0x"))) : m));
  return text
    .split("\n")
    .map((l) => l.replace(/\s+/g, " ").trim())
    .filter((l) => l && l !== "-")
    .slice(0, 60);
}

const excerptOf = (lines: string[]) => {
  const first = lines.find((l) => !l.startsWith("- ") && l.length > 40) ?? lines[0] ?? "";
  return first.length > 220 ? first.slice(0, 217).trimEnd() + "…" : first;
};

/** Any date string to ISO; falls back to now so one bad row never breaks the page. */
export function isoDate(s: string | number | undefined) {
  if (s === undefined || s === "") return new Date().toISOString();
  let d = new Date(typeof s === "number" ? s : s);
  if (Number.isNaN(d.getTime()) && typeof s === "string") d = new Date(s.replace(" ", "T") + "Z");
  return Number.isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
}

/** Raw responses can exceed the 2 MB fetch cache, so we cache the mapped jobs instead (see index.ts). */
async function getJson<T>(url: string): Promise<T | null> {
  try {
    const r = await fetch(url, { headers: UA, cache: "no-store", signal: AbortSignal.timeout(10000) });
    if (!r.ok) return null;
    return (await r.json()) as T;
  } catch {
    return null;
  }
}

type RemotiveJob = { id: number; url: string; title: string; company_name: string; company_logo?: string; category: string; job_type?: string; publication_date: string; candidate_required_location?: string; description: string };

export async function fromRemotive(): Promise<Job[]> {
  const d = await getJson<{ jobs: RemotiveJob[] }>("https://remotive.com/api/remote-jobs?limit=100");
  return (d?.jobs ?? []).map((j) => {
    const body = htmlToLines(j.description);
    return {
      id: `remotive-${j.id}`,
      source: "remotive",
      title: j.title,
      company: j.company_name,
      logoUrl: j.company_logo || undefined,
      location: `${REMOTE}: ${j.candidate_required_location || "Worldwide"}`,
      district: REMOTE,
      remote: true,
      category: guessCategory(`${j.category} ${j.title}`),
      postedAt: isoDate(j.publication_date),
      contract: j.job_type?.replace(/_/g, "-"),
      excerpt: excerptOf(body),
      body,
      applyUrl: j.url,
    } satisfies Job;
  });
}

type ArbeitnowJob = { slug: string; company_name: string; title: string; description: string; remote: boolean; url: string; tags: string[]; job_types: string[]; location: string; created_at: number };

export async function fromArbeitnow(): Promise<Job[]> {
  const d = await getJson<{ data: ArbeitnowJob[] }>("https://www.arbeitnow.com/api/job-board-api");
  return (d?.data ?? [])
    .filter((j) => j.remote)
    .map((j) => {
      const body = htmlToLines(j.description);
      return {
        id: `arbeitnow-${j.slug}`,
        source: "arbeitnow",
        title: j.title,
        company: j.company_name,
        location: `${REMOTE}: ${j.location || "Europe"}`,
        district: REMOTE,
        remote: true,
        category: guessCategory(`${j.tags.join(" ")} ${j.title}`),
        postedAt: isoDate(j.created_at * 1000),
        contract: j.job_types[0],
        excerpt: excerptOf(body),
        body,
        applyUrl: j.url,
      } satisfies Job;
    });
}

type JobicyJob = { id: number; url: string; jobTitle: string; companyName: string; companyLogo?: string; jobIndustry?: string[]; jobType?: string[]; jobGeo?: string; jobExcerpt?: string; jobDescription: string; pubDate: string; annualSalaryMin?: number | string; annualSalaryMax?: number | string; salaryCurrency?: string };

export async function fromJobicy(): Promise<Job[]> {
  const d = await getJson<{ jobs: JobicyJob[] }>("https://jobicy.com/api/v2/remote-jobs?count=50");
  return (d?.jobs ?? []).map((j) => {
    const body = htmlToLines(j.jobDescription);
    const min = Number(j.annualSalaryMin), max = Number(j.annualSalaryMax);
    return {
      id: `jobicy-${j.id}`,
      source: "jobicy",
      title: htmlToLines(j.jobTitle).join(" "),
      company: j.companyName,
      logoUrl: j.companyLogo || undefined,
      location: `${REMOTE}: ${j.jobGeo || "Anywhere"}`,
      district: REMOTE,
      remote: true,
      category: guessCategory(`${(j.jobIndustry ?? []).join(" ")} ${j.jobTitle}`),
      postedAt: isoDate(j.pubDate),
      contract: j.jobType?.[0],
      salary: min > 0 ? { min, max: max > 0 ? max : undefined, currency: j.salaryCurrency || "USD", period: "year" } : undefined,
      excerpt: j.jobExcerpt ? htmlToLines(j.jobExcerpt).join(" ") : excerptOf(body),
      body,
      applyUrl: j.url,
    } satisfies Job;
  });
}
