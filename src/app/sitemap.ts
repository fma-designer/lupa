import type { MetadataRoute } from "next";
import { allJobs } from "@/lib/jobs";
import { CATEGORIES } from "@/lib/jobs/taxonomy";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const own = (await allJobs()).filter((j) => j.source === "lupa");
  return [
    ...["pt", "en"].map((l) => ({ url: `${site}/${l}`, changeFrequency: "hourly" as const })),
    ...CATEGORIES.map((c) => ({ url: `${site}/pt/empregos?cat=${c.id}` })),
    ...own.map((j) => ({ url: `${site}/pt/empregos/${j.id}`, lastModified: j.postedAt })),
  ];
}
