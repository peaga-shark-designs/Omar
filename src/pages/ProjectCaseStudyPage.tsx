import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Link, useParams } from 'react-router-dom';
import { HireMagneticButton } from '../components/HireMagneticButton';
import { MotionFramePreview } from '../components/MotionFramePreview';
import { SpotlightCard } from '../components/SpotlightCard';
import { PROJECTS } from '../data/projects';
import { usePortfolio } from '../hooks/usePortfolioContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { getAdjacentProjects } from '../utils/portfolioLogic';
import { NotFoundPage } from './NotFoundPage';

export function ProjectCaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = usePortfolio();
  const reducedMotion = useReducedMotion();

  const project = PROJECTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (project) {
      document.title = `${project.title} — OMAR.`;
    }
  }, [slug, project]);

  if (!project) {
    return <NotFoundPage />;
  }

  const { previous, next } = getAdjacentProjects(PROJECTS, project.slug);
  const implementedModules = project.modules?.filter((m) => m.status === 'implemented') ?? [];
  const plannedModules = project.modules?.filter((m) => m.status === 'planned') ?? [];

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="pb-24"
    >
      {/* Case Study Hero Header */}
      <header className="relative pt-10 pb-14 border-b border-[var(--border-hairline)] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full blur-[135px] opacity-30"
          style={{ backgroundColor: project.palette.accent }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-12 left-[-8%] w-[360px] h-[360px] rounded-full bg-sky-500/10 blur-[120px]"
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/#projetos"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-panel text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t.caseStudy.backToProjects}</span>
            </Link>

            <span className="text-xs font-mono-tech text-[var(--text-muted)]">
              {project.index} · {project.statusLabel[lang]}
            </span>
          </div>

          <div className="space-y-4 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech text-[var(--text-muted)]">
              {project.areas.map((area, i) => (
                <span key={area[lang]} className="inline-flex items-center gap-2">
                  <span>{area[lang]}</span>
                  {i < project.areas.length - 1 && <span aria-hidden="true">·</span>}
                </span>
              ))}
            </div>

            <h1 className="text-hero-display font-display font-extrabold gradient-text-primary">
              {project.title}
            </h1>

            <p className="text-base sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-3xl">
              {project.summary[lang]}
            </p>
          </div>

          {/* Primary Glass Visual Frame */}
          <div
            data-cursor="media"
            data-cursor-accent={project.palette.accent}
            className="rounded-2xl glass-panel p-2.5 overflow-hidden"
          >
            <div className="rounded-xl overflow-hidden bg-[#090C12] aspect-[16/9] border border-white/10">
              <img
                src={project.coverImage}
                alt={project.coverAlt[lang]}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Editorial Body */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 space-y-16">
        {/* Presentation + Identity & Context */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <div className="text-xs font-mono-tech" style={{ color: project.palette.accent }}>
              01 · {t.caseStudy.presentation}
            </div>
            <h2 className="font-display font-bold text-2xl text-[var(--text-primary)]">
              {t.caseStudy.context}
            </h2>
            <div className="pt-2 flex items-center gap-3 text-xs font-mono-tech text-[var(--text-muted)]">
              <span
                className="w-4 h-4 rounded-sm border border-[var(--border-strong)] shrink-0 shadow-sm"
                style={{ backgroundColor: project.palette.accent }}
              />
              <span>Accent · {project.palette.accent}</span>
            </div>
          </div>

          <div className="lg:col-span-8 rounded-2xl glass-panel p-6 sm:p-8 space-y-5">
            <p className="text-base text-[var(--text-primary)] leading-relaxed">
              {project.overview[lang]}
            </p>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              {project.context[lang]}
            </p>
          </div>
        </section>

        {/* Objectives, Problem & Solution */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-[var(--border-hairline)]">
          <SpotlightCard
            accentBorder={project.palette.borderGlow}
            accentGlow={project.palette.accentSoft}
            className="rounded-2xl glass-panel p-7 space-y-3"
          >
            <h2 className="relative z-10 font-display font-bold text-xl text-[var(--text-primary)]">
              {t.caseStudy.problem}
            </h2>
            <p className="relative z-10 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {project.problem[lang]}
            </p>
          </SpotlightCard>

          <SpotlightCard
            accentBorder={project.palette.borderGlow}
            accentGlow={project.palette.accentSoft}
            className="rounded-2xl glass-panel p-7 space-y-3"
          >
            <h2 className="relative z-10 font-display font-bold text-xl text-[var(--text-primary)]">
              {t.caseStudy.solution}
            </h2>
            <p className="relative z-10 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {project.solution[lang]}
            </p>
          </SpotlightCard>
        </section>

        {/* Objectives, Personal Contribution, Process & Technologies */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 border-t border-[var(--border-hairline)]">
          <div className="lg:col-span-6 rounded-2xl glass-panel p-6 sm:p-8 space-y-6">
            <div className="space-y-3">
              <h2 className="font-display font-bold text-xl text-[var(--text-primary)]">
                {t.caseStudy.objectives}
              </h2>
              <ul className="space-y-2.5 text-sm sm:text-base text-[var(--text-secondary)]">
                {project.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span
                      className="w-1.5 h-1.5 mt-2 shrink-0"
                      style={{ backgroundColor: project.palette.accent }}
                    />
                    <span>{obj[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 pt-4 border-t border-[var(--border-hairline)]">
              <h2 className="font-display font-bold text-xl text-[var(--text-primary)]">
                {t.caseStudy.contribution}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {project.personalContribution[lang]}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl glass-panel p-6 sm:p-8 space-y-6">
            <div className="space-y-3">
              <h2 className="font-display font-bold text-xl text-[var(--text-primary)]">
                {t.caseStudy.process}
              </h2>
              <ol className="space-y-3 text-sm sm:text-base text-[var(--text-secondary)]">
                {project.creativeProcess.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-xs font-mono-tech text-[var(--text-muted)] mt-1">
                      0{idx + 1}.
                    </span>
                    <span>{step[lang]}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-3 pt-4 border-t border-[var(--border-hairline)]">
              <h2 className="font-display font-bold text-xl text-[var(--text-primary)]">
                {t.caseStudy.technologies}
              </h2>
              <p className="text-sm font-mono-tech text-[var(--text-primary)] leading-relaxed">
                {project.technologies.join(' · ')}
              </p>
            </div>
          </div>
        </section>

        {/* Implemented vs Planned Modules (explicitly shown for Shark Control Center) */}
        {project.modules && project.modules.length > 0 && (
          <section className="pt-8 border-t border-[var(--border-hairline)] space-y-6">
            <h2 className="font-display font-bold text-2xl text-[var(--text-primary)]">
              {t.caseStudy.devStatus}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl glass-panel p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono-tech text-[#3E6B00] dark:text-[#BCFF60]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{t.caseStudy.implementedTitle}</span>
                </div>
                <div className="divide-y divide-[var(--border-hairline)]">
                  {implementedModules.map((mod) => (
                    <div key={mod.name[lang]} className="py-3">
                      <div className="text-sm font-semibold text-[var(--text-primary)]">
                        {mod.name[lang]}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                        {mod.detail[lang]}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl glass-panel p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono-tech text-[var(--text-muted)]">
                  <Clock className="w-4 h-4" />
                  <span>{t.caseStudy.plannedTitle}</span>
                </div>
                <div className="divide-y divide-[var(--border-hairline)]">
                  {plannedModules.map((mod) => (
                    <div key={mod.name[lang]} className="py-3">
                      <div className="text-sm font-semibold text-[var(--text-primary)]">
                        {mod.name[lang]}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                        {mod.detail[lang]}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Multimedia Gallery & Interactive Concepts */}
        <section className="pt-8 border-t border-[var(--border-hairline)] space-y-6">
          <h2 className="font-display font-bold text-2xl text-[var(--text-primary)]">
            {t.caseStudy.gallery}
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {project.gallery.map((item) => (
              <figure
                key={item.id}
                data-cursor={item.type === 'image' ? 'media' : undefined}
                data-cursor-accent={project.palette.accent}
                className="rounded-2xl glass-panel p-4 space-y-3"
              >
                {item.type === 'image' && item.src ? (
                  <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#0A0D14] border border-white/10">
                    <img
                      src={item.src}
                      alt={item.title[lang]}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : item.conceptId ? (
                  <MotionFramePreview conceptId={item.conceptId} />
                ) : null}
                <figcaption className="px-1 space-y-1">
                  <div className="text-sm font-semibold text-[var(--text-primary)]">
                    {item.title[lang]}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {item.caption[lang]}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Verified Outcomes & Confirmed Links */}
        <section className="pt-8 border-t border-[var(--border-hairline)] grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl glass-panel p-6 space-y-3">
            <h2 className="font-display font-bold text-xl text-[var(--text-primary)]">
              {t.caseStudy.outcomes}
            </h2>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              {project.verifiedOutcomes.map((out, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span
                    className="w-1.5 h-1.5 mt-2 shrink-0"
                    style={{ backgroundColor: project.palette.accent }}
                  />
                  <span>{out[lang]}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl glass-panel p-6 space-y-3">
            <h2 className="font-display font-bold text-xl text-[var(--text-primary)]">
              {t.caseStudy.officialLinks}
            </h2>
            {project.confirmedLinks.length === 0 ? (
              <p className="text-sm text-[var(--text-muted)]">{t.caseStudy.noExternalLinks}</p>
            ) : (
              <div className="flex flex-wrap gap-3">
                {project.confirmedLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[var(--border-strong)] text-xs font-semibold hover:bg-black/[0.04] dark:hover:bg-white/[0.08]"
                  >
                    <span>{link.label[lang]}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Collaboration CTA */}
        <section className="pt-8 border-t border-[var(--border-hairline)]">
          <SpotlightCard
            accentBorder={project.palette.borderGlow}
            accentGlow={project.palette.accentSoft}
            className="rounded-3xl glass-panel p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
          >
            <div className="relative z-10 space-y-2 max-w-xl">
              <div className="text-xs font-mono-tech gradient-text-accent font-semibold">
                {t.contact.ctaStartCollab}
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[var(--text-primary)]">
                {t.contact.ctaHaveProject} {t.contact.ctaWorkTogether}
              </h2>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
              <HireMagneticButton to="/hire" className="px-5 py-3 text-xs sm:text-sm">
                <Sparkles className="w-4 h-4 text-[#BCFF60]" />
                <span>{t.contact.ctaSendProposal}</span>
              </HireMagneticButton>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] border border-[var(--border-hairline)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-all"
              >
                <span>{t.contact.ctaContactOmar}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </SpotlightCard>
        </section>

        {/* Previous / Next Case Study Navigation */}
        <nav
          aria-label="Navegação entre projetos"
          className="pt-10 border-t border-[var(--border-hairline)] grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {previous ? (
            <Link
              to={`/projetos/${previous.slug}`}
              data-cursor="project"
              data-cursor-accent={previous.palette.accent}
              className="rounded-2xl glass-panel p-6 hover:border-[var(--border-strong)] transition-all flex flex-col justify-between gap-2"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[var(--text-muted)]">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{t.caseStudy.previousProject}</span>
              </span>
              <span className="font-display font-bold text-lg text-[var(--text-primary)]">
                {previous.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {next && (
            <Link
              to={`/projetos/${next.slug}`}
              data-cursor="project"
              data-cursor-accent={next.palette.accent}
              className="rounded-2xl glass-panel p-6 hover:border-[var(--border-strong)] transition-all flex flex-col justify-between items-end text-right gap-2"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[var(--text-muted)]">
                <span>{t.caseStudy.nextProject}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
              <span className="font-display font-bold text-lg text-[var(--text-primary)]">
                {next.title}
              </span>
            </Link>
          )}
        </nav>
      </div>
    </motion.article>
  );
}
