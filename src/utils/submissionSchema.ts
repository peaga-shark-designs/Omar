export type SubmissionKind = 'contact' | 'hire';

export type SubmissionCategory =
  | 'contact_message'
  | 'project_proposal'
  | 'collaboration_request'
  | 'professional_opportunity';

export type SubmissionStatus =
  | 'new'
  | 'in_review'
  | 'in_contact'
  | 'accepted_discussion'
  | 'declined'
  | 'archived';

export type ContactReason =
  | 'general'
  | 'networking'
  | 'partnerships'
  | 'opportunities'
  | 'communities'
  | 'feedback'
  | 'other';

export type HireAreaId =
  | 'software_dev'
  | 'branding_design'
  | 'business_mgmt'
  | 'uiux_experience'
  | 'partnerships_collab';

export type BudgetOption =
  | 'up_to_250'
  | '250_500'
  | '500_1000'
  | '1000_2500'
  | '2500_plus'
  | 'tbd';

export type TimelineOption =
  | 'asap'
  | 'up_to_1_month'
  | '1_to_3_months'
  | 'flexible'
  | 'tbd';

export interface HireCollaborationArea {
  id: HireAreaId;
  accent: string;
  title: { pt: string; en: string };
  summary: { pt: string; en: string };
  capabilities: Array<{
    id: string;
    label: { pt: string; en: string };
  }>;
}

export const HIRE_COLLABORATION_AREAS: HireCollaborationArea[] = [
  {
    id: 'software_dev',
    accent: '#38BDF8',
    title: {
      pt: 'Software & Development',
      en: 'Software & Development',
    },
    summary: {
      pt: 'Construção de plataformas digitais, ferramentas internas e automação operacional.',
      en: 'Digital platforms, internal tooling, and operational automation.',
    },
    capabilities: [
      { id: 'websites', label: { pt: 'Desenvolvimento de websites', en: 'Website development' } },
      { id: 'web-apps', label: { pt: 'Aplicações web', en: 'Web applications' } },
      { id: 'dashboards', label: { pt: 'Dashboards', en: 'Dashboards' } },
      { id: 'automation', label: { pt: 'Automação', en: 'Automation' } },
      { id: 'management-systems', label: { pt: 'Sistemas de gestão', en: 'Management systems' } },
      { id: 'tech-integrations', label: { pt: 'Integrações tecnológicas', en: 'Technology integrations' } },
    ],
  },
  {
    id: 'branding_design',
    accent: '#BCFF60',
    title: {
      pt: 'Branding & Creative Design',
      en: 'Branding & Creative Design',
    },
    summary: {
      pt: 'Identidade visual marcante, construção de marca e direção estética em movimento.',
      en: 'Distinct visual identity, brand systems, and motion direction.',
    },
    capabilities: [
      { id: 'visual-identity', label: { pt: 'Identidade visual', en: 'Visual identity' } },
      { id: 'logos', label: { pt: 'Logótipos', en: 'Logos' } },
      { id: 'corporate-branding', label: { pt: 'Branding empresarial', en: 'Corporate branding' } },
      { id: 'banners', label: { pt: 'Banners', en: 'Banners' } },
      { id: 'motion-design', label: { pt: 'Motion design', en: 'Motion design' } },
      { id: 'digital-comms', label: { pt: 'Comunicação digital', en: 'Digital communication' } },
    ],
  },
  {
    id: 'business_mgmt',
    accent: '#818CF8',
    title: {
      pt: 'Business & Management',
      en: 'Business & Management',
    },
    summary: {
      pt: 'Organização de equipas, definição de processos e estruturação estratégica.',
      en: 'Team organization, process definition, and strategic structuring.',
    },
    capabilities: [
      { id: 'project-planning', label: { pt: 'Planeamento de projetos', en: 'Project planning' } },
      { id: 'business-org', label: { pt: 'Organização empresarial', en: 'Business organization' } },
      { id: 'dept-structuring', label: { pt: 'Estruturação de departamentos', en: 'Department structuring' } },
      { id: 'process-def', label: { pt: 'Definição de processos', en: 'Process definition' } },
      { id: 'community-org', label: { pt: 'Organização de comunidades', en: 'Community organization' } },
    ],
  },
  {
    id: 'uiux_experience',
    accent: '#5EEAD4',
    title: {
      pt: 'UI/UX & Digital Experience',
      en: 'UI/UX & Digital Experience',
    },
    summary: {
      pt: 'Experiências digitais refinadas, arquitetura de interface e prototipagem funcional.',
      en: 'Refined digital experiences, interface architecture, and prototyping.',
    },
    capabilities: [
      { id: 'ui-design', label: { pt: 'Design de interfaces', en: 'Interface design' } },
      { id: 'website-redesign', label: { pt: 'Redesign de websites', en: 'Website redesign' } },
      { id: 'interactive-exp', label: { pt: 'Experiências interativas', en: 'Interactive experiences' } },
      { id: 'design-systems', label: { pt: 'Design systems', en: 'Design systems' } },
      { id: 'prototyping', label: { pt: 'Prototipagem', en: 'Prototyping' } },
    ],
  },
  {
    id: 'partnerships_collab',
    accent: '#E8C476',
    title: {
      pt: 'Partnerships & Collaboration',
      en: 'Partnerships & Collaboration',
    },
    summary: {
      pt: 'Parcerias estratégicas, co-criação tecnológica e oportunidades profissionais.',
      en: 'Strategic partnerships, joint technology ventures, and career opportunities.',
    },
    capabilities: [
      { id: 'strategic-partnerships', label: { pt: 'Parcerias estratégicas', en: 'Strategic partnerships' } },
      { id: 'tech-collaboration', label: { pt: 'Colaboração tecnológica', en: 'Technology collaboration' } },
      { id: 'joint-dev', label: { pt: 'Desenvolvimento conjunto de projetos', en: 'Joint project development' } },
      { id: 'prof-opportunities', label: { pt: 'Oportunidades profissionais', en: 'Professional opportunities' } },
    ],
  },
];

