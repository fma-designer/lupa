import type { Job } from "./types";

/**
 * Example Portuguese jobs, clearly labelled as examples in the interface.
 * They keep the site useful before employers publish real ads. Turn them off
 * with LUPA_SHOW_EXAMPLES=false.
 */
type Seed = Omit<Job, "id" | "source" | "postedAt" | "remote" | "body"> & {
  n: number;
  daysAgo: number;
  req: string[];
  tasks: string[];
};

const seeds: Seed[] = [
  { n: 1, title: "Canalizador", company: "Obras Vouga", location: "Albergaria-a-Velha", district: "Aveiro", category: "construcao", daysAgo: 0, featured: true, salary: { min: 900, max: 1150, currency: "EUR", period: "month" }, contract: "Full-time", excerpt: "Empresa do setor da construção civil e obras públicas procura canalizador para equipas de manutenção.", req: ["Escolaridade mínima 9.º ano", "Carta de condução de ligeiros"], tasks: ["Instalação e reparação de redes de água e esgotos", "Leitura de projetos de canalização"] },
  { n: 2, title: "Técnico(a) de Farmácia Comunitária", company: "Farmácia Central", color: "#0a8f6a", location: "Caldas da Rainha", district: "Leiria", category: "saude", daysAgo: 0, contract: "Full-time", excerpt: "Farmácia comunitária procura técnico(a) de farmácia para atendimento e gestão de stock.", req: ["Licenciatura em Farmácia", "Inscrição na Ordem"], tasks: ["Atendimento ao público", "Gestão de encomendas e stock"] },
  { n: 3, title: "Eletricista Industrial (M/F)", company: "Metalúrgica do Lima", location: "Viana do Castelo", district: "Viana do Castelo", category: "industria", daysAgo: 1, featured: true, salary: { min: 750, max: 1000, currency: "EUR", period: "month" }, contract: "Full-time", excerpt: "Empresa industrial procura eletricista para manutenção de linhas de produção.", req: ["Curso profissional de eletricidade", "Experiência em quadros industriais"], tasks: ["Manutenção preventiva e corretiva", "Leitura de esquemas elétricos"] },
  { n: 4, title: "Rececionista de Hotel (PT/EN)", company: "Hotel Ribeira", color: "#b4553b", location: "Porto", district: "Porto", category: "restauracao-turismo", daysAgo: 1, salary: { min: 850, max: 950, currency: "EUR", period: "month" }, contract: "Turnos", excerpt: "Hotel de 4 estrelas na Ribeira procura rececionista com inglês fluente.", req: ["Português e inglês fluentes", "Disponibilidade para turnos"], tasks: ["Check-in e check-out", "Reservas e apoio a hóspedes"] },
  { n: 5, title: "Operador(a) de Armazém", company: "LogiNorte", color: "#5b3fd1", location: "Maia", district: "Porto", category: "distribuicao", daysAgo: 2, salary: { min: 870, max: 980, currency: "EUR", period: "month" }, contract: "Turnos", excerpt: "Centro de distribuição procura operadores de armazém. Formação dada pela empresa.", req: ["Sem experiência obrigatória", "Carta de empilhador é uma vantagem"], tasks: ["Receção e arrumação de mercadoria", "Preparação de encomendas"] },
  { n: 6, title: "Cabeleireiro(a)", company: "Studio Alameda", location: "Lisboa", district: "Lisboa", category: "outros", daysAgo: 3, contract: "Part-time", excerpt: "Salão no centro de Lisboa procura cabeleireiro(a) com experiência em coloração.", req: ["2 anos de experiência", "Portefólio de trabalhos"], tasks: ["Cortes, coloração e tratamentos", "Aconselhamento a clientes"] },
  { n: 7, title: "Técnico(a) de Contabilidade", company: "Gesconta", color: "#0b6e99", location: "Braga", district: "Braga", category: "financas", daysAgo: 4, salary: { min: 1100, max: 1400, currency: "EUR", period: "month" }, contract: "Full-time", excerpt: "Gabinete de contabilidade procura técnico(a) para carteira de 25 clientes PME.", req: ["Licenciatura em Contabilidade", "Conhecimentos de Primavera"], tasks: ["Lançamentos e reconciliações", "Apoio ao fecho mensal"] },
  { n: 8, title: "Assistente Administrativo(a)", company: "Clínica Mondego", color: "#c0396b", location: "Coimbra", district: "Coimbra", category: "administrativo", daysAgo: 6, salary: { min: 820, max: 900, currency: "EUR", period: "month" }, contract: "Full-time", excerpt: "Clínica procura assistente para receção, marcações e faturação.", req: ["12.º ano", "Experiência em atendimento"], tasks: ["Marcação de consultas", "Faturação e arquivo"] },
  { n: 9, title: "Professor(a) de Inglês", company: "Escola Atlântico", color: "#2f7a3a", location: "Faro", district: "Faro", category: "educacao", daysAgo: 9, contract: "Part-time", excerpt: "Centro de línguas procura professor(a) de inglês para turmas de adultos.", req: ["Licenciatura em Línguas", "Certificado CELTA é uma vantagem"], tasks: ["Aulas de grupo", "Preparação de materiais"] },
  { n: 10, title: "Comercial de Terreno", company: "AgroSul", color: "#8a6a12", location: "Évora", district: "Évora", category: "comercial", daysAgo: 12, salary: { min: 1000, max: 1300, currency: "EUR", period: "month" }, contract: "Full-time", excerpt: "Empresa de produtos agrícolas procura comercial para a região do Alentejo.", req: ["Carta de condução", "Experiência em vendas"], tasks: ["Visitas a clientes", "Gestão de carteira"] },
  { n: 11, title: "Enfermeiro(a)", company: "Hospital Atlântico", color: "#2c6e9b", location: "Setúbal", district: "Setúbal", category: "saude", daysAgo: 20, salary: { min: 1600, max: 2000, currency: "EUR", period: "month" }, contract: "Turnos", excerpt: "Hospital procura enfermeiros para serviço de medicina interna.", req: ["Cédula da Ordem dos Enfermeiros", "Disponibilidade para turnos"], tasks: ["Cuidados de enfermagem", "Registo clínico"] },
];

export function sampleJobs(now = new Date()): Job[] {
  return seeds.map(({ n, daysAgo, req, tasks, ...s }) => ({
    ...s,
    id: `exemplo-${n}`,
    source: "exemplo",
    remote: false,
    postedAt: new Date(now.getTime() - daysAgo * 86400000).toISOString(),
    body: [s.excerpt, ...req.map((r) => `- ${r}`), "Função:", ...tasks.map((t) => `- ${t}`)],
  }));
}
