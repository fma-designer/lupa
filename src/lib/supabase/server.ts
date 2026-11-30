import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
export const SUPABASE_ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const supabaseReady = Boolean(SUPABASE_URL && SUPABASE_ANON);

/** Server client bound to the visitor's session cookies. Null until Supabase is configured. */
export async function supabaseServer() {
  if (!supabaseReady) return null;
  const store = await cookies();
  return createServerClient(SUPABASE_URL!, SUPABASE_ANON!, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // Called from a Server Component: the middleware refreshes the session instead.
        }
      },
    },
  });
}

/** Anonymous client for public reads (published jobs). */
export function supabasePublic() {
  if (!supabaseReady) return null;
  return createClient(SUPABASE_URL!, SUPABASE_ANON!, { auth: { persistSession: false } });
}
