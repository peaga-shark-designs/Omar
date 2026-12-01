import type {
  ExperienceRecord,
  SkillPillar,
  StudioWorkItem,
  TechToolItem,
} from '../types/portfolio';

export const CONFIRMED_CONTACT = {
  githubUrl: 'https://github.com/Dev-Cmd563',
  githubHandle: 'Dev-Cmd563',
  location: { pt: 'Portugal', en: 'Portugal' },
};

export const SKILL_PILLARS: SkillPillar[] = [
  {
    id: 'tech-dev',
    title: { pt: 'Technology & Development', en: 'Technology & Development' },
    subtitle: {
      pt: 'Construção de aplicações web, integração de APIs e arquitetura orientada a produtos digitais.',
      en: 'Web application engineering, API integration, and digital product architecture.',
    },
    items: [
      {
        id: 'web-dev',
        name: { pt: 'Desenvolvimento web', en: 'Web development' },
        maturity: 'demonstrated',
        context: { pt: 'Interfaces modernas com React, TypeScript e Tailwind CSS.', en: 'Modern interfaces built with React, TypeScript, and Tailwind CSS.' },
      },
      {
        id: 'software-arch',
        name: { pt: 'Arquitetura de software', en: 'Software architecture' },
        maturity: 'proven',
        context: { pt: 'Estruturação modular de sistemas como Spawnin e Shark Control Center.', en: 'Modular system structuring across Spawnin and Shark Control Center.' },
      },
      {
        id: 'databases',
        name: { pt: 'Bases de dados', en: 'Databases' },
        maturity: 'developing',
        context: { pt: 'Modelação relacional com PostgreSQL e Supabase.', en: 'Relational modeling with PostgreSQL and Supabase.' },
      },
      {
        id: 'apis',
        name: { pt: 'APIs e integrações', en: 'APIs & integrations' },
        maturity: 'demonstrated',
        context: { pt: 'Automação e fluxos orientados a eventos via Discord API.', en: 'Automation and event-driven flows via Discord API.' },
      },
      {
        id: 'auth',
        name: { pt: 'Autenticação e acessos', en: 'Authentication & access' },
        maturity: 'developing',
        context: { pt: 'Controlo de sessões e gestão de permissões em plataformas.', en: 'Session control and permission management in platforms.' },
      },
      {
        id: 'enterprise-sys',
        name: { pt: 'Sistemas empresariais', en: 'Enterprise systems' },
        maturity: 'proven',
        context: { pt: 'Conceção de ecossistemas ERP, CRM e processos internos.', en: 'Design of ERP, CRM, and internal process ecosystems.' },
      },
      {
        id: 'automation',
        name: { pt: 'Automação operacional', en: 'Operational automation' },
        maturity: 'demonstrated',
        context: { pt: 'Bots, triagem de tickets e rotinas de moderação.', en: 'Bots, ticket triage, and moderation routines.' },
      },
      {
        id: 'ai-assisted',
        name: { pt: 'Desenvolvimento assistido por IA', en: 'AI-assisted development' },
        maturity: 'demonstrated',
        context: { pt: 'Aceleração de prototipagem, revisão técnica e fluxos com OpenAI e Gemini.', en: 'Accelerated prototyping, technical review, and workflows with OpenAI and Gemini.' },
      },
    ],
  },
  {
    id: 'business-mgmt',
    title: { pt: 'Business & Management', en: 'Business & Management' },
    subtitle: {
      pt: 'Visão estratégica e organização prática para transformar conceitos em estruturas operacionais.',
      en: 'Strategic vision and practical organization to turn concepts into operational structures.',
    },
    items: [
      {
        id: 'strategic-planning',
        name: { pt: 'Planeamento estratégico', en: 'Strategic planning' },
        maturity: 'proven',
        context: { pt: 'Definição de objetivos, posicionamento e prioridades de produto.', en: 'Defining objectives, positioning, and product priorities.' },
      },
      {
        id: 'project-mgmt',
        name: { pt: 'Gestão de projetos', en: 'Project management' },
        maturity: 'demonstrated',
        context: { pt: 'Acompanhamento de entregas desde o conceito até à implementação.', en: 'Tracking deliverables from initial concept through implementation.' },
      },
      {
        id: 'business-org',
        name: { pt: 'Organização empresarial', en: 'Business organization' },
        maturity: 'proven',
        context: { pt: 'Estruturação de operações comerciais e fluxos internos.', en: 'Structuring commercial operations and internal workflows.' },
      },
      {
        id: 'process-def',
        name: { pt: 'Definição de processos', en: 'Process definition' },
        maturity: 'demonstrated',
        context: { pt: 'Padronização de etapas operacionais aplicada ao Sapwin e Shark Control.', en: 'Standardizing operational steps applied in Sapwin and Shark Control.' },
      },
      {
        id: 'perm-mgmt',
        name: { pt: 'Gestão de permissões', en: 'Permission governance' },
        maturity: 'demonstrated',
        context: { pt: 'Segmentação de acessos e responsabilidade por função.', en: 'Role-based access segmentation and accountability.' },
      },
      {
        id: 'dept-struct',
        name: { pt: 'Estruturação de departamentos', en: 'Department structuring' },
        maturity: 'proven',
        context: { pt: 'Desenho de unidades funcionais e linhas de comunicação.', en: 'Designing functional units and clear communication lines.' },
      },
    ],
  },
  {
    id: 'creative-design',
    title: { pt: 'Creative & Design', en: 'Creative & Design' },
    subtitle: {
      pt: 'Direção artística, sistemas de marca e interfaces com identidade própria.',
      en: 'Art direction, brand systems, and interfaces with distinct identity.',
    },
    items: [
      {
        id: 'branding',
        name: { pt: 'Branding e posicionamento', en: 'Branding & positioning' },
        maturity: 'demonstrated',
        context: { pt: 'Identidade de marca em projetos como Shark Store e Txica Moça.', en: 'Brand identity across projects such as Shark Store and Txica Moça.' },
      },
      {
        id: 'visual-id',
        name: { pt: 'Identidade visual', en: 'Visual identity' },
        maturity: 'demonstrated',
        context: { pt: 'Sistemas cromáticos, tipografia e coerência gráfica.', en: 'Color systems, typography, and graphic consistency.' },
      },
      {
        id: 'ui-ux',
        name: { pt: 'UI / UX Design', en: 'UI / UX Design' },
        maturity: 'demonstrated',
        context: { pt: 'Arquitetura de informação, interação e legibilidade.', en: 'Information architecture, interaction craft, and readability.' },
      },
      {
        id: 'logos',
        name: { pt: 'Logótipos e monogramas', en: 'Logos & monograms' },
        maturity: 'demonstrated',
        context: { pt: 'Construção geométrica de marcas e selos identitários.', en: 'Geometric brand marks and identity seals.' },
      },
      {
        id: 'motion',
        name: { pt: 'Motion design', en: 'Motion design' },
        maturity: 'developing',
        context: { pt: 'Banners animados, microinterações e ritmo tipográfico.', en: 'Animated banners, micro-interactions, and typographic pacing.' },
      },
      {
        id: 'visual-comm',
        name: { pt: 'Comunicação visual', en: 'Visual communication' },
        maturity: 'proven',
        context: { pt: 'Tradução de conceitos técnicos e comerciais em peças claras.', en: 'Translating technical and commercial concepts into clear visuals.' },
      },
    ],
  },
  {
    id: 'leadership-org',
    title: { pt: 'Leadership & Organization', en: 'Leadership & Organization' },
    subtitle: {
      pt: 'Coordenação humana e clareza operacional para alinhar equipas multidisciplinares.',
      en: 'Human coordination and operational clarity to align multidisciplinary teams.',
    },
    items: [
      {
        id: 'team-org',
        name: { pt: 'Organização de equipas', en: 'Team organization' },
        maturity: 'proven',
        context: { pt: 'Alinhamento de colaboradores em contextos digitais e comunitários.', en: 'Aligning collaborators across digital and community contexts.' },
      },
      {
        id: 'role-def',
        name: { pt: 'Definição de responsabilidades', en: 'Role definition' },
        maturity: 'proven',
        context: { pt: 'Clareza sobre papéis, entregas e autonomia de cada membro.', en: 'Clarity on roles, deliverables, and individual ownership.' },
      },
      {
        id: 'task-plan',
        name: { pt: 'Planeamento de tarefas', en: 'Task planning' },
        maturity: 'demonstrated',
        context: { pt: 'Sequenciação de prioridades e acompanhamento de execução.', en: 'Prioritization sequencing and execution tracking.' },
      },
      {
        id: 'proj-coord',
        name: { pt: 'Coordenação de projetos', en: 'Project coordination' },
        maturity: 'proven',
        context: { pt: 'Integração entre visão criativa, desenvolvimento e negócio.', en: 'Bridging creative vision, engineering, and business goals.' },
      },
    ],
  },
];

