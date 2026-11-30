import { SOURCES } from "@/lib/jobs/sources";
import { dict, type Locale } from "@/lib/i18n";

export const metadata = { title: "Fontes das ofertas" };

export default async function Sources({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = dict(locale).sources;
  const pt = locale === "pt";
  return (
    <main className="res gut">
      <div className="wrap mid">
        <div className="panel prose">
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
          <h2>Lupa</h2>
          <p>{pt ? "Anúncios publicados por empresas com conta na Lupa." : "Ads published by employers with a Lupa account."}</p>
          {Object.values(SOURCES).map((s) => (
            <div key={s.name}>
              <h2>{s.name}</h2>
              <p>
                {pt ? "Ofertas de trabalho remoto obtidas pela API pública, com ligação para o anúncio original. " : "Remote jobs from the public API, linking to the original ad. "}
                <a href={s.site} target="_blank" rel="noopener">{s.site.replace(/^https?:\/\/(www\.)?/, "")}</a> ·{" "}
                <a href={s.terms} target="_blank" rel="noopener">{pt ? "Termos da API" : "API terms"}</a>
              </p>
            </div>
          ))}
          <h2>{pt ? "Em preparação" : "Coming next"}</h2>
          <p>
            {pt
              ? "Jooble, Careerjet e Adzuna (APIs de parceiro, requerem conta da Lupa), e páginas de carreiras públicas de empresas em Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Teamtailor e Recruitee. EURES e IEFP só mediante acordo."
              : "Jooble, Careerjet and Adzuna (partner APIs that need a Lupa account), and public company career pages on Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Teamtailor and Recruitee. EURES and IEFP only under agreement."}
          </p>
          <p className="muted">
            {pt
              ? "A Lupa não recolhe anúncios de sites que não o autorizam, como Indeed ou LinkedIn."
              : "Lupa does not collect ads from sites that don't allow it, such as Indeed or LinkedIn."}
          </p>
        </div>
      </div>
    </main>
  );
}
