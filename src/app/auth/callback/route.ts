import { NextResponse, type NextRequest } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";

/** Email confirmation link lands here: exchange the code for a session. */
export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const raw = url.searchParams.get("next") ?? "/pt";
  const next = raw.startsWith("/") && !raw.startsWith("//") ? raw : "/pt";
  if (code) await (await supabaseServer())?.auth.exchangeCodeForSession(code);
  return NextResponse.redirect(new URL(next, url.origin));
}