export const TECH_STACK: TechToolItem[] = [
  {
    id: 'github',
    name: 'GitHub',
    category: { pt: 'Controlo de Versões', en: 'Version Control' },
    usage: { pt: 'Gestão de código-fonte, histórico e colaboração.', en: 'Source control, history tracking, and collaboration.' },
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: { pt: 'Infraestrutura & Deploy', en: 'Hosting & Deploy' },
    usage: { pt: 'Publicação contínua e pré-visualizações web.', en: 'Continuous deployment and web preview workflows.' },
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: { pt: 'Backend & Dados', en: 'Backend & Data' },
    usage: { pt: 'Explorado para persistência e autenticação em projetos web.', en: 'Explored for persistence and auth in web projects.' },
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: { pt: 'Base de Dados', en: 'Database' },
    usage: { pt: 'Modelação relacional para plataformas empresariais e auditoria.', en: 'Relational data modeling for enterprise and audit flows.' },
  },
  {
    id: 'react',
    name: 'React',
    category: { pt: 'Interface Web', en: 'Web UI' },
    usage: { pt: 'Construção de interfaces modulares e experiências interativas.', en: 'Building modular interfaces and interactive experiences.' },
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: { pt: 'Linguagem', en: 'Language' },
    usage: { pt: 'Tipagem estática para maior segurança em código de produto.', en: 'Static typing for stronger reliability in product code.' },
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: { pt: 'Linguagem', en: 'Language' },
    usage: { pt: 'Base de interatividade web e lógica em ambientes Node.js.', en: 'Core web interactivity and Node.js runtime logic.' },
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: { pt: 'Runtime & Automação', en: 'Runtime & Automation' },
    usage: { pt: 'Execução de serviços, APIs e bots de automação.', en: 'Running backend services, APIs, and automation bots.' },
  },
  {
    id: 'electron',
    name: 'Electron',
    category: { pt: 'Aplicações Desktop', en: 'Desktop Apps' },
    usage: { pt: 'Explorado para interfaces desktop de gestão operacional.', en: 'Explored for desktop operational management interfaces.' },
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: { pt: 'Estilização', en: 'Styling' },
    usage: { pt: 'Sistemas visuais consistentes baseados em design tokens.', en: 'Consistent visual systems built on design tokens.' },
  },
  {
    id: 'discord-api',
    name: 'Discord API',
    category: { pt: 'Automação & Comunidades', en: 'Automation & Communities' },
    usage: { pt: 'Base técnica para bots, tickets e moderação no Shark Control Center.', en: 'Technical backbone for bots, tickets, and moderation in Shark Control Center.' },
  },
  {
    id: 'canva',
    name: 'Canva',
    category: { pt: 'Design Gráfico', en: 'Graphic Design' },
    usage: { pt: 'Composição rápida de peças visuais, banners e apresentações.', en: 'Rapid composition of visual assets, banners, and decks.' },
  },
  {
    id: 'openai',
    name: 'OpenAI',
    category: { pt: 'Inteligência Artificial', en: 'Artificial Intelligence' },
    usage: { pt: 'Exploração de assistência cognitiva e aceleração de fluxos.', en: 'Exploring cognitive assistance and workflow acceleration.' },
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    category: { pt: 'Inteligência Artificial', en: 'Artificial Intelligence' },
    usage: { pt: 'Exploração multimodal, estruturação técnica e prototipagem.', en: 'Multimodal exploration, technical structuring, and prototyping.' },
  },
];

