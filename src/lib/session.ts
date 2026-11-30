import { supabaseServer } from "./supabase/server";

export type SessionUser = { id: string; email: string; role: "candidate" | "employer"; companyName: string | null };

export async function getSessionUser(): Promise<SessionUser | null> {
  const sb = await supabaseServer();
  if (!sb) return null;
  const { data } = await sb.auth.getUser();
  const u = data.user;
  if (!u) return null;
  const { data: p } = await sb.from("profiles").select("role, company_name").eq("id", u.id).maybeSingle();
  return {
    id: u.id,
    email: u.email ?? "",
    role: (p?.role ?? u.user_metadata?.role) === "employer" ? "employer" : "candidate",
    companyName: p?.company_name ?? u.user_metadata?.company_name ?? null,
  };
}
