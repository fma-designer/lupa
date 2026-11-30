export const LOCALES = ["pt", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const isLocale = (l: string): l is Locale => (LOCALES as readonly string[]).includes(l);

const pt = {
  nav: { jobs: "Empregos", homes: "Casas", cars: "Automóveis", travel: "Viagens", courses: "Cursos", soon: "Brevemente", login: "Entrar", signup: "Registo", favorites: "Favoritos", notifications: "Notificações", menu: "Menu", account: "A minha conta", employers: "Área de empresas", logout: "Sair" },
  hero: { kicker: "Todos os anúncios num único site", title: "Que emprego procuras?", count: (n: number) => `${n.toLocaleString("pt-PT")} ofertas disponíveis agora` },
  search: { what: "Profissão, palavra-chave ou empresa", where: "Cidade, distrito ou remoto", go: "Pesquisar" },
  home: { categories: "Categorias de emprego", locations: "Localização", newest: "Novos anúncios", all: "Ver todos", remote: "Remoto (todo o mundo)" },
  card: { featured: "Destaque", view: "Ver anúncio", save: "Guardar nos favoritos", share: "Copiar link do anúncio", copied: "Link copiado", example: "Exemplo" },
  results: {
    found: (n: number) => `${n.toLocaleString("pt-PT")} ${n === 1 ? "anúncio encontrado" : "anúncios encontrados"}`,
    search: "Pesquisa", noTerms: "Sem termos", date: "Data de publicação", dates: ["Todos", "Últimas 24 horas", "Última semana", "Último mês"],
    cats: "Categorias", locs: "Localização", all: "Todos", clear: "Limpar", remove: "Remover", filters: "Filtros",
    empty: "Sem anúncios para esta pesquisa", emptyHint: "Experimente outra localidade ou limpe os filtros.", clearAll: "Limpar filtros",
    prev: "Anterior", next: "Seguinte", pages: "Páginas",
  },
  mail: { title: "Recebe as ofertas de emprego no email", email: "Email", news: "Quero receber as ofertas e comunicações", terms: "Aceito os Termos e a Política de Privacidade da Lupa", go: "Receber ofertas", bad: "Escreva um email válido, por exemplo nome@exemplo.pt.", needTerms: "Para continuar, aceite os Termos e a Política de Privacidade.", ok: "Alerta guardado. Vai receber as novas ofertas neste email.", soon: "Os alertas por email ficam ativos quando a conta de envio estiver ligada." },
  ad: "Espaço publicitário",
  job: {
    back: "Voltar aos resultados", noSalary: "Salário não indicado", perMonth: "/mês", perYear: "/ano", apply: "Candidatar-se", applyAt: (s: string) => `Candidatar-se em ${s}`,
    applied: "Candidatura enviada", share: "Partilhar anúncio", via: (s: string) => `Anúncio via ${s}`, published: "Publicado na Lupa", example: "Anúncio de exemplo para demonstração",
    loginToApply: "Entre na sua conta para se candidatar.", remote: "Remoto", source: "Ver o anúncio original",
  },
  auth: {
    login: "Entrar", signup: "Criar conta", email: "Email", password: "Palavra-passe", name: "Nome", company: "Nome da empresa",
    iam: "Sou", candidate: "Candidato", employer: "Empresa", noAccount: "Ainda não tem conta?", haveAccount: "Já tem conta?",
    checkEmail: "Enviámos um email de confirmação. Abra o link para ativar a conta.", notReady: "As contas ficam ativas assim que a base de dados da Lupa estiver ligada.", error: "Não foi possível continuar. Verifique os dados e tente de novo.",
    terms: "Ao criar conta aceita os Termos e a Política de Privacidade.",
  },
  employer: {
    title: "Área de empresas", intro: "Publique anúncios e acompanhe as candidaturas.", needLogin: "Entre com uma conta de empresa para publicar anúncios.", notEmployer: "Esta conta é de candidato. Crie uma conta de empresa para publicar.",
    newJob: "Publicar anúncio", jobTitle: "Título da função", location: "Localidade", district: "Distrito", remote: "Trabalho remoto", category: "Categoria", salaryMin: "Salário mínimo (€/mês)", salaryMax: "Salário máximo (€/mês)", contract: "Tipo de contrato",
    description: "Descrição", descHint: "Uma ideia por linha. Comece uma linha com \"- \" para criar uma lista.", publish: "Publicar", mine: "Os seus anúncios", none: "Ainda não publicou anúncios.", applicants: (n: number) => `${n} ${n === 1 ? "candidatura" : "candidaturas"}`, saved: "Anúncio publicado.", close: "Fechar anúncio", closed: "Fechado",
  },
  favs: { title: "Favoritos", empty: "Ainda não guardou anúncios. Toque no coração de um anúncio para o guardar aqui.", loading: "A carregar…" },
  sources: { title: "De onde vêm as ofertas", intro: "A Lupa só mostra ofertas publicadas diretamente na Lupa ou obtidas de fontes que autorizam a sua divulgação. Cada anúncio indica a origem e leva ao anúncio original." },
  footer: { tagline: "Todas as ofertas de emprego num único site", explore: "Explorar", legal: "Legais", support: "Suporte", follow: "Siga-nos", terms: "Termos de Utilização", privacy: "Política de Privacidade", cookies: "Política de Cookies", sources: "Fontes das ofertas", about: "Sobre nós", contact: "Contactos", pricing: "Preços para empresas", rights: "Todos os direitos reservados." },
};

type Dict = typeof pt;

const en: Dict = {
  nav: { jobs: "Jobs", homes: "Homes", cars: "Cars", travel: "Travel", courses: "Courses", soon: "Coming soon", login: "Sign in", signup: "Sign up", favorites: "Favourites", notifications: "Notifications", menu: "Menu", account: "My account", employers: "For employers", logout: "Sign out" },
  hero: { kicker: "Every job ad in one place", title: "What job are you looking for?", count: (n: number) => `${n.toLocaleString("en-GB")} jobs available now` },
  search: { what: "Job title, keyword or company", where: "City, district or remote", go: "Search" },
  home: { categories: "Job categories", locations: "Location", newest: "New ads", all: "See all", remote: "Remote (worldwide)" },
  card: { featured: "Featured", view: "View ad", save: "Save to favourites", share: "Copy link to ad", copied: "Link copied", example: "Example" },
  results: {
    found: (n: number) => `${n.toLocaleString("en-GB")} ${n === 1 ? "ad found" : "ads found"}`,
    search: "Search", noTerms: "No terms", date: "Date posted", dates: ["Any time", "Last 24 hours", "Last week", "Last month"],
    cats: "Categories", locs: "Location", all: "All", clear: "Clear", remove: "Remove", filters: "Filters",
    empty: "No ads match this search", emptyHint: "Try another place or clear the filters.", clearAll: "Clear filters",
    prev: "Previous", next: "Next", pages: "Pages",
  },
  mail: { title: "Get new jobs by email", email: "Email", news: "Send me jobs and news", terms: "I accept Lupa's Terms and Privacy Policy", go: "Get jobs", bad: "Enter a valid email, for example name@example.com.", needTerms: "To continue, accept the Terms and Privacy Policy.", ok: "Alert saved. New jobs will arrive at this email.", soon: "Email alerts start once the sending account is connected." },
  ad: "Advertising space",
  job: {
    back: "Back to results", noSalary: "Salary not stated", perMonth: "/month", perYear: "/year", apply: "Apply", applyAt: (s: string) => `Apply on ${s}`,
    applied: "Application sent", share: "Share this ad", via: (s: string) => `Ad via ${s}`, published: "Published on Lupa", example: "Example ad for demonstration",
    loginToApply: "Sign in to apply.", remote: "Remote", source: "See the original ad",
  },
  auth: {
    login: "Sign in", signup: "Create account", email: "Email", password: "Password", name: "Name", company: "Company name",
    iam: "I am", candidate: "Job seeker", employer: "Employer", noAccount: "No account yet?", haveAccount: "Already have an account?",
    checkEmail: "We sent you a confirmation email. Open the link to activate your account.", notReady: "Accounts go live once Lupa's database is connected.", error: "Something went wrong. Check your details and try again.",
    terms: "By creating an account you accept the Terms and Privacy Policy.",
  },
  employer: {
    title: "For employers", intro: "Publish ads and follow applications.", needLogin: "Sign in with an employer account to publish ads.", notEmployer: "This is a job seeker account. Create an employer account to publish.",
    newJob: "Publish an ad", jobTitle: "Job title", location: "Town", district: "District", remote: "Remote work", category: "Category", salaryMin: "Minimum salary (€/month)", salaryMax: "Maximum salary (€/month)", contract: "Contract type",
    description: "Description", descHint: "One idea per line. Start a line with \"- \" to make a list.", publish: "Publish", mine: "Your ads", none: "You haven't published any ads yet.", applicants: (n: number) => `${n} ${n === 1 ? "application" : "applications"}`, saved: "Ad published.", close: "Close ad", closed: "Closed",
  },
  favs: { title: "Favourites", empty: "No saved ads yet. Tap the heart on an ad to keep it here.", loading: "Loading…" },
  sources: { title: "Where the jobs come from", intro: "Lupa only shows jobs published directly on Lupa or taken from sources that allow them to be shared. Every ad names its source and links to the original." },
  footer: { tagline: "Every job ad in one place", explore: "Explore", legal: "Legal", support: "Support", follow: "Follow us", terms: "Terms of use", privacy: "Privacy policy", cookies: "Cookie policy", sources: "Job sources", about: "About us", contact: "Contact", pricing: "Pricing for employers", rights: "All rights reserved." },
};

export const dict = (l: Locale): Dict => (l === "en" ? en : pt);
export type { Dict };

export function fmtDate(iso: string, l: Locale) {
  return new Date(iso).toLocaleDateString(l === "en" ? "en-GB" : "pt-PT", { day: "2-digit", month: "2-digit", year: "numeric" }).replace(/\//g, "-");
}

export function fmtSalary(s: NonNullable<import("./jobs/types").Job["salary"]>, l: Locale) {
  const loc = l === "en" ? "en-GB" : "pt-PT";
  const f = (n: number) => new Intl.NumberFormat(loc, { style: "currency", currency: s.currency, maximumFractionDigits: 0 }).format(n);
  const d = dict(l).job;
  return `${f(s.min)}${s.max ? ` – ${f(s.max)}` : ""}${s.period === "month" ? d.perMonth : d.perYear}`;
}

/** Drop function entries so a dictionary section can be passed to a Client Component. */
export function plain<T extends object>(o: T) {
  return Object.fromEntries(Object.entries(o).filter(([, v]) => typeof v !== "function")) as { [K in keyof T as T[K] extends (...a: never[]) => unknown ? never : K]: T[K] };
}
