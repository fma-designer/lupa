import { NextResponse, type NextRequest } from "next/server";
import { GATE_COOKIE, gateToken } from "@/lib/gate";

const safeNext = (v: string | null) => (v && v.startsWith("/") && !v.startsWith("//") ? v : "/pt");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function page(next: string, error: boolean) {
  return `<!doctype html><html lang="pt-PT"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Lupa · Acesso privado</title><link rel="icon" href="/lupa-mark.svg">
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0069ff;font:400 15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#1a202c;padding:16px}
.c{background:#fff;border-radius:6px;padding:36px 32px;width:100%;max-width:380px;box-shadow:0 20px 50px -20px rgb(15 29 51/.5)}
img{height:30px;display:block;margin-bottom:22px}h1{font-size:20px;margin:0 0 6px}p{margin:0 0 18px;color:#5b6475;font-size:14px}
label{display:grid;gap:6px;font-weight:500;font-size:14px}input{font:inherit;border:1px solid #e5e7ee;border-radius:4px;padding:11px 12px}
input:focus{outline:2px solid #0069ff;outline-offset:-1px}button{margin-top:14px;width:100%;min-height:46px;border:0;border-radius:4px;background:#0069ff;color:#fff;font:600 16px system-ui,sans-serif;cursor:pointer}
button:hover{background:#0054cc}.e{color:#c62828;font-size:13px;margin:10px 0 0}
</style></head><body><main class="c"><img src="/lupa-logo.svg" alt="Lupa"><h1>Acesso privado</h1><p>Este site ainda está em pré-visualização. Escreva a palavra-passe para entrar.</p>
<form method="post"><input type="hidden" name="next" value="${esc(next)}"><label>Palavra-passe<input type="password" name="password" required autofocus autocomplete="current-password"></label>
${error ? '<p class="e" role="alert">Palavra-passe errada. Tente de novo.</p>' : ""}<button type="submit">Entrar</button></form></main></body></html>`;
}

const html = (body: string, status = 200) => new NextResponse(body, { status, headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex, nofollow", "cache-control": "no-store" } });

export function GET(req: NextRequest) {
  if (!process.env.SITE_PASSWORD) return NextResponse.redirect(new URL("/pt", req.url));
  return html(page(safeNext(req.nextUrl.searchParams.get("next")), false));
}

export async function POST(req: NextRequest) {
  const pass = process.env.SITE_PASSWORD;
  const fd = await req.formData();
  const next = safeNext(String(fd.get("next") ?? ""));
  if (!pass) return NextResponse.redirect(new URL(next, req.url), 303);
  if (String(fd.get("password") ?? "") !== pass) {
    await new Promise((r) => setTimeout(r, 800)); // slow down guessing
    return html(page(next, true), 401);
  }
  const res = NextResponse.redirect(new URL(next, req.url), 303);
  res.cookies.set(GATE_COOKIE, await gateToken(pass), { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 30 });
  return res;
}
