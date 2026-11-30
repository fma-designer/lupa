export const CATEGORIES = [
  { id: "administrativo", pt: "Administrativo", en: "Administration" },
  { id: "agricultura", pt: "Agricultura", en: "Agriculture" },
  { id: "apoio-cliente", pt: "Apoio ao cliente", en: "Customer support" },
  { id: "comercial", pt: "Comercial", en: "Sales" },
  { id: "construcao", pt: "Construção e Manutenção", en: "Construction and maintenance" },
  { id: "financas", pt: "Contabilidade e Finanças", en: "Accounting and finance" },
  { id: "design-marketing", pt: "Design e Marketing", en: "Design and marketing" },
  { id: "distribuicao", pt: "Distribuição", en: "Logistics" },
  { id: "educacao", pt: "Educação", en: "Education" },
  { id: "engenharia", pt: "Engenharia", en: "Engineering" },
  { id: "gestao", pt: "Gestão", en: "Management" },
  { id: "industria", pt: "Indústria", en: "Manufacturing" },
  { id: "it", pt: "IT Informática", en: "IT and software" },
  { id: "juridico", pt: "Jurídico", en: "Legal" },
  { id: "rh", pt: "Recursos Humanos", en: "Human resources" },
  { id: "restauracao-turismo", pt: "Restauração e Turismo", en: "Hospitality and tourism" },
  { id: "saude", pt: "Saúde", en: "Health" },
  { id: "seguranca", pt: "Segurança", en: "Security" },
  { id: "telecom", pt: "Telecomunicações", en: "Telecommunications" },
  { id: "outros", pt: "Outros", en: "Other" },
] as const;

export const DISTRICTS = [
  "Aveiro", "Açores", "Beja", "Braga", "Bragança", "Castelo Branco", "Coimbra", "Évora", "Faro", "Guarda",
  "Leiria", "Lisboa", "Madeira", "Portalegre", "Porto", "Santarém", "Setúbal", "Viana do Castelo", "Vila Real", "Viseu",
] as const;

export const REMOTE = "Remoto";

export const catName = (id: string, locale: string) => {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? (locale === "en" ? c.en : c.pt) : id;
};

/** Best-effort mapping of a foreign source's category text to a Lupa category id. */
export function guessCategory(text: string): string {
  const t = text.toLowerCase();
  const rules: [RegExp, string][] = [
    [/sales|business development|account exec|vertrieb/, "comercial"],
    [/software|developer|engineer.*(software|data|backend|frontend)|devops|data|programm|\bit\b|\bqa\b|sysadmin|cloud/, "it"],
    [/design|marketing|seo|content|copywrit|brand|social media/, "design-marketing"],
    [/support|customer|success|service/, "apoio-cliente"],
    [/finance|accounting|account|tax|controll/, "financas"],
    [/hr|human resources|recruit|people|talent/, "rh"],
    [/legal|lawyer|compliance/, "juridico"],
    [/teach|education|tutor|instructor/, "educacao"],
    [/health|medical|nurse|doctor|pharma|care/, "saude"],
    [/product|project|manager|management|operations|lead/, "gestao"],
    [/engineer/, "engenharia"],
    [/logistic|supply chain|warehouse/, "distribuicao"],
    [/writing|translat|admin|assistant|virtual/, "administrativo"],
  ];
  return rules.find(([r]) => r.test(t))?.[1] ?? "outros";
}
