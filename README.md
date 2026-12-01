# CARVALHO. — Portefólio Profissional Oficial

Portefólio pessoal profissional concebido para apresentar projetos tecnológicos, direção criativa, sistemas empresariais e competências multidisciplinares em Portugal.

## Estrutura do Projeto

- `src/data/` — Catálogo tipado dos 5 projetos obrigatórios (`projects.ts`), dados verificados de competências, tecnologias, experiência e estúdio (`portfolioData.ts`) e dicionário bilingue PT-PT / EN (`i18n.ts`).
- `src/utils/` — Lógica pura isolada (filtragem, pesquisa normalizada, navegação entre estudos de caso, resolução de tema e idioma) com testes unitários em `portfolioLogic.test.ts`.
- `src/components/` — Componentes interativos (`MonogramC`, `SpotlightCard`, `MagneticButton`, `InteractiveCursor`, `KineticText`, `CommandPalette`, `LightboxModal`, `Navbar`, `ScrollProgress`, `MotionFramePreview`).
- `src/sections/` — Secções editoriais da página principal.
- `src/pages/` — `HomePage`, `ProjectCaseStudyPage` (`/projetos/:slug`) e `NotFoundPage` (`404`).

## Projetos Incluídos

1. **Shark Store** (Projeto em Destaque) — Branding, identidade visual, direção criativa e motion design.
2. **Shark Control Center** (Projeto em Destaque) — Software, automação, Discord API, gestão de comunidades e moderação (com distinção explícita entre módulos implementados e planeados).
3. **Spawnin Enterprise Systems** — Software empresarial, ERP, CRM, segurança e auditoria.
4. **Sapwin Enterprise Systems** — Gestão empresarial, processos internos e organização.
5. **Txica Moça** — Marca comercial de joalharia em colaboração com ourives externos (identidade visual, monograma e posicionamento comercial).

## Comandos

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento (porta 3000)
npm run dev

# Executar testes unitários
npx --yes tsx --test src/utils/portfolioLogic.test.ts

# Verificação de tipos e build de produção
npm run lint
npm run build
```

## Publicação (Vercel ou equivalente)

O projeto gera uma aplicação estática em `dist/` através de `npm run build`. Para suporte de rotas SPA (`/projetos/:slug`) na Vercel, inclui `vercel.json` com rewrite para `/index.html`.
