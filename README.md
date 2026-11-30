# Lupa

Site de ofertas de emprego para Portugal e trabalho remoto, em português e inglês.
Segue a marca e os ecrãs do dono do projeto (ver `design/lupa-prototipo.html` e `PRODUCT.md`).

## Começar

```bash
npm install
cp .env.example .env.local   # preencher as chaves do Supabase
npm run dev                  # http://localhost:3000
```

Sem chaves do Supabase o site funciona na mesma: mostra as ofertas das fontes públicas e os anúncios de exemplo,
e as páginas de conta explicam que as contas ainda não estão ligadas.

## Base de dados (Supabase)

1. Criar um projeto Supabase numa região da UE.
2. Em SQL Editor, correr `supabase/migrations/0001_init.sql`.
3. Em Authentication > URL Configuration, adicionar `https://<domínio>/auth/callback` aos Redirect URLs.
4. Copiar `Project URL` e `anon key` para `.env.local` (e para a Vercel).

A migração cria perfis (candidato ou empresa), anúncios, candidaturas e alertas por email, todos com Row Level Security:
só empresas publicam, cada empresa gere os seus anúncios e vê as candidaturas que recebe, e os alertas não se leem pela API.

## De onde vêm as ofertas

| Fonte | Tipo | Estado |
| --- | --- | --- |
| Lupa | Anúncios publicados por empresas com conta | Ativo (com Supabase) |
| Remotive | API pública, trabalho remoto, com atribuição | Ativo |
| Jobicy | API pública, trabalho remoto, com atribuição | Ativo |
| Arbeitnow | API pública, só ofertas remotas | Ativo |
| Jooble, Careerjet, Adzuna | APIs de parceiro | Requer conta da Lupa |
| Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Teamtailor, Recruitee | Páginas de carreiras públicas | Próximo passo |
| EURES, IEFP | Acordo institucional | Só com acordo |

Regra: nada de recolha de sites que não o autorizam (Indeed, LinkedIn, agências de trabalho temporário).
Cada fonte está em `src/lib/jobs/sources.ts` e é listada em `/pt/fontes`.
As respostas ficam em cache 6 horas para respeitar os limites pedidos pelas fontes.

## Estrutura

- `src/app/[locale]/` páginas em `pt` e `en`: início, `empregos`, `empregos/[id]`, `favoritos`, `entrar`, `registo`, `empresas`, `fontes`, `legal/*`
- `src/lib/jobs/` tipos, categorias, fontes externas, anúncios de exemplo e pesquisa
- `src/lib/i18n.ts` textos em português e inglês
- `supabase/migrations/` esquema da base de dados

## Antes do lançamento

- Textos legais (termos, privacidade, cookies) revistos por jurista.
- `LUPA_SHOW_EXAMPLES=false` para esconder os anúncios de exemplo.
- Envio dos alertas por email com confirmação (double opt-in).
