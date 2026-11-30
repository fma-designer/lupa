import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

const LOCALES = ["pt", "en"];

export async function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const first = pathname.split("/")[1];

  if (!LOCALES.includes(first)) {
    const en = /^en\b/i.test(req.headers.get("accept-language") ?? "") ? "en" : "pt";
    return NextResponse.redirect(new URL(`/${en}${pathname === "/" ? "" : pathname}${search}`, req.url));
  }

  const headers = new Headers(req.headers);
  headers.set("x-pathname", pathname + search);
  let res = NextResponse.next({ request: { headers } });

  // Keep the Supabase session fresh on every page view.
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (url && key) {
    const sb = createServerClient(url, key, {
      cookies: {
        getAll: () => req.cookies.getAll(),
        setAll: (list) => {
          list.forEach(({ name, value }) => req.cookies.set(name, value));
          res = NextResponse.next({ request: { headers } });
          list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
        },
      },
    });
    await sb.auth.getUser();
  }
  return res;
}

export const config = {
  matcher: ["/((?!_next|api|auth|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|webp|ico|txt|xml)$).*)"],
};