export const EXPERIENCE_RECORDS: ExperienceRecord[] = [
  {
    id: 'digital-product-direction',
    organization: { pt: 'Iniciativas de Produto Digital & Marca', en: 'Digital Product & Brand Initiatives' },
    role: { pt: 'Conceção, Direção Criativa e Desenvolvimento', en: 'Product Conception, Creative Direction & Engineering' },
    period: { pt: 'Percurso Contínuo', en: 'Ongoing Practice' },
    scope: {
      pt: 'Projetos próprios integrando engenharia web, design de marca e organização de processos (Shark Store, Spawnin, Sapwin, Txica Moça).',
      en: 'Independent initiatives combining web engineering, brand design, and process organization (Shark Store, Spawnin, Sapwin, Txica Moça).',
    },
    responsibilities: [
      { pt: 'Definição de identidade visual, sistemas gráficos e arquitetura de produto.', en: 'Definition of visual identity, graphic systems, and product architecture.' },
      { pt: 'Planeamento estratégico, estruturação comercial e alinhamento com parceiros externos.', en: 'Strategic planning, commercial structuring, and external partner alignment.' },
    ],
    contributions: [
      { pt: 'Criação do portefólio unificado de projetos digitais, sistemas e marcas.', en: 'Creation of a cohesive portfolio spanning digital systems and brands.' },
    ],
    verifiedNote: {
      pt: 'Estrutura preparada para incorporar registos institucionais adicionais quando formalizados.',
      en: 'Structure prepared to incorporate additional organizational records as they are formalized.',
    },
  },
  {
    id: 'community-ops-coordination',
    organization: { pt: 'Gestão de Comunidades & Operações Digitais', en: 'Community Management & Digital Operations' },
    role: { pt: 'Coordenação de Equipas e Arquitetura de Automação', en: 'Team Coordination & Automation Architecture' },
    period: { pt: 'Experiência Aplicada', en: 'Applied Practice' },
    scope: {
      pt: 'Organização de equipas de moderação, definição de departamentos e desenvolvimento de fluxos no ecossistema Shark Control Center.',
      en: 'Organizing moderation teams, defining departments, and designing workflows within the Shark Control Center ecosystem.',
    },
    responsibilities: [
      { pt: 'Estruturação de departamentos, permissões e fluxos de triagem de tickets.', en: 'Structuring departments, permissions, and ticket triage workflows.' },
      { pt: 'Definição clara de responsabilidades e rotinas operacionais de equipa.', en: 'Clear definition of team responsibilities and operational routines.' },
    ],
    contributions: [
      { pt: 'Redução de fricção na coordenação através de regras transparentes e automação orientada à Discord API.', en: 'Reduced coordination friction through transparent rules and Discord API automation.' },
    ],
    verifiedNote: {
      pt: 'Sem cargos empresariais fictícios ou datas inventadas.',
      en: 'No fabricated corporate titles or invented dates.',
    },
  },
];

