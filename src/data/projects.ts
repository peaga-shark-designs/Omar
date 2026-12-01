import type { ProjectCaseStudy } from '../types/portfolio';

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'shark-store',
    index: '01',
    slug: 'shark-store',
    title: 'Shark Store',
    featured: true,
    filterCategory: 'branding',
    areas: [
      { pt: 'Branding', en: 'Branding' },
      { pt: 'Identidade Visual', en: 'Visual Identity' },
      { pt: 'Direção Criativa', en: 'Creative Direction' },
      { pt: 'Motion Design', en: 'Motion Design' },
    ],
    statusLabel: { pt: 'Projeto em Destaque · Identidade & Motion', en: 'Featured Project · Identity & Motion' },
    tagline: {
      pt: 'Identidade visual vibrante, banners animados e sistema de comunicação digital com presença cinematográfica.',
      en: 'Vibrant visual identity, animated banners, and a digital communication system with cinematic presence.',
    },
    summary: {
      pt: 'Direção criativa integral para a marca Shark Store, unindo estética digital contemporânea, peças gráficas modulares e motion design orientado para impacto visual imediato.',
      en: 'End-to-end creative direction for the Shark Store brand, uniting contemporary digital aesthetics, modular graphic assets, and motion design built for immediate visual impact.',
    },
    coverImage: '/src/assets/images/shark_store_branding_1796142620634.jpg',
    coverAlt: {
      pt: 'Apresentação editorial da identidade visual e direção criativa do projeto Shark Store',
      en: 'Editorial visual identity and creative direction presentation for Shark Store',
    },
    palette: {
      accent: '#BCFF60',
      accentSoft: 'rgba(188, 255, 96, 0.14)',
      borderGlow: 'rgba(188, 255, 96, 0.45)',
      surfaceTint: 'rgba(188, 255, 96, 0.05)',
    },
    overview: {
      pt: 'A Shark Store representa uma exploração aprofundada de identidade digital comercial, onde tipografia expressiva, geometria angular e ritmo cinematográfico convergem num sistema visual coeso.',
      en: 'Shark Store represents an in-depth exploration of commercial digital identity, where expressive typography, angular geometry, and cinematic rhythm converge into a cohesive visual system.',
    },
    context: {
      pt: 'Comunicar valor num ambiente digital altamente competitivo exige uma assinatura visual reconhecível desde o primeiro segundo — capaz de operar tanto em formatos estáticos como em animações contínuas.',
      en: 'Communicating value in a competitive digital landscape requires a recognizable visual signature from the very first second — capable of performing across both static formats and continuous motion.',
    },
    objectives: [
      { pt: 'Construir uma linguagem gráfica marcante e escalável para canais digitais.', en: 'Build a striking, scalable graphic language for digital channels.' },
      { pt: 'Unificar banners animados, materiais promocionais e peças de identidade sob a mesma grelha.', en: 'Unify animated banners, promotional assets, and identity pieces under one grid.' },
      { pt: 'Assegurar legibilidade e impacto em múltiplos formatos e proporções.', en: 'Ensure legibility and visual impact across multiple formats and aspect ratios.' },
    ],
    problem: {
      pt: 'Materiais digitais dispersos sem coerência tipográfica nem ritmo visual diluem o reconhecimento da marca e enfraquecem a perceção de profissionalismo.',
      en: 'Fragmented digital assets lacking typographic coherence or visual rhythm dilute brand recognition and weaken perceived professionalism.',
    },
    solution: {
      pt: 'Desenvolvimento de um sistema de identidade modular centrado em contrastes profundos, acentos luminosos controlados, composições cinéticas e templates adaptáveis para banners e comunicação.',
      en: 'Development of a modular identity system anchored in deep contrast, controlled luminous accents, kinetic compositions, and adaptable templates for banners and campaigns.',
    },
    personalContribution: {
      pt: 'Direção criativa, desenho do sistema visual, conceção de composições de motion design, definição cromática e estruturação da comunicação visual.',
      en: 'Creative direction, visual system design, motion composition concepts, color architecture, and visual communication structuring.',
    },
    creativeProcess: [
      { pt: 'Definição de posicionamento visual e contraste entre superfícies escuras e acento energético.', en: 'Definition of visual positioning and contrast between dark surfaces and energetic accent tones.' },
      { pt: 'Criação de estudos de grelha modular para banners animados e peças de destaque.', en: 'Creation of modular grid studies for animated banners and featured compositions.' },
      { pt: 'Refinamento de ritmo, transições e hierarquia tipográfica para leitura imediata.', en: 'Refinement of pacing, transitions, and typographic hierarchy for instant readability.' },
    ],
    technologies: ['Canva', 'Motion Design', 'Visual Systems', 'Tailwind CSS'],
    verifiedOutcomes: [
      { pt: 'Sistema visual completo com linguagem coerente entre materiais gráficos e estudos animados.', en: 'Complete visual system establishing coherence across graphic materials and motion studies.' },
      { pt: 'Peças preparadas para aplicação digital contínua com foco em clareza e impacto.', en: 'Assets prepared for continuous digital deployment focused on clarity and impact.' },
    ],
    confirmedLinks: [],
    gallery: [
      {
        id: 'shark-store-hero',
        type: 'image',
        src: '/src/assets/images/shark_store_branding_1796142620634.jpg',
        title: { pt: 'Composição de Identidade Visual', en: 'Visual Identity Composition' },
        caption: { pt: 'Estudo material de contrastes, grelhas técnicas e superfícies escuras.', en: 'Material study of contrast, technical grids, and dark surfaces.' },
      },
      {
        id: 'shark-store-motion',
        type: 'concept-frame',
        conceptId: 'shark-store-motion',
        title: { pt: 'Estudo de Banner Animado & Motion Frame', en: 'Animated Banner & Motion Frame Study' },
        caption: { pt: 'Sequência cinética interativa demonstrando ritmo tipográfico e camadas gráficas.', en: 'Interactive kinetic sequence demonstrating typographic rhythm and graphic layers.' },
      },
    ],
  },
  {
    id: 'shark-control-center',
    index: '02',
    slug: 'shark-control-center',
    title: 'Shark Control Center',
    featured: true,
    filterCategory: 'software',
    areas: [
      { pt: 'Software', en: 'Software' },
      { pt: 'Automação', en: 'Automation' },
      { pt: 'Discord API', en: 'Discord API' },
      { pt: 'Gestão de Comunidades', en: 'Community Management' },
    ],
    statusLabel: { pt: 'Projeto em Destaque · Em Desenvolvimento Ativo', en: 'Featured Project · Active Development' },
    tagline: {
      pt: 'Plataforma centralizada de gestão comunitária, tickets, moderação, automação e auditoria operacional.',
      en: 'Centralized platform for community management, tickets, moderation, automation, and operational auditing.',
    },
    summary: {
      pt: 'Conceção e arquitetura de software para centralizar operações em comunidades digitais via Discord API: estruturação de departamentos, permissões granulares, fluxos de atendimento e proteção automatizada.',
      en: 'Software architecture and design to centralize digital community operations via Discord API: department structuring, granular permissions, ticket workflows, and automated protection.',
    },
    coverImage: '/src/assets/images/shark_control_architecture_1796142621711.jpg',
    coverAlt: {
      pt: 'Visualização arquitetural modular do Shark Control Center',
      en: 'Modular architectural visualization of Shark Control Center',
    },
    palette: {
      accent: '#38BDF8',
      accentSoft: 'rgba(56, 189, 248, 0.14)',
      borderGlow: 'rgba(56, 189, 248, 0.45)',
      surfaceTint: 'rgba(56, 189, 248, 0.05)',
    },
    overview: {
      pt: 'O Shark Control Center nasce da necessidade de substituir processos manuais e bots fragmentados por um centro de comando unificado, claro e auditável para equipas de gestão e moderação.',
      en: 'Shark Control Center emerged from the need to replace manual workflows and fragmented bots with a unified, transparent, and auditable command center for management and moderation teams.',
    },
    context: {
      pt: 'Comunidades digitais em crescimento lidam diariamente com múltiplos departamentos, pedidos de suporte, escalamento de incidentes e controlo rigoroso de acessos.',
      en: 'Growing digital communities handle multiple departments, support requests, incident escalation, and strict access controls every day.',
    },
    objectives: [
      { pt: 'Unificar moderação, sistema de tickets e automação numa arquitetura coerente.', en: 'Unify moderation, ticket routing, and automation within one coherent architecture.' },
      { pt: 'Estruturar permissões por departamento com rastreabilidade de ações.', en: 'Structure department-level permissions with full action traceability.' },
      { pt: 'Reduzir o esforço operacional através de fluxos automatizados e proteção preventiva.', en: 'Reduce operational overhead through automated workflows and preventive protection.' },
    ],
    problem: {
      pt: 'Ferramentas isoladas geram falta de visibilidade entre equipas, permissões inconsistentes e ausência de registos estruturados de auditoria.',
      en: 'Disconnected tools cause poor cross-team visibility, inconsistent permissions, and a lack of structured audit logs.',
    },
    solution: {
      pt: 'Arquitetura modular baseada em eventos da Discord API, separando claramente os módulos operacionais já estruturados das evoluções planeadas.',
      en: 'Event-driven modular architecture built around the Discord API, clearly separating implemented operational modules from planned expansions.',
    },
    personalContribution: {
      pt: 'Conceção do produto, arquitetura funcional, modelação de permissões e departamentos, prototipagem de fluxos de automação e interface de controlo.',
      en: 'Product conception, functional architecture, department & permission modeling, automation flow prototyping, and control interface design.',
    },
    creativeProcess: [
      { pt: 'Mapeamento dos fluxos críticos de suporte, moderação e escalamento interno.', en: 'Mapping critical workflows for support, moderation, and internal escalation.' },
      { pt: 'Separação por domínios: atendimento, proteção, automação e auditoria.', en: 'Domain separation: ticketing, protection, automation, and auditing.' },
      { pt: 'Desenho de topologia modular com distinção transparente entre estado implementado e planeado.', en: 'Modular topology design with transparent distinction between implemented and planned scope.' },
    ],
    technologies: ['TypeScript', 'Node.js', 'Discord API', 'React', 'PostgreSQL', 'Tailwind CSS'],
    modules: [
      {
        name: { pt: 'Gestão de Comunidades & Departamentos', en: 'Community & Department Management' },
        detail: { pt: 'Estruturação de equipas, áreas funcionais e hierarquias operacionais.', en: 'Structuring of teams, functional areas, and operational hierarchies.' },
        status: 'implemented',
      },
      {
        name: { pt: 'Tickets & Encaminhamento', en: 'Tickets & Routing' },
        detail: { pt: 'Fluxos dedicados de atendimento e triagem por categoria.', en: 'Dedicated support workflows and category-based triage.' },
        status: 'implemented',
      },
      {
        name: { pt: 'Moderação & Gestão de Permissões', en: 'Moderation & Permission Control' },
        detail: { pt: 'Regras de acesso segmentadas e ações disciplinares estruturadas.', en: 'Segmented access rules and structured moderation actions.' },
        status: 'implemented',
      },
      {
        name: { pt: 'Automação & Bots Integrados', en: 'Automation & Integrated Bots' },
        detail: { pt: 'Respostas automáticas, gatilhos por evento e rotinas recorrentes.', en: 'Automated triggers, event listeners, and recurring routines.' },
        status: 'implemented',
      },
      {
        name: { pt: 'Proteção Preventiva Avançada', en: 'Advanced Preventive Protection' },
        detail: { pt: 'Mecanismos automatizados de mitigação e deteção de anomalias.', en: 'Automated mitigation rules and anomaly detection layers.' },
        status: 'planned',
      },
      {
        name: { pt: 'Auditoria Centralizada e Relatórios', en: 'Centralized Auditing & Reporting' },
        detail: { pt: 'Histórico pesquisável consolidado e exportação estruturada de registos.', en: 'Consolidated searchable action logs and structured export.' },
        status: 'planned',
      },
    ],
    verifiedOutcomes: [
      { pt: 'Arquitetura conceptual validada com separação explícita entre módulos implementados e em planeamento.', en: 'Validated conceptual architecture with explicit separation between implemented and planned modules.' },
    ],
    confirmedLinks: [],
    gallery: [
      {
        id: 'shark-control-hero',
        type: 'image',
        src: '/src/assets/images/shark_control_architecture_1796142621711.jpg',
        title: { pt: 'Arquitetura Modular de Controlo', en: 'Modular Control Architecture' },
        caption: { pt: 'Representação visual das camadas de permissões, triagem e automação.', en: 'Visual representation of permission, triage, and automation layers.' },
      },
      {
        id: 'shark-control-topology',
        type: 'concept-frame',
        conceptId: 'shark-control-topology',
        title: { pt: 'Topologia Interativa de Módulos (Implementado vs. Planeado)', en: 'Interactive Module Topology (Implemented vs. Planned)' },
        caption: { pt: 'Visualização interativa dos domínios operacionais do Shark Control Center.', en: 'Interactive view of Shark Control Center operational domains.' },
      },
    ],
  },
  {
    id: 'spawnin-enterprise-systems',
    index: '03',
    slug: 'spawnin-enterprise-systems',
    title: 'Spawnin Enterprise Systems',
    featured: false,
    filterCategory: 'enterprise',
    areas: [
      { pt: 'Software Empresarial', en: 'Enterprise Software' },
      { pt: 'ERP & CRM', en: 'ERP & CRM' },
      { pt: 'Segurança & Auditoria', en: 'Security & Auditing' },
    ],
    statusLabel: { pt: 'Plataforma Empresarial · Arquitetura & Desenvolvimento', en: 'Enterprise Platform · Architecture & Engineering' },
    tagline: {
      pt: 'Plataforma empresarial unificada reunindo ERP, CRM, segurança, auditoria e colaboração organizacional.',
      en: 'Unified enterprise platform bringing together ERP, CRM, security, auditing, and organizational collaboration.',
    },
    summary: {
      pt: 'Desenvolvimento e planeamento de uma solução empresarial integrada desenhada para conectar gestão interna, relacionamento operacional, rastreabilidade e colaboração entre equipas.',
      en: 'Design and planning of an integrated enterprise solution built to connect internal management, operational relationships, traceability, and cross-team collaboration.',
    },
    coverImage: '/src/assets/images/spawnin_enterprise_concept_1796142620702.jpg',
    coverAlt: {
      pt: 'Representação modular do ecossistema Spawnin Enterprise Systems',
      en: 'Modular representation of the Spawnin Enterprise Systems ecosystem',
    },
    palette: {
      accent: '#818CF8',
      accentSoft: 'rgba(129, 140, 248, 0.14)',
      borderGlow: 'rgba(129, 140, 248, 0.45)',
      surfaceTint: 'rgba(129, 140, 248, 0.05)',
    },
    overview: {
      pt: 'O projeto Spawnin Enterprise Systems propõe uma espinha dorsal tecnológica para organizações que procuram consolidar módulos críticos de administração, CRM e segurança num único ambiente.',
      en: 'Spawnin Enterprise Systems proposes a unified technological backbone for organizations seeking to consolidate critical administration, CRM, and security modules into one environment.',
    },
    context: {
      pt: 'A fragmentação entre ferramentas de gestão de clientes, controlo interno e auditoria cria silos de informação e aumenta o risco operacional.',
      en: 'Fragmentation across client management, internal control, and auditing tools creates information silos and increases operational risk.',
    },
    objectives: [
      { pt: 'Integrar módulos ERP e CRM numa arquitetura consistente e escalável.', en: 'Integrate ERP and CRM modules within a consistent, scalable architecture.' },
      { pt: 'Incorporar controlo de acessos, auditoria e colaboração nativa no núcleo do sistema.', en: 'Embed access control, auditing, and native collaboration into the system core.' },
      { pt: 'Preparar o sistema para integrações tecnológicas externas via APIs estruturadas.', en: 'Prepare the platform for external technological integrations via structured APIs.' },
    ],
    problem: {
      pt: 'Organizações perdem eficiência quando dados operacionais e fluxos colaborativos residem em aplicações desconectadas.',
      en: 'Organizations lose efficiency when operational data and collaborative workflows live across disconnected applications.',
    },
    solution: {
      pt: 'Planeamento arquitetural orientado por domínios empresariais com base relacional sólida, autenticação estruturada e registo de auditoria transversal.',
      en: 'Domain-driven architectural planning backed by a solid relational database, structured authentication, and cross-cutting audit logging.',
    },
    personalContribution: {
      pt: 'Arquitetura de software, definição funcional dos módulos ERP/CRM, estruturação de segurança e coordenação do planeamento técnico.',
      en: 'Software architecture, functional definition of ERP/CRM modules, security structuring, and technical planning coordination.',
    },
    creativeProcess: [
      { pt: 'Levantamento dos pilares essenciais de gestão, administração e colaboração.', en: 'Discovery of essential pillars across management, administration, and collaboration.' },
      { pt: 'Modelação de módulos independentes ligados por contratos de dados claros.', en: 'Modeling of independent modules connected via clear data contracts.' },
      { pt: 'Prototipagem estrutural focada em clareza operacional e segurança.', en: 'Structural prototyping focused on operational clarity and security.' },
    ],
    technologies: ['React', 'TypeScript', 'PostgreSQL', 'Supabase', 'Node.js', 'Tailwind CSS'],
    verifiedOutcomes: [
      { pt: 'Estrutura arquitetural definida com foco em escalabilidade, auditoria e integração tecnológica.', en: 'Architectural blueprint defined with focus on scalability, auditing, and technological integration.' },
    ],
    confirmedLinks: [],
    gallery: [
      {
        id: 'spawnin-hero',
        type: 'image',
        src: '/src/assets/images/spawnin_enterprise_concept_1796142620702.jpg',
        title: { pt: 'Blocos Modulares Empresariais', en: 'Enterprise Modular Blocks' },
        caption: { pt: 'Conceito visual da interligação entre ERP, CRM, segurança e colaboração.', en: 'Visual concept of interoperability across ERP, CRM, security, and collaboration.' },
      },
      {
        id: 'spawnin-arch',
        type: 'concept-frame',
        conceptId: 'spawnin-architecture',
        title: { pt: 'Diagrama Conceptual de Camadas', en: 'Conceptual Layer Architecture' },
        caption: { pt: 'Estruturação de domínios de administração, auditoria e integração.', en: 'Structuring of administration, auditing, and integration domains.' },
      },
    ],
  },
  {
    id: 'sapwin-enterprise-systems',
    index: '04',
    slug: 'sapwin-enterprise-systems',
    title: 'Sapwin Enterprise Systems',
    featured: false,
    filterCategory: 'enterprise',
    areas: [
      { pt: 'Gestão Empresarial', en: 'Business Management' },
      { pt: 'Software', en: 'Software' },
      { pt: 'Processos Internos', en: 'Internal Processes' },
    ],
    statusLabel: { pt: 'Solução de Gestão · Processos & Organização', en: 'Management Solution · Processes & Organization' },
    tagline: {
      pt: 'Solução tecnológica orientada para a organização de processos internos e coordenação operacional.',
      en: 'Technological solution focused on internal process organization and operational coordination.',
    },
    summary: {
      pt: 'Projeto focado na estruturação de rotinas empresariais, clarificação de responsabilidades internas e organização sequencial de fluxos de trabalho.',
      en: 'Project focused on structuring business routines, clarifying internal responsibilities, and organizing sequential operational workflows.',
    },
    coverImage: '/src/assets/images/sapwin_process_concept_1796142622134.jpg',
    coverAlt: {
      pt: 'Estudo visual de processos sequenciais e organização para Sapwin Enterprise Systems',
      en: 'Visual study of sequential processes and organization for Sapwin Enterprise Systems',
    },
    palette: {
      accent: '#E2E8F0',
      accentSoft: 'rgba(226, 232, 240, 0.12)',
      borderGlow: 'rgba(226, 232, 240, 0.35)',
      surfaceTint: 'rgba(226, 232, 240, 0.04)',
    },
    overview: {
      pt: 'A Sapwin Enterprise Systems concentra-se na disciplina operacional: transformar processos internos informais em fluxos claros, replicáveis e fáceis de acompanhar.',
      en: 'Sapwin Enterprise Systems focuses on operational discipline: transforming informal internal processes into clear, repeatable, and trackable workflows.',
    },
    context: {
      pt: 'Equipas em organização precisam de visibilidade sobre etapas, dependências e responsabilidades sem sobrecarga de ferramentas complexas.',
      en: 'Organizing teams need clarity over stages, dependencies, and responsibilities without the friction of overly complex tools.',
    },
    objectives: [
      { pt: 'Sistematizar processos internos e definição de responsabilidades.', en: 'Systematize internal processes and responsibility assignment.' },
      { pt: 'Simplificar o acompanhamento operacional através de software estruturado.', en: 'Simplify operational tracking through structured software.' },
    ],
    problem: {
      pt: 'A falta de padronização em processos internos gera ambiguidades de execução e atrasos na coordenação de equipas.',
      en: 'Lack of standardization in internal processes leads to execution ambiguity and team coordination delays.',
    },
    solution: {
      pt: 'Estruturação de um modelo de gestão orientado a processos com etapas definidas, registos consistentes e organização departamental.',
      en: 'Design of a process-oriented management model with clearly defined stages, consistent records, and departmental organization.',
    },
    personalContribution: {
      pt: 'Análise de processos internos, conceção funcional da solução, organização de fluxos e definição de requisitos de software.',
      en: 'Internal process analysis, functional solution design, workflow organization, and software requirement definition.',
    },
    creativeProcess: [
      { pt: 'Mapeamento sequencial das rotinas internas prioritárias.', en: 'Sequential mapping of priority internal routines.' },
      { pt: 'Simplificação de interface e estruturação de estados operacionais.', en: 'Interface simplification and operational state structuring.' },
    ],
    technologies: ['TypeScript', 'React', 'PostgreSQL', 'Tailwind CSS'],
    verifiedOutcomes: [
      { pt: 'Modelo conceptual estruturado com foco exclusivo em clareza organizacional e processos internos.', en: 'Conceptual model structured around organizational clarity and internal processes.' },
    ],
    confirmedLinks: [],
    gallery: [
      {
        id: 'sapwin-hero',
        type: 'image',
        src: '/src/assets/images/sapwin_process_concept_1796142622134.jpg',
        title: { pt: 'Sequência e Rigor Operacional', en: 'Sequential Operational Rigor' },
        caption: { pt: 'Metáfora visual de planos alinhados representando organização de processos.', en: 'Visual metaphor of aligned planes representing structured business processes.' },
      },
      {
        id: 'sapwin-flow',
        type: 'concept-frame',
        conceptId: 'sapwin-flow',
        title: { pt: 'Fluxograma de Processos Internos', en: 'Internal Process Flow Diagram' },
        caption: { pt: 'Esquema conceptual de coordenação e passagem de responsabilidades.', en: 'Conceptual schema of coordination and responsibility handoff.' },
      },
    ],
  },
  {
    id: 'txica-moca',
    index: '05',
    slug: 'txica-moca',
    title: 'Txica Moça',
    featured: false,
    filterCategory: 'branding',
    areas: [
      { pt: 'Branding', en: 'Branding' },
      { pt: 'Identidade Empresarial', en: 'Brand Identity' },
      { pt: 'Gestão Comercial', en: 'Commercial Management' },
      { pt: 'Posicionamento', en: 'Brand Positioning' },
    ],
    statusLabel: { pt: 'Marca Comercial de Joalharia · Identidade & Estratégia', en: 'Commercial Jewelry Brand · Identity & Strategy' },
    tagline: {
      pt: 'Identidade empresarial, monogramas e posicionamento comercial para marca de joalharia em colaboração com ourives externos.',
      en: 'Brand identity, monograms, and commercial positioning for a jewelry brand collaborating with external goldsmiths.',
    },
    summary: {
      pt: 'Construção da identidade visual, sistema de monogramas, direção estética de joalharia e planeamento comercial da Txica Moça — uma marca comercial que trabalha com ourives externos, sem fabrico interno.',
      en: 'Development of the visual identity, monogram system, jewelry aesthetic direction, and commercial planning for Txica Moça — a commercial jewelry brand partnering with external goldsmiths rather than manufacturing in-house.',
    },
    coverImage: '/src/assets/images/txica_moca_jewelry_1796142622356.jpg',
    coverAlt: {
      pt: 'Fotografia editorial minimalista de joalharia contemporânea para a marca Txica Moça',
      en: 'Minimalist editorial fine jewelry photography for the Txica Moça brand',
    },
    palette: {
      accent: '#E8C476',
      accentSoft: 'rgba(232, 196, 118, 0.14)',
      borderGlow: 'rgba(232, 196, 118, 0.45)',
      surfaceTint: 'rgba(232, 196, 118, 0.05)',
    },
    overview: {
      pt: 'A Txica Moça combina elegância contemporânea com clareza comercial. Operando enquanto marca comercial em parceria com ourives externos especializados, todo o foco recai na curadoria de peças, posicionamento de marca e experiência do cliente.',
      en: 'Txica Moça blends contemporary elegance with commercial clarity. Operating as a commercial brand partnering with external specialist goldsmiths, focus rests on piece curation, brand positioning, and customer experience.',
    },
    context: {
      pt: 'No setor da joalharia comercial, a diferenciação depende diretamente da coerência entre identidade gráfica, narrativa de marca, rigor na seleção de fornecedores externos e apresentação cuidada.',
      en: 'In commercial jewelry, differentiation relies directly on coherence between graphic identity, brand narrative, rigorous external goldsmith selection, and refined presentation.',
    },
    objectives: [
      { pt: 'Criar uma identidade visual distinta, com monograma elegante e intemporal.', en: 'Craft a distinct visual identity anchored by an elegant, timeless monogram.' },
      { pt: 'Estruturar o modelo comercial articulando curadoria de marca e produção por ourives externos.', en: 'Structure the commercial model connecting brand curation with external goldsmith production.' },
      { pt: 'Definir posicionamento, tom editorial e diretrizes de apresentação de produto.', en: 'Define brand positioning, editorial tone, and product presentation guidelines.' },
    ],
    problem: {
      pt: 'Marcas comerciais sem fabrico próprio necessitam de uma identidade forte e de uma cadeia comercial organizada para transmitir autenticidade e confiança.',
      en: 'Commercial brands without in-house manufacturing require a compelling identity and well-organized partner workflows to project authenticity and trust.',
    },
    solution: {
      pt: 'Desenvolvimento integral do universo visual da Txica Moça — logótipo tipográfico, monograma geométrico TM, paleta quente em ouro e pedra natural — acompanhado do planeamento comercial.',
      en: 'Comprehensive development of Txica Moça’s visual universe — typographic wordmark, geometric TM monogram, warm gold and natural stone palette — paired with commercial planning.',
    },
    personalContribution: {
      pt: 'Estratégia de posicionamento, identidade empresarial, desenho de monogramas, conceitos de apresentação de joalharia e planeamento comercial.',
      en: 'Positioning strategy, corporate identity, monogram design, jewelry presentation concepts, and commercial planning.',
    },
    creativeProcess: [
      { pt: 'Pesquisa estética equilibrando sofisticação contemporânea e proximidade cultural.', en: 'Aesthetic research balancing contemporary sophistication with cultural warmth.' },
      { pt: 'Desenho de monograma e variações de marca adaptáveis a embalagens, selos e meio digital.', en: 'Monogram drafting and brand marks adaptable to packaging, seals, and digital media.' },
      { pt: 'Estruturação operacional do fluxo comercial com ourives externos.', en: 'Operational structuring of the commercial workflow with external goldsmiths.' },
    ],
    technologies: ['Canva', 'Brand Strategy', 'Monogram Design', 'Commercial Planning'],
    verifiedOutcomes: [
      { pt: 'Identidade de marca, monogramas e modelo comercial estruturados com transparência sobre a parceria com ourives externos.', en: 'Brand identity, monograms, and commercial model structured transparently around external goldsmith partnerships.' },
    ],
    confirmedLinks: [],
    gallery: [
      {
        id: 'txica-hero',
        type: 'image',
        src: '/src/assets/images/txica_moca_jewelry_1796142622356.jpg',
        title: { pt: 'Direção Fotográfica e Curadoria de Joalharia', en: 'Jewelry Curation & Photography Direction' },
        caption: { pt: 'Materiais naturais, luz suave e foco na forma das peças selecionadas.', en: 'Natural materials, soft window light, and focus on curated piece geometry.' },
      },
      {
        id: 'txica-monogram',
        type: 'concept-frame',
        conceptId: 'txica-monogram',
        title: { pt: 'Estudo de Monograma & Identidade Empresarial', en: 'Monogram & Brand Identity Study' },
        caption: { pt: 'Composição vetorial de monograma e regras de proporção para a Txica Moça.', en: 'Vector monogram study and proportion grid for Txica Moça.' },
      },
    ],
  },
];
