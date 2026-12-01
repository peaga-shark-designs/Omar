import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { usePortfolio } from '../hooks/usePortfolioContext';
import { AboutSection } from '../sections/AboutSection';
import { ContactSection } from '../sections/ContactSection';
import { CreativeStudioSection } from '../sections/CreativeStudioSection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { HeroSection } from '../sections/HeroSection';
import { ProjectsShowcaseSection } from '../sections/ProjectsShowcaseSection';
import { SkillsSection } from '../sections/SkillsSection';
import { TechStackSection } from '../sections/TechStackSection';

export function HomePage() {
  const { lang } = usePortfolio();
  const { hash } = useLocation();

  useEffect(() => {
    document.title =
      lang === 'pt'
        ? 'OMAR. — Portefólio Profissional · Creative Developer'
        : 'OMAR. — Official Portfolio · Creative Developer';
  }, [lang]);

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  }, [hash]);

  return (
    <>
      <HeroSection />
      <ProjectsShowcaseSection />
      <AboutSection />
      <SkillsSection />
      <TechStackSection />
      <ExperienceSection />
      <CreativeStudioSection />
      <ContactSection />
    </>
  );
}
