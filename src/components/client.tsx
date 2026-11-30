"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { I } from "./Icons";
import { supabaseBrowser, supabaseBrowserReady } from "@/lib/supabase/client";

/* ---------- favourites (kept in this browser; synced to the account later) ---------- */
const KEY = "lupa:favs";
const EVT = "lupa:favs";
const readFavs = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
};
let cache = "[]";
const subscribe = (cb: () => void) => {
  window.addEventListener(EVT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVT, cb);
    window.removeEventListener("storage", cb);
  };
};
const snapshot = () => {
  const v = JSON.stringify(readFavs());
  if (v !== cache) cache = v;
  return cache;
};
export const useFavs = () => JSON.parse(useSyncExternalStore(subscribe, snapshot, () => "[]")) as string[];
const toggleFav = (id: string) => {
  const f = readFavs();
  const next = f.includes(id) ? f.filter((x) => x !== id) : [...f, id];
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  window.dispatchEvent(new Event(EVT));
};

export function FavButton({ id, label, square }: { id: string; label: string; square?: boolean }) {
  const on = useFavs().includes(id);
  return (
    <button type="button" className={square ? "sq" : undefined} aria-label={label} aria-pressed={on} onClick={() => toggleFav(id)}>
      <I n="heart" />
    </button>
  );
}

export function FavCount() {
  const n = useFavs().length;
  return n ? <span className="dot">{n}</span> : null;
}

export function ShareButton({ path, label, done }: { path: string; label: string; done: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      aria-label={ok ? done : label}
      title={ok ? done : label}
      style={ok ? { color: "var(--link)" } : undefined}
      onClick={() => {
        navigator.clipboard?.writeText(location.origin + path).then(() => setOk(true), () => {});
      }}
    >
      <I n="share" />
    </button>
  );
}

/* ---------- mobile menu ---------- */
export function MobileMenu({ label, children }: { label: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  return (
    <>
      <button className="ib menu" type="button" aria-expanded={open} aria-controls="mm" aria-label={label} onClick={() => setOpen(!open)}>
        <I n={open ? "x" : "menu"} />
      </button>
      <div className="wrap mm" id="mm" hidden={!open}>
        {children}
      </div>
    </>
  );
}

/* ---------- results filters: every change updates the URL ---------- */
type Opt = { v: string; label: string };
export function Filters(props: {
  t: { search: string; noTerms: string; date: string; dates: string[]; cats: string; locs: string; all: string; clear: string; remove: string; filters: string };
  cats: Opt[];
  locs: Opt[];
}) {
  const { t } = props;
  const router = useRouter();
  const path = usePathname();
  const sp = useSearchParams();
  const [open, setOpen] = useState(false);
  const go = (mut: (p: URLSearchParams) => void) => {
    const p = new URLSearchParams(sp.toString());
    mut(p);
    p.delete("page");
    [...p.keys()].forEach((k) => !p.get(k) && p.delete(k));
    setOpen(false);
    router.push(`${path}${p.size ? "?" + p : ""}`, { scroll: false });
  };
  const list = (k: string) => sp.getAll(k);
  const toggle = (k: string, v: string) =>
    go((p) => {
      const cur = p.getAll(k);
      p.delete(k);
      (cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]).forEach((x) => p.append(k, x));
    });
  const chips = (["q", "w"] as const).map((k) => [k, sp.get(k)] as const).filter(([, v]) => v);
  const date = Number(sp.get("date") || 0);
  const group = (title: string, k: string, opts: Opt[]) => (
    <div className="grp">
      <h4>
        {title}
        <button type="button" aria-label={`${t.clear}: ${title}`} onClick={() => go((p) => p.delete(k))}>
          <I n="minus" size={12} />
        </button>
      </h4>
      <label>
        <input type="checkbox" checked={!list(k).length} onChange={() => go((p) => p.delete(k))} />
        {t.all}
      </label>
      {opts.map((o) => (
        <label key={o.v}>
          <input type="checkbox" checked={list(k).includes(o.v)} onChange={() => toggle(k, o.v)} />
          {o.label}
        </label>
      ))}
    </div>
  );
  return (
    <>
      <button className="btn o ftog" type="button" aria-expanded={open} aria-controls="fl" onClick={() => setOpen(!open)}>
        <I n="filter" />
        {t.filters}
      </button>
      <aside className={`fl${open ? " open" : ""}`} id="fl" aria-label={t.filters}>
        <div className="grp">
          <h4>{t.search}</h4>
          <div className="chips">
            {chips.length ? (
              chips.map(([k, v]) => (
                <button key={k} type="button" className="chip" aria-label={`${t.remove}: ${v}`} onClick={() => go((p) => p.delete(k))}>
                  {v}
                  <I n="x" />
                </button>
              ))
            ) : (
              <span style={{ color: "var(--ink3)", fontSize: 12 }}>{t.noTerms}</span>
            )}
          </div>
        </div>
        <div className="grp">
          <h4>{t.date}</h4>
          {t.dates.map((d, i) => (
            <label key={d}>
              <input type="radio" name="date" checked={date === i} onChange={() => go((p) => (i ? p.set("date", String(i)) : p.delete("date")))} />
              {d}
            </label>
          ))}
        </div>
        {group(t.cats, "cat", props.cats)}
        {group(t.locs, "loc", props.locs)}
      </aside>
    </>
  );
}

