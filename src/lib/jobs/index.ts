import type { Job, JobQuery } from "./types";
import { sampleJobs } from "./sample";
import { unstable_cache } from "next/cache";
import { fromArbeitnow, fromJobicy, fromRemotive, REVALIDATE } from "./sources";
import { supabasePublic } from "../supabase/server";

export const PER_PAGE = 10;
const showExamples = process.env.LUPA_SHOW_EXAMPLES !== "false";

export const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

type JobRow = {
  id: string; title: string; company_name: string; color: string | null; location: string; district: string;
  remote: boolean; category: string; salary_min: number | null; salary_max: number | null; contract: string | null;
  description: string; featured: boolean; published_at: string;
};

export function rowToJob(r: JobRow): Job {
  const body = r.description.split("\n").map((l) => l.trim()).filter(Boolean);
  return {
    id: `lupa-${r.id}`,
    source: "lupa",
    title: r.title,
    company: r.company_name,
    color: r.color ?? "#1d3049",
    location: r.location,
    district: r.district,
    remote: r.remote,
    category: r.category,
    postedAt: r.published_at,
    salary: r.salary_min ? { min: r.salary_min, max: r.salary_max ?? undefined, currency: "EUR", period: "month" } : undefined,
    contract: r.contract ?? undefined,
    excerpt: body.find((l) => !l.startsWith("- ")) ?? "",
    body,
    featured: r.featured,
  };
}

async function fromLupa(): Promise<Job[]> {
  const sb = supabasePublic();
  if (!sb) return [];
  const { data } = await sb.from("jobs").select("*").eq("status", "published").order("published_at", { ascending: false }).limit(500);
  return (data as JobRow[] | null)?.map(rowToJob) ?? [];
}

/** Same ad from two feeds: keep the first (Lupa first, then feeds in order). */
function dedupe(jobs: Job[]) {
  const seen = new Set<string>();
  return jobs.filter((j) => {
    const k = norm(`${j.title}|${j.company}`).replace(/[^a-z0-9|]/g, "");
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

/** An empty result (feed down) is not cached, so the next visit tries again. */
const cached = (name: string, fn: () => Promise<Job[]>) =>
  unstable_cache(
    async () => {
      const jobs = await fn();
      if (!jobs.length) throw new Error(`${name}: empty`);
      return jobs;
    },
    ["feed", name],
    { revalidate: REVALIDATE, tags: ["feeds"] },
  )().catch(() => [] as Job[]);

export async function allJobs(): Promise<Job[]> {
  const [lupa, remotive, arbeitnow, jobicy] = await Promise.all([
    fromLupa(),
    cached("remotive", fromRemotive),
    cached("arbeitnow", fromArbeitnow),
    cached("jobicy", fromJobicy),
  ]);
  const jobs = dedupe([...lupa, ...(showExamples ? sampleJobs() : []), ...remotive, ...jobicy, ...arbeitnow]);
  return jobs.sort((a, b) => Number(b.featured ?? 0) - Number(a.featured ?? 0) || b.postedAt.localeCompare(a.postedAt));
}

export async function getJob(id: string) {
  return (await allJobs()).find((j) => j.id === id) ?? null;
}

const DAY = 86400000;

export function filterJobs(jobs: Job[], q: JobQuery, now = Date.now()) {
  const words = norm(q.q ?? "").split(/\s+/).filter(Boolean);
  const where = norm(q.w ?? "").trim();
  const maxAge = [Infinity, 1, 7, 31][q.date ?? 0] ?? Infinity;
  return jobs.filter((j) => {
    const hay = norm(`${j.title} ${j.company} ${j.excerpt}`);
    if (words.length && !words.every((w) => hay.includes(w))) return false;
    if (where && !norm(`${j.location} ${j.district}`).includes(where)) return false;
    if (maxAge !== Infinity && now - Date.parse(j.postedAt) > maxAge * DAY) return false;
    if (q.cats?.length && !q.cats.includes(j.category)) return false;
    if (q.locs?.length && !q.locs.includes(j.district)) return false;
    return true;
  });
}
