"use client";
import { useEffect, useState } from "react";
import type { Job } from "@/lib/jobs/types";
import type { Locale } from "@/lib/i18n";
import { JobCard } from "./ui";
import { useFavs } from "./client";

export function FavList({ locale, t }: { locale: Locale; t: { empty: string; loading: string } }) {
  const favs = useFavs();
  const [jobs, setJobs] = useState<Job[] | null>(null);
  const key = favs.join(",");
  useEffect(() => {
    if (!key) return setJobs([]);
    fetch(`/api/jobs?ids=${encodeURIComponent(key)}`)
      .then((r) => r.json())
      .then((d) => setJobs(d.jobs))
      .catch(() => setJobs([]));
  }, [key]);
  if (jobs === null) return <p className="muted">{t.loading}</p>;
  const shown = jobs.filter((j) => favs.includes(j.id));
  if (!shown.length) return <div className="empty"><p>{t.empty}</p></div>;
  return <div className="list">{shown.map((j) => <JobCard key={j.id} job={j} locale={locale} />)}</div>;
}
