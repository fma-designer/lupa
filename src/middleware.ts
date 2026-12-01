import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { GATE_COOKIE, gateToken } from "./lib/gate";

const LOCALES = ["pt", "en"];

export async function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const first = pathname.split("/")[1];

  // Private preview gate (set SITE_PASSWORD in Vercel to turn it on).
  const pass = process.env.SITE_PASSWORD;
  if (pass && pathname !== "/acesso") {
    const ok = req.cookies.get(GATE_COOKIE)?.value === (await gateToken(pass));
    if (!ok) {
      if (first === "api" || first === "auth" || /\.(xml|txt)$/.test(pathname)) return new NextResponse("Private", { status: 401 });
      const to = new URL("/acesso", req.url);
      to.searchParams.set("next", pathname + search);
      return NextResponse.redirect(to);
    }
  }
  if (pathname === "/acesso" || first === "api" || first === "auth" || /\.(xml|txt)$/.test(pathname)) {
    const r = NextResponse.next();
    if (pass) r.headers.set("X-Robots-Tag", "noindex, nofollow");
    return r;
  }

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
  if (pass) res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|webp|ico)$).*)"],
};
