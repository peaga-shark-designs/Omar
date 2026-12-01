export type Language = 'pt' | 'en';
export type Theme = 'dark' | 'light';

export interface LocalizedText {
  pt: string;
  en: string;
}

export type ProjectCategory = 'all' | 'branding' | 'software' | 'enterprise';
export type ViewMode = 'grid' | 'list';

export interface ProjectModuleItem {
  name: LocalizedText;
  detail: LocalizedText;
  status: 'implemented' | 'planned';
}

export interface ProjectGalleryItem {
  id: string;
  type: 'image' | 'concept-frame';
  src?: string;
  conceptId?: 'shark-store-motion' | 'shark-control-topology' | 'spawnin-architecture' | 'sapwin-flow' | 'txica-monogram';
  title: LocalizedText;
  caption: LocalizedText;
}

export interface ProjectCaseStudy {
  id: string;
  index: string;
  slug: string;
  title: string;
  featured: boolean;
  filterCategory: Exclude<ProjectCategory, 'all'>;
  areas: LocalizedText[];
  statusLabel: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  coverImage: string;
  coverAlt: LocalizedText;
  palette: {
    accent: string;
    accentSoft: string;
    borderGlow: string;
    surfaceTint: string;
  };
  overview: LocalizedText;
  context: LocalizedText;
  objectives: LocalizedText[];
  problem: LocalizedText;
  solution: LocalizedText;
  personalContribution: LocalizedText;
  creativeProcess: LocalizedText[];
  technologies: string[];
  modules?: ProjectModuleItem[];
  verifiedOutcomes: LocalizedText[];
  confirmedLinks: { label: LocalizedText; url: string }[];
  gallery: ProjectGalleryItem[];
}

export type SkillMaturity = 'demonstrated' | 'proven' | 'developing';

export interface SkillItem {
  id: string;
  name: LocalizedText;
  maturity: SkillMaturity;
  context: LocalizedText;
}

export interface SkillPillar {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  items: SkillItem[];
}

export interface TechToolItem {
  id: string;
  name: string;
  category: LocalizedText;
  usage: LocalizedText;
}

export interface ExperienceRecord {
  id: string;
  organization: LocalizedText;
  role: LocalizedText;
  period: LocalizedText;
  scope: LocalizedText;
  responsibilities: LocalizedText[];
  contributions: LocalizedText[];
  verifiedNote: LocalizedText;
}

export interface StudioWorkItem {
  id: string;
  title: LocalizedText;
  projectSlug: string;
  projectName: string;
  medium: LocalizedText;
  kind: 'image' | 'motion-study' | 'monogram-study' | 'interface-concept';
  imageSrc?: string;
  conceptId?: 'shark-store-motion' | 'shark-control-topology' | 'spawnin-architecture' | 'sapwin-flow' | 'txica-monogram';
  description: LocalizedText;
  accentColor: string;
}

export interface SearchEntry {
  id: string;
  kind: 'project' | 'skill' | 'tech' | 'section' | 'page' | 'link';
  title: string;
  subtitle: string;
  keywords: string;
  to?: string;
  href?: string;
  sectionId?: string;
}