export const CONTACT_REASON_OPTIONS: Array<{ value: ContactReason; pt: string; en: string }> = [
  { value: 'general', pt: 'Questões gerais', en: 'General inquiries' },
  { value: 'networking', pt: 'Networking', en: 'Networking' },
  { value: 'partnerships', pt: 'Parcerias', en: 'Partnerships' },
  { value: 'opportunities', pt: 'Oportunidades profissionais', en: 'Professional opportunities' },
  { value: 'communities', pt: 'Comunidades digitais', en: 'Digital communities' },
  { value: 'feedback', pt: 'Feedback', en: 'Feedback' },
  { value: 'other', pt: 'Outros assuntos', en: 'Other topics' },
];

export const BUDGET_OPTIONS: Array<{ value: BudgetOption; pt: string; en: string }> = [
  { value: 'up_to_250', pt: 'Até 250 €', en: 'Up to €250' },
  { value: '250_500', pt: '250 € – 500 €', en: '€250 – €500' },
  { value: '500_1000', pt: '500 € – 1.000 €', en: '€500 – €1,000' },
  { value: '1000_2500', pt: '1.000 € – 2.500 €', en: '€1,000 – €2,500' },
  { value: '2500_plus', pt: '2.500 € ou mais', en: '€2,500 or more' },
  { value: 'tbd', pt: 'A definir', en: 'To be defined' },
];

export const TIMELINE_OPTIONS: Array<{ value: TimelineOption; pt: string; en: string }> = [
  { value: 'asap', pt: 'O mais breve possível', en: 'As soon as possible' },
  { value: 'up_to_1_month', pt: 'Até um mês', en: 'Up to one month' },
  { value: '1_to_3_months', pt: 'Entre um e três meses', en: 'One to three months' },
  { value: 'flexible', pt: 'Prazo flexível', en: 'Flexible timeline' },
  { value: 'tbd', pt: 'A definir', en: 'To be defined' },
];