export const STUDIO_WORKS: StudioWorkItem[] = [
  {
    id: 'studio-shark-identity',
    title: { pt: 'Shark Store — Sistema Visual & Monólitos', en: 'Shark Store — Visual System & Monoliths' },
    projectSlug: 'shark-store',
    projectName: 'Shark Store',
    medium: { pt: 'Identidade Visual · Direção Criativa', en: 'Visual Identity · Creative Direction' },
    kind: 'image',
    imageSrc: '/src/assets/images/shark_store_branding_1796142620634.jpg',
    description: {
      pt: 'Exploração de identidade gráfica de alto contraste combinando placas geométricas em obsidiana e acento verde-lima.',
      en: 'High-contrast graphic identity exploration pairing obsidian geometric monoliths with electric lime accents.',
    },
    accentColor: '#BCFF60',
  },
  {
    id: 'studio-shark-motion',
    title: { pt: 'Shark Store — Banner Animado & Tipografia Cinética', en: 'Shark Store — Animated Banner & Kinetic Type' },
    projectSlug: 'shark-store',
    projectName: 'Shark Store',
    medium: { pt: 'Motion Design · Banner Interativo', en: 'Motion Design · Interactive Banner' },
    kind: 'motion-study',
    conceptId: 'shark-store-motion',
    description: {
      pt: 'Composição cinética em tempo real demonstrando ritmo de entrada, barras de leitura e contraste dinâmico para comunicação digital.',
      en: 'Real-time kinetic composition demonstrating entrance rhythm, scan lines, and dynamic contrast for digital campaigns.',
    },
    accentColor: '#BCFF60',
  },
  {
    id: 'studio-shark-control',
    title: { pt: 'Shark Control Center — Topologia Modular', en: 'Shark Control Center — Modular Topology' },
    projectSlug: 'shark-control-center',
    projectName: 'Shark Control Center',
    medium: { pt: 'Interface & Arquitetura · Discord API', en: 'Interface & Architecture · Discord API' },
    kind: 'interface-concept',
    conceptId: 'shark-control-topology',
    description: {
      pt: 'Representação interativa da arquitetura de módulos de moderação, tickets, permissões e automação.',
      en: 'Interactive representation of moderation, ticketing, permission, and automation module architecture.',
    },
    accentColor: '#38BDF8',
  },
  {
    id: 'studio-txica-jewelry',
    title: { pt: 'Txica Moça — Direção Estética de Joalharia', en: 'Txica Moça — Jewelry Aesthetic Direction' },
    projectSlug: 'txica-moca',
    projectName: 'Txica Moça',
    medium: { pt: 'Direção de Marca · Fotografia Conceitual', en: 'Brand Direction · Conceptual Photography' },
    kind: 'image',
    imageSrc: '/src/assets/images/txica_moca_jewelry_1796142622356.jpg',
    description: {
      pt: 'Linguagem visual de joalharia comercial em colaboração com ourives externos, equilibrando ouro quente e pedra natural.',
      en: 'Visual language for commercial jewelry partnering with external goldsmiths, balancing warm gold and natural stone.',
    },
    accentColor: '#E8C476',
  },
  {
    id: 'studio-txica-monogram',
    title: { pt: 'Txica Moça — Monograma TM & Grelha de Selo', en: 'Txica Moça — TM Monogram & Seal Grid' },
    projectSlug: 'txica-moca',
    projectName: 'Txica Moça',
    medium: { pt: 'Monograma · Identidade Empresarial', en: 'Monogram · Corporate Identity' },
    kind: 'monogram-study',
    conceptId: 'txica-monogram',
    description: {
      pt: 'Construção geométrica de monograma e proporções áureas desenhadas para assinatura comercial e embalagem.',
      en: 'Geometric monogram construction and golden-proportion guidelines designed for commercial signature and packaging.',
    },
    accentColor: '#E8C476',
  },
  {
    id: 'studio-spawnin-blocks',
    title: { pt: 'Spawnin — Ecossistema Empresarial Modular', en: 'Spawnin — Modular Enterprise Ecosystem' },
    projectSlug: 'spawnin-enterprise-systems',
    projectName: 'Spawnin Enterprise Systems',
    medium: { pt: 'Arquitetura Visual · ERP & CRM', en: 'Visual Architecture · ERP & CRM' },
    kind: 'image',
    imageSrc: '/src/assets/images/spawnin_enterprise_concept_1796142620702.jpg',
    description: {
      pt: 'Conceito estrutural representando interoperabilidade entre administração, segurança, auditoria e colaboração.',
      en: 'Structural concept depicting interoperability across administration, security, auditing, and collaboration.',
    },
    accentColor: '#818CF8',
  },
];
