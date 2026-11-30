"use server";
import { revalidatePath } from "next/cache";
import { supabaseServer } from "@/lib/supabase/server";
import { CATEGORIES, DISTRICTS, REMOTE } from "@/lib/jobs/taxonomy";

export type FormState = { ok: boolean; error?: string } | null;

const str = (fd: FormData, k: string, max = 200) => String(fd.get(k) ?? "").trim().slice(0, max);
const num = (fd: FormData, k: string) => {
  const n = Number(String(fd.get(k) ?? "").replace(/\s/g, ""));
  return Number.isFinite(n) && n > 0 ? Math.round(n) : null;
};

export async function publishJob(_: FormState, fd: FormData): Promise<FormState> {
  const sb = await supabaseServer();
  if (!sb) return { ok: false, error: "not-ready" };
  const { data } = await sb.auth.getUser();
  if (!data.user) return { ok: false, error: "login" };

  const remote = fd.get("remote") === "on";
  const district = remote ? REMOTE : str(fd, "district");
  const category = str(fd, "category");
  const row = {
    owner_id: data.user.id,
    title: str(fd, "title", 120),
    location: remote ? REMOTE : str(fd, "location", 80),
    district,
    remote,
    category,
    salary_min: num(fd, "salary_min"),
    salary_max: num(fd, "salary_max"),
    contract: str(fd, "contract", 40) || null,
    description: str(fd, "description", 8000),
  };
  if (!row.title || !row.description || (!remote && !(DISTRICTS as readonly string[]).includes(district)) || !CATEGORIES.some((c) => c.id === category))
    return { ok: false, error: "invalid" };
  if (row.salary_min && row.salary_max && row.salary_max < row.salary_min) return { ok: false, error: "invalid" };

  // company_name and status are filled by the database from the owner's profile.
  const { error } = await sb.from("jobs").insert(row);
  if (error) return { ok: false, error: "db" };
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function closeJob(fd: FormData) {
  const sb = await supabaseServer();
  if (!sb) return;
  await sb.from("jobs").update({ status: "closed" }).eq("id", str(fd, "id", 64));
  revalidatePath("/", "layout");
}