export const SUBMISSION_STATUS_OPTIONS: Array<{ value: SubmissionStatus; pt: string; en: string }> = [
  { value: 'new', pt: 'Novo', en: 'New' },
  { value: 'in_review', pt: 'Em análise', en: 'In review' },
  { value: 'in_contact', pt: 'Em contacto', en: 'In contact' },
  { value: 'accepted_discussion', pt: 'Aceite para discussão', en: 'Accepted for discussion' },
  { value: 'declined', pt: 'Recusado', en: 'Declined' },
  { value: 'archived', pt: 'Arquivado', en: 'Archived' },
];

export interface ContactSubmissionPayload {
  name: string;
  email: string;
  organization?: string;
  reason: ContactReason;
  subject: string;
  message: string;
  privacyAccepted: boolean;
  websiteTrap?: string;
  formOpenedAt?: number;
}

export interface HireSubmissionPayload {
  selectedAreas: HireAreaId[];
  selectedCapabilities: string[];
  projectName: string;
  projectDescription: string;
  projectObjectives: string;
  desiredFeatures: string;
  referencesLinks?: string;
  budget: BudgetOption;
  timeline: TimelineOption;
  contactName: string;
  contactEmail: string;
  organization?: string;
  website?: string;
  additionalNotes?: string;
  privacyAccepted: boolean;
  websiteTrap?: string;
  formOpenedAt?: number;
}

export interface StoredSubmission {
  id: string;
  referenceCode: string;
  kind: SubmissionKind;
  category: SubmissionCategory;
  status: SubmissionStatus;
  createdAt: string;
  updatedAt: string;
  privateNotes: string;
  contactName: string;
  contactEmail: string;
  organization: string;
  summaryTitle: string;
  summarySubtitle: string;
  payload: Record<string, unknown>;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n/g, '\n').trim().slice(0, maxLength);
}

export function isSafeHttpUrl(raw: string): boolean {
  if (!raw) return true;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function classifyContactSubmission(reason: ContactReason): SubmissionCategory {
  if (reason === 'opportunities') return 'professional_opportunity';
  if (reason === 'networking' || reason === 'partnerships' || reason === 'communities') {
    return 'collaboration_request';
  }
  return 'contact_message';
}

export function classifyHireSubmission(
  areas: HireAreaId[],
  capabilities: string[]
): SubmissionCategory {
  if (
    areas.length === 1 &&
    areas[0] === 'partnerships_collab' &&
    capabilities.includes('prof-opportunities')
  ) {
    return 'professional_opportunity';
  }
  if (areas.length === 1 && areas[0] === 'partnerships_collab') {
    return 'collaboration_request';
  }
  return 'project_proposal';
}

export interface ValidationResult<T> {
  ok: boolean;
  errors: Record<string, string>;
  data?: T;
  spamDetected?: boolean;
}

export function validateContactPayload(
  raw: unknown,
  opts?: { enforceDwellMs?: number; nowMs?: number }
): ValidationResult<ContactSubmissionPayload> {
  const input = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const websiteTrap = typeof input.websiteTrap === 'string' ? input.websiteTrap.trim() : '';
  if (websiteTrap.length > 0) {
    return { ok: false, errors: { form: 'spam_detected' }, spamDetected: true };
  }

  if (opts?.enforceDwellMs && typeof input.formOpenedAt === 'number') {
    const elapsed = (opts.nowMs ?? Date.now()) - input.formOpenedAt;
    if (elapsed >= 0 && elapsed < opts.enforceDwellMs) {
      return { ok: false, errors: { form: 'too_fast' }, spamDetected: true };
    }
  }

  const name = cleanText(input.name, 120);
  const email = cleanText(input.email, 160).toLowerCase();
  const organization = cleanText(input.organization, 140);
  const reason = cleanText(input.reason, 40) as ContactReason;
  const subject = cleanText(input.subject, 160);
  const message = cleanText(input.message, 4000);
  const privacyAccepted = input.privacyAccepted === true;

  if (name.length < 2) errors.name = 'name_invalid';
  if (!EMAIL_RE.test(email)) errors.email = 'email_invalid';
  if (!CONTACT_REASON_OPTIONS.some((r) => r.value === reason)) errors.reason = 'reason_invalid';
  if (subject.length < 3) errors.subject = 'subject_invalid';
  if (message.length < 15) errors.message = 'message_too_short';
  if (!privacyAccepted) errors.privacyAccepted = 'privacy_required';

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: {},
    data: {
      name,
      email,
      organization,
      reason,
      subject,
      message,
      privacyAccepted,
      websiteTrap: '',
      formOpenedAt: typeof input.formOpenedAt === 'number' ? input.formOpenedAt : undefined,
    },
  };
}

