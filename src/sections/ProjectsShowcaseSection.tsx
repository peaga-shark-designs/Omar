import { useMemo, useState } from 'react';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { SpotlightCard } from '../components/SpotlightCard';
import { PROJECTS } from '../data/projects';
import { usePortfolio } from '../hooks/usePortfolioContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { ProjectCaseStudy, ProjectCategory, ViewMode } from '../types/portfolio';
import { filterProjectsByCategory } from '../utils/portfolioLogic';

export function ProjectsShowcaseSection() {
  const { lang, t } = usePortfolio();
  const reducedMotion = useReducedMotion();
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const filteredProjects = useMemo(
    () => filterProjectsByCategory(PROJECTS, category),
    [category]
  );

  const filterButtons: Array<{ key: ProjectCategory; label: string }> = [
    { key: 'all', label: t.projects.filters.all },
    { key: 'branding', label: t.projects.filters.branding },
    { key: 'software', label: t.projects.filters.software },
    { key: 'enterprise', label: t.projects.filters.enterprise },
  ];

  return (
    <section
      id="projetos"
      className="relative py-20 sm:py-28 border-t border-[var(--border-hairline)] overflow-hidden"
    >
      {/* Subtle ambient section illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-[720px] h-[280px] rounded-full bg-sky-500/8 dark:bg-sky-500/10 blur-[130px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header + Glass Filter / View Controls */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-mono-tech gradient-text-accent font-semibold">
              {t.projects.sectionIndex} {t.nav.projects}
            </span>
            <h2 className="text-section-display font-display font-bold gradient-text-primary">
              {t.projects.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {t.projects.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
            {/* Glass Category Filter Tabs */}
            <div
              role="group"
              aria-label="Filtrar projetos por categoria"
              className="flex flex-wrap items-center gap-1 p-1 rounded-xl glass-panel"
            >
              {filterButtons.map((btn) => {
                const active = category === btn.key;
                return (
                  <button
                    key={btn.key}
                    type="button"
                    onClick={() => setCategory(btn.key)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-gradient-to-r from-[#090D16] to-[#1E293B] text-[#F5F7FA] dark:from-[#BCFF60] dark:to-[#86EFAC] dark:text-[#06080D] shadow-sm'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]'
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>

            {/* Glass Grid / List Toggle */}
            <div
              role="group"
              aria-label="Modo de visualização"
              className="flex items-center gap-1 p-1 rounded-xl glass-panel"
            >
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label={t.projects.viewGrid}
                aria-pressed={viewMode === 'grid'}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-black/[0.08] dark:bg-white/[0.12] text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label={t.projects.viewList}
                aria-pressed={viewMode === 'list'}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list'
                    ? 'bg-black/[0.08] dark:bg-white/[0.12] text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Projects Grid / List */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl glass-panel p-12 text-center space-y-4">
            <p className="text-sm text-[var(--text-secondary)]">{t.projects.emptyFilter}</p>
            <button
              type="button"
              onClick={() => setCategory('all')}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#BCFF60] to-[#86EFAC] text-[#06080D] text-xs font-semibold"
            >
              {t.projects.resetFilter}
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {filteredProjects.map((project, idx) => (
              <ProjectBentoCard
                key={project.id}
                project={project}
                index={idx}
                lang={lang}
                featuredSpan={project.featured && category === 'all'}
                reducedMotion={reducedMotion}
                openCaseStudyLabel={t.projects.openCaseStudy}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl glass-panel divide-y divide-[var(--border-hairline)] overflow-hidden">
            {filteredProjects.map((project) => (
              <ProjectListRow
                key={project.id}
                project={project}
                lang={lang}
                openCaseStudyLabel={t.projects.openCaseStudy}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ProjectBentoCard({
  project,
  index,
  lang,
  featuredSpan,
  reducedMotion,
  openCaseStudyLabel,
}: {
  project: ProjectCaseStudy;
  index: number;
  lang: 'pt' | 'en';
  featuredSpan: boolean;
  reducedMotion: boolean;
  openCaseStudyLabel: string;
}) {
  const spanClass = featuredSpan ? 'lg:col-span-6' : 'lg:col-span-4';

  return (
    <motion.div
      layout={!reducedMotion}
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className={spanClass}
    >
      <Link
        to={`/projetos/${project.slug}`}
        data-cursor="project"
        data-cursor-accent={project.palette.accent}
        className="block h-full group focus-visible:outline-none"
      >
        <SpotlightCard
          enableTilt
          tiltStrength={3.5}
          accentGlow={project.palette.accentSoft}
          accentBorder={project.palette.borderGlow}
          className="h-full rounded-2xl glass-panel overflow-hidden flex flex-col justify-between transition-shadow duration-300 hover:shadow-[0_24px_64px_-16px_rgba(0,0,0,0.65)]"
        >
          {/* Specular top rim */}
          <div
            aria-hidden="true"
            className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/40 dark:via-white/25 to-transparent z-20 pointer-events-none"
          />

          {/* Subtle project-colored glow behind frame */}
          <div
            aria-hidden="true"
            className="absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none"
            style={{ backgroundColor: project.palette.accent }}
          />

          {/* Media Frame */}
          <div className="p-2.5 pb-0 relative z-10">
            <div
              className={`relative rounded-xl overflow-hidden bg-[#0A0D14] border border-white/10 ${
                featuredSpan ? 'aspect-[16/10]' : 'aspect-[4/3]'
              }`}
            >
              <img
                src={project.coverImage}
                alt={project.coverAlt[lang]}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#06080D]/80 via-[#06080D]/20 to-transparent"
              />

              {/* Clean unboxed index & status overlay */}
              <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between text-xs font-mono-tech text-white/90">
                <span>{project.index}</span>
                <span style={{ color: project.palette.accent }}>
                  {project.featured
                    ? lang === 'pt'
                      ? 'Destaque'
                      : 'Featured'
                    : project.areas[0][lang]}
                </span>
              </div>
            </div>
          </div>

          {/* Editorial Content */}
          <div className="relative z-10 p-6 sm:p-7 flex flex-col justify-between flex-1 gap-5">
            <div className="space-y-3">
              {/* Unboxed metadata with typographic separators */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--text-muted)]">
                {project.areas.map((area, areaIdx) => (
                  <span key={area[lang]} className="inline-flex items-center gap-2">
                    <span>{area[lang]}</span>
                    {areaIdx < project.areas.length - 1 && <span aria-hidden="true">·</span>}
                  </span>
                ))}
              </div>

              <h3
                className={`font-display font-bold text-[var(--text-primary)] tracking-tight ${
                  featuredSpan ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                }`}
              >
                {project.title}
              </h3>

              <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                {project.tagline[lang]}
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-4">
              <span className="text-xs font-mono-tech text-[var(--text-muted)] truncate">
                {project.technologies.slice(0, 3).join(' · ')}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0">
                <span>{openCaseStudyLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" style={{ color: project.palette.accent }} />
              </span>
            </div>
          </div>
        </SpotlightCard>
      </Link>
    </motion.div>
  );
}

function ProjectListRow({
  project,
  lang,
  openCaseStudyLabel,
}: {
  project: ProjectCaseStudy;
  lang: 'pt' | 'en';
  openCaseStudyLabel: string;
}) {
  return (
    <Link
      to={`/projetos/${project.slug}`}
      data-cursor="project"
      data-cursor-accent={project.palette.accent}
      className="group block py-6 px-5 sm:px-7 hover:bg-black/[0.03] dark:hover:bg-white/[0.04] transition-colors"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-5 flex items-center gap-4">
          <span className="text-xs font-mono-tech text-[var(--text-muted)] w-6 shrink-0">
            {project.index}
          </span>
          <div>
            <h3 className="font-display font-bold text-lg sm:text-xl text-[var(--text-primary)] group-hover:text-[#3E6B00] dark:group-hover:text-[#BCFF60] transition-colors">
              {project.title}
            </h3>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              {project.areas.map((a) => a[lang]).join(' · ')}
            </p>
          </div>
        </div>

        <p className="md:col-span-5 text-sm text-[var(--text-secondary)] line-clamp-2">
          {project.tagline[lang]}
        </p>

        <div className="md:col-span-2 flex md:justify-end">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] whitespace-nowrap">
            <span>{openCaseStudyLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
