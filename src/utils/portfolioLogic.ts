import { copy } from '../data/i18n';
import { SKILL_PILLARS, TECH_STACK, CONFIRMED_CONTACT } from '../data/portfolioData';
import { PROJECTS } from '../data/projects';
import type { Language, ProjectCaseStudy, ProjectCategory, SearchEntry, Theme } from '../types/portfolio';

export function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function filterProjectsByCategory(
  projects: ProjectCaseStudy[],
  category: ProjectCategory
): ProjectCaseStudy[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((project) => project.filterCategory === category);
}

export function getAdjacentProjects(
  projects: ProjectCaseStudy[],
  currentSlug: string
): { previous: ProjectCaseStudy | null; next: ProjectCaseStudy | null } {
  const idx = projects.findIndex((p) => p.slug === currentSlug);
  if (idx === -1 || projects.length === 0) {
    return { previous: null, next: null };
  }
  const previous = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  return {
    previous: previous.slug === currentSlug ? null : previous,
    next: next.slug === currentSlug ? null : next,
  };
}

export function buildSearchEntries(lang: Language): SearchEntry[] {
  const t = copy[lang];
  const entries: SearchEntry[] = [];

  for (const project of PROJECTS) {
    entries.push({
      id: `project-${project.id}`,
      kind: 'project',
      title: project.title,
      subtitle: project.tagline[lang],
      keywords: [
        project.title,
        project.tagline[lang],
        ...project.areas.map((a) => a[lang]),
        ...project.technologies,
      ].join(' '),
      to: `/projetos/${project.slug}`,
    });
  }

  const sections: Array<{ id: string; title: string; subtitle: string }> = [
    { id: 'inicio', title: t.nav.home, subtitle: t.hero.headline },
    { id: 'projetos', title: t.nav.projects, subtitle: t.projects.title },
    { id: 'sobre', title: t.nav.about, subtitle: t.about.lead },
    { id: 'competencias', title: t.nav.skills, subtitle: t.skills.title },
    { id: 'experiencia', title: t.nav.experience, subtitle: t.experience.title },
    { id: 'studio', title: t.nav.studio, subtitle: t.studio.title },
    { id: 'contacto', title: t.nav.contact, subtitle: t.contact.title },
  ];

  for (const sec of sections) {
    entries.push({
      id: `section-${sec.id}`,
      kind: 'section',
      title: sec.title,
      subtitle: sec.subtitle,
      keywords: `${sec.title} ${sec.subtitle}`,
      sectionId: sec.id,
    });
  }

  for (const pillar of SKILL_PILLARS) {
    for (const skill of pillar.items) {
      entries.push({
        id: `skill-${skill.id}`,
        kind: 'skill',
        title: skill.name[lang],
        subtitle: `${pillar.title[lang]} · ${skill.context[lang]}`,
        keywords: `${skill.name[lang]} ${pillar.title[lang]} ${skill.context[lang]}`,
        sectionId: 'competencias',
      });
    }
  }

  for (const tool of TECH_STACK) {
    entries.push({
      id: `tech-${tool.id}`,
      kind: 'tech',
      title: tool.name,
      subtitle: `${tool.category[lang]} · ${tool.usage[lang]}`,
      keywords: `${tool.name} ${tool.category[lang]} ${tool.usage[lang]}`,
      sectionId: 'tecnologias',
    });
  }

  const pages: Array<{ id: string; title: string; subtitle: string; to: string; keywords: string }> = [
    {
      id: 'page-contact',
      title: t.nav.contact,
      subtitle:
        lang === 'pt'
          ? 'As grandes ideias começam com uma conversa. · /contact'
          : 'Great ideas start with a conversation. · /contact',
      to: '/contact',
      keywords: 'contactar contact conversa networking parcerias oportunidades feedback email',
    },
    {
      id: 'page-hire',
      title: t.nav.hire,
      subtitle:
        lang === 'pt'
          ? 'Vamos construir algo extraordinário. · Proposta interativa · /hire'
          : "Let's build something extraordinary. · Interactive proposal · /hire",
      to: '/hire',
      keywords: 'contratar hire omar proposta orcamento projeto desenvolvimento branding ui ux',
    },
    {
      id: 'page-privacy',
      title: t.nav.privacy,
      subtitle:
        lang === 'pt'
          ? 'Política de privacidade e tratamento de dados · /privacidade'
          : 'Privacy policy & data handling · /privacidade',
      to: '/privacidade',
      keywords: 'privacidade privacy dados rgpd seguranca politica',
    },
    {
      id: 'page-admin',
      title: 'OMAR Opportunities Center',
      subtitle:
        lang === 'pt'
          ? 'Área privada para mensagens, propostas, parcerias e oportunidades · /admin'
          : 'Private hub for messages, proposals, partnerships & opportunities · /admin',
      to: '/admin',
      keywords: 'admin gestao opportunities center painel privado mensagens propostas parcerias oportunidades',
    },
  ];

  for (const p of pages) {
    entries.push({
      id: p.id,
      kind: 'page',
      title: p.title,
      subtitle: p.subtitle,
      keywords: `${p.title} ${p.subtitle} ${p.keywords}`,
      to: p.to,
    });
  }

  entries.push({
    id: 'link-github',
    kind: 'link',
    title: 'GitHub — Dev-Cmd563',
    subtitle: CONFIRMED_CONTACT.githubUrl,
    keywords: 'github Dev-Cmd563 repository code profile',
    href: CONFIRMED_CONTACT.githubUrl,
  });

  return entries;
}

export function searchPortfolioEntries(entries: SearchEntry[], query: string): SearchEntry[] {
  const q = normalizeSearchText(query);
  if (!q) {
    return entries.filter(
      (e) => e.kind === 'page' || e.kind === 'project' || e.kind === 'section' || e.kind === 'link'
    );
  }

  const scored: Array<{ entry: SearchEntry; score: number }> = [];
  for (const entry of entries) {
    const titleNorm = normalizeSearchText(entry.title);
    const subtitleNorm = normalizeSearchText(entry.subtitle);
    const keywordsNorm = normalizeSearchText(entry.keywords);

    if (titleNorm.startsWith(q)) {
      scored.push({ entry, score: 100 });
    } else if (titleNorm.includes(q)) {
      scored.push({ entry, score: 80 });
    } else if (subtitleNorm.includes(q)) {
      scored.push({ entry, score: 50 });
    } else if (keywordsNorm.includes(q)) {
      scored.push({ entry, score: 30 });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((item) => item.entry);
}

export function resolveInitialTheme(
  storedTheme: string | null | undefined,
  _systemPrefersLight?: boolean
): Theme {
  if (storedTheme === 'dark' || storedTheme === 'light') {
    return storedTheme;
  }
  return 'dark';
}

export function resolveInitialLanguage(
  storedLang: string | null | undefined
): Language {
  if (storedLang === 'pt' || storedLang === 'en') {
    return storedLang;
  }
  return 'pt';
}
