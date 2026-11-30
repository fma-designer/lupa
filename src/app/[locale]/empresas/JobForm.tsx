"use client";
import { useActionState, useState } from "react";
import { publishJob, type FormState } from "./actions";

type T = Record<string, string>;
const ERR: Record<string, { pt: string; en: string }> = {
  invalid: { pt: "Verifique o título, a categoria, o distrito, o salário e a descrição.", en: "Check the title, category, district, salary and description." },
  db: { pt: "Não foi possível publicar. Tente de novo.", en: "Could not publish. Please try again." },
  login: { pt: "A sessão terminou. Entre de novo.", en: "Your session ended. Please sign in again." },
  "not-ready": { pt: "A base de dados ainda não está ligada.", en: "The database is not connected yet." },
};

export function JobForm({ t, locale, cats, districts }: { t: T; locale: "pt" | "en"; cats: { v: string; label: string }[]; districts: readonly string[] }) {
  const [state, action, pending] = useActionState<FormState, FormData>(publishJob, null);
  const [remote, setRemote] = useState(false);
  return (
    <form action={action} className="auth jf">
      <label className="full">
        {t.jobTitle}
        <input name="title" required maxLength={120} />
      </label>
      <label>
        {t.category}
        <select name="category" required defaultValue="">
          <option value="" disabled />
          {cats.map((c) => <option key={c.v} value={c.v}>{c.label}</option>)}
        </select>
      </label>
      <label>
        {t.contract}
        <input name="contract" maxLength={40} placeholder="Full-time" />
      </label>
      <label className="ckrow full">
        <input type="checkbox" name="remote" checked={remote} onChange={(e) => setRemote(e.target.checked)} />
        {t.remote}
      </label>
      {!remote && (
        <>
          <label>
            {t.location}
            <input name="location" required maxLength={80} />
          </label>
          <label>
            {t.district}
            <select name="district" required defaultValue="">
              <option value="" disabled />
              {districts.map((d) => <option key={d}>{d}</option>)}
            </select>
          </label>
        </>
      )}
      <label>
        {t.salaryMin}
        <input name="salary_min" inputMode="numeric" />
      </label>
      <label>
        {t.salaryMax}
        <input name="salary_max" inputMode="numeric" />
      </label>
      <label className="full">
        {t.description}
        <textarea name="description" required rows={8} maxLength={8000} aria-describedby="dh" />
        <small id="dh" className="fine">{t.descHint}</small>
      </label>
      <div className="full">
        <button className="btn b" type="submit" disabled={pending}>{t.publish}</button>
        <div aria-live="polite">
          {state?.ok && <p className="msg ok">{t.saved}</p>}
          {state && !state.ok && <p className="msg err">{ERR[state.error ?? "db"][locale]}</p>}
        </div>
      </div>
    </form>
  );
}