export function validateHirePayload(
  raw: unknown,
  opts?: { enforceDwellMs?: number; nowMs?: number }
): ValidationResult<HireSubmissionPayload> {
  const input = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const websiteTrap = typeof input.websiteTrap === 'string' ? input.websiteTrap.trim() : '';
  if (websiteTrap.length > 0) {
    return { ok: false, errors: { form: 'spam_detected' }, spamDetected: true };
  }

  if (opts?.enforceDwellMs && typeof input.formOpenedAt === 'number') {
    const elapsed = (opts.nowMs ?? Date.now()) - input.formOpenedAt;
    if (elapsed >= 0 && elapsed < opts.enforceDwellMs) {
      return { ok: false, errors: { form: 'too_fast' }, spamDetected: true };
    }
  }

  const validAreaIds = new Set(HIRE_COLLABORATION_AREAS.map((a) => a.id));
  const selectedAreas = Array.isArray(input.selectedAreas)
    ? Array.from(
        new Set(
          input.selectedAreas
            .filter((v): v is HireAreaId => typeof v === 'string' && validAreaIds.has(v as HireAreaId))
        )
      )
    : [];

  const validCapIds = new Set(
    HIRE_COLLABORATION_AREAS.flatMap((a) => a.capabilities.map((c) => c.id))
  );
  const selectedCapabilities = Array.isArray(input.selectedCapabilities)
    ? Array.from(
        new Set(
          input.selectedCapabilities.filter(
            (v): v is string => typeof v === 'string' && validCapIds.has(v)
          )
        )
      )
    : [];

  const projectName = cleanText(input.projectName, 140);
  const projectDescription = cleanText(input.projectDescription, 3000);
  const projectObjectives = cleanText(input.projectObjectives, 2000);
  const desiredFeatures = cleanText(input.desiredFeatures, 2000);
  const referencesLinks = cleanText(input.referencesLinks, 1000);
  const budget = cleanText(input.budget, 40) as BudgetOption;
  const timeline = cleanText(input.timeline, 40) as TimelineOption;
  const contactName = cleanText(input.contactName, 120);
  const contactEmail = cleanText(input.contactEmail, 160).toLowerCase();
  const organization = cleanText(input.organization, 140);
  const website = cleanText(input.website, 260);
  const additionalNotes = cleanText(input.additionalNotes, 2000);
  const privacyAccepted = input.privacyAccepted === true;

  if (selectedAreas.length === 0) errors.selectedAreas = 'areas_required';
  if (projectName.length < 2) errors.projectName = 'project_name_invalid';
  if (projectDescription.length < 15) errors.projectDescription = 'project_description_short';
  if (!BUDGET_OPTIONS.some((b) => b.value === budget)) errors.budget = 'budget_invalid';
  if (!TIMELINE_OPTIONS.some((tl) => tl.value === timeline)) errors.timeline = 'timeline_invalid';
  if (contactName.length < 2) errors.contactName = 'contact_name_invalid';
  if (!EMAIL_RE.test(contactEmail)) errors.contactEmail = 'contact_email_invalid';
  if (website && !isSafeHttpUrl(website)) errors.website = 'website_invalid_url';
  if (!privacyAccepted) errors.privacyAccepted = 'privacy_required';

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: {},
    data: {
      selectedAreas,
      selectedCapabilities,
      projectName,
      projectDescription,
      projectObjectives,
      desiredFeatures,
      referencesLinks,
      budget,
      timeline,
      contactName,
      contactEmail,
      organization,
      website,
      additionalNotes,
      privacyAccepted,
      websiteTrap: '',
      formOpenedAt: typeof input.formOpenedAt === 'number' ? input.formOpenedAt : undefined,
    },
  };
}