/* ---------- email alert ---------- */
export function MailAlert({ t, query }: { t: { title: string; email: string; news: string; terms: string; go: string; bad: string; needTerms: string; ok: string; soon: string }; query?: string }) {
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  return (
    <section className="mail">
      <h3>{t.title}</h3>
      <form
        noValidate
        onSubmit={async (e) => {
          e.preventDefault();
          const f = e.currentTarget;
          const email = (f.elements.namedItem("email") as HTMLInputElement).value.trim();
          const terms = (f.elements.namedItem("terms") as HTMLInputElement).checked;
          const news = (f.elements.namedItem("news") as HTMLInputElement).checked;
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setMsg({ ok: false, text: t.bad });
          if (!terms) return setMsg({ ok: false, text: t.needTerms });
          const sb = supabaseBrowser();
          if (!sb) return setMsg({ ok: true, text: t.soon });
          const { error } = await sb.from("alerts").insert({ email, query: query ?? "", marketing: news });
          setMsg(error ? { ok: false, text: t.soon } : { ok: true, text: t.ok });
        }}
      >
        <label className="in">
          <I n="mail" />
          <input type="email" name="email" placeholder={t.email} aria-label={t.email} autoComplete="email" />
        </label>
        <label className="ck">
          <input type="checkbox" name="news" />
          {t.news}
        </label>
        <label className="ck">
          <input type="checkbox" name="terms" />
          {t.terms}
        </label>
        <button className="btn b" type="submit">
          {t.go}
        </button>
        <div aria-live="polite">{msg && <p className={`msg ${msg.ok ? "ok" : "err"}`}>{msg.text}</p>}</div>
      </form>
    </section>
  );
}

/* ---------- apply to a job published on Lupa ---------- */
export function ApplyButton({ jobId, t, loginHref }: { jobId: string; t: { apply: string; applied: string; loginToApply: string }; loginHref: string }) {
  const [state, setState] = useState<"idle" | "sent" | "login" | "error">("idle");
  return (
    <>
      <button
        type="button"
        className="btn b"
        disabled={state === "sent"}
        onClick={async () => {
          const sb = supabaseBrowser();
          const user = sb && (await sb.auth.getUser()).data.user;
          if (!sb || !user) return setState("login");
          const { error } = await sb.from("applications").insert({ job_id: jobId, candidate_id: user.id });
          setState(error && error.code !== "23505" ? "error" : "sent");
        }}
      >
        {state === "sent" ? t.applied : t.apply}
      </button>
      {state === "login" && (
        <p className="applied err">
          <a href={loginHref}>{t.loginToApply}</a>
        </p>
      )}
    </>
  );
}

/* ---------- sign in / sign up ---------- */
export function AuthForm({ mode, locale, t, links }: { mode: "login" | "signup"; locale: string; t: Record<string, string>; links: { other: string; next: string } }) {
  const [role, setRole] = useState<"candidate" | "employer">("candidate");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  if (!supabaseBrowserReady) return <p className="notice">{t.notReady}</p>;
  return (
    <form
      className="auth"
      onSubmit={async (e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const email = String(fd.get("email")), password = String(fd.get("password"));
        const sb = supabaseBrowser()!;
        setBusy(true);
        setMsg(null);
        if (mode === "login") {
          const { error } = await sb.auth.signInWithPassword({ email, password });
          setBusy(false);
          if (error) return setMsg({ ok: false, text: t.error });
          router.push(links.next);
          router.refresh();
        } else {
          const { error } = await sb.auth.signUp({
            email,
            password,
            options: {
              emailRedirectTo: `${location.origin}/auth/callback?next=${encodeURIComponent(links.next)}`,
              data: { role, full_name: fd.get("name"), company_name: fd.get("company") || null, locale },
            },
          });
          setBusy(false);
          setMsg(error ? { ok: false, text: t.error } : { ok: true, text: t.checkEmail });
        }
      }}
    >
      {mode === "signup" && (
        <fieldset className="seg">
          <legend>{t.iam}</legend>
          {(["candidate", "employer"] as const).map((r) => (
            <label key={r}>
              <input type="radio" name="role" value={r} checked={role === r} onChange={() => setRole(r)} />
              <span>{t[r]}</span>
            </label>
          ))}
        </fieldset>
      )}
      {mode === "signup" && (
        <label>
          {t.name}
          <input name="name" required autoComplete="name" />
        </label>
      )}
      {mode === "signup" && role === "employer" && (
        <label>
          {t.company}
          <input name="company" required autoComplete="organization" />
        </label>
      )}
      <label>
        {t.email}
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        {t.password}
        <input name="password" type="password" required minLength={8} autoComplete={mode === "login" ? "current-password" : "new-password"} />
      </label>
      <button className="btn b" type="submit" disabled={busy}>
        {mode === "login" ? t.login : t.signup}
      </button>
      {mode === "signup" && <p className="fine">{t.terms}</p>}
      <div aria-live="polite">{msg && <p className={`msg ${msg.ok ? "ok" : "err"}`}>{msg.text}</p>}</div>
      <p className="fine">
        {mode === "login" ? t.noAccount : t.haveAccount} <a href={links.other}>{mode === "login" ? t.signup : t.login}</a>
      </p>
    </form>
  );
}

export function LogoutButton({ label }: { label: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      className="linkbtn"
      onClick={async () => {
        await supabaseBrowser()?.auth.signOut();
        router.refresh();
      }}
    >
      {label}
    </button>
  );
}
