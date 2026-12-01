import { useState } from 'react';
import { motion } from 'motion/react';
import { usePortfolio } from '../hooks/usePortfolioContext';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface MotionFramePreviewProps {
  conceptId:
    | 'shark-store-motion'
    | 'shark-control-topology'
    | 'spawnin-architecture'
    | 'sapwin-flow'
    | 'txica-monogram';
  animate?: boolean;
  compact?: boolean;
}

export function MotionFramePreview({
  conceptId,
  animate = true,
  compact = false,
}: MotionFramePreviewProps) {
  const { lang } = usePortfolio();
  const reducedMotion = useReducedMotion();
  const shouldAnimate = animate && !reducedMotion;
  const [selectedDomain, setSelectedDomain] = useState<'tickets' | 'mod' | 'audit'>('tickets');

  if (conceptId === 'shark-store-motion') {
    return (
      <div
        className={`relative w-full ${
          compact ? 'aspect-[16/10]' : 'aspect-video'
        } rounded-xl overflow-hidden bg-[#0B0D10] text-[#F5F7F2] border border-white/10 flex flex-col justify-between p-6 sm:p-8 select-none`}
      >
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(188,255,96,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(188,255,96,0.14) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <motion.div
          aria-hidden="true"
          className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[#BCFF60]/20 blur-3xl pointer-events-none"
          animate={shouldAnimate ? { scale: [1, 1.18, 1], opacity: [0.4, 0.75, 0.4] } : undefined}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono-tech text-[#94999F]">
          <span>SHARK STORE · MOTION STUDY</span>
          <span className="text-[#BCFF60]">16:9 KINETIC FRAME</span>
        </div>

        <div className="relative z-10 my-auto py-4">
          <motion.div
            animate={shouldAnimate ? { x: [0, 8, 0] } : undefined}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="font-display font-extrabold tracking-tight text-3xl sm:text-5xl leading-none"
          >
            SHARK <span className="text-[#BCFF60]">STORE</span>
          </motion.div>
          <p className="mt-2 text-xs sm:text-sm text-[#A5AAB0] max-w-md">
            {lang === 'pt'
              ? 'Sistema de identidade dinâmica, banners animados e contraste de assinatura.'
              : 'Dynamic identity system, animated banners, and signature contrast.'}
          </p>
        </div>

        <div className="relative z-10 overflow-hidden border-t border-white/10 pt-3">
          <div className={`flex gap-6 whitespace-nowrap text-[11px] font-mono-tech text-[#BCFF60] ${shouldAnimate ? 'animate-marquee' : ''}`}>
            <span>BRANDING · MOTION DESIGN · VISUAL DIRECTION · GRAPHIC SYSTEMS ·</span>
            <span>BRANDING · MOTION DESIGN · VISUAL DIRECTION · GRAPHIC SYSTEMS ·</span>
          </div>
        </div>
      </div>
    );
  }

  if (conceptId === 'shark-control-topology') {
    const domainInfo = {
      tickets: {
        title: lang === 'pt' ? 'Triagem & Tickets' : 'Triage & Tickets',
        status: lang === 'pt' ? 'Implementado' : 'Implemented',
        items:
          lang === 'pt'
            ? ['Abertura por departamento', 'Atribuição de equipa', 'Fecho estruturado']
            : ['Department routing', 'Team assignment', 'Structured closure'],
      },
      mod: {
        title: lang === 'pt' ? 'Moderação & Permissões' : 'Moderation & Permissions',
        status: lang === 'pt' ? 'Implementado' : 'Implemented',
        items:
          lang === 'pt'
            ? ['Controlo por cargo', 'Regras automatizadas', 'Proteção via Discord API']
            : ['Role-based control', 'Automated rules', 'Discord API protection'],
      },
      audit: {
        title: lang === 'pt' ? 'Auditoria Avançada' : 'Advanced Auditing',
        status: lang === 'pt' ? 'Planeado' : 'Planned',
        items:
          lang === 'pt'
            ? ['Arquivo central pesquisável', 'Relatórios de incidentes', 'Exportação estruturada']
            : ['Searchable central archive', 'Incident reporting', 'Structured export'],
      },
    }[selectedDomain];

    return (
      <div
        className={`relative w-full ${
          compact ? 'min-h-[240px]' : 'min-h-[300px]'
        } rounded-xl bg-[#0D1117] text-[#F5F7F2] border border-[#38BDF8]/25 p-5 sm:p-7 flex flex-col justify-between gap-4`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-[11px] font-mono-tech text-[#38BDF8]">
            SHARK CONTROL CENTER · ARCHITECTURE CONCEPT
          </span>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg">
            {(['tickets', 'mod', 'audit'] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedDomain(key);
                }}
                className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  selectedDomain === key
                    ? 'bg-[#38BDF8] text-[#0B0D10]'
                    : 'text-[#A5AAB0] hover:text-white'
                }`}
              >
                {key === 'tickets'
                  ? 'Tickets'
                  : key === 'mod'
                    ? lang === 'pt'
                      ? 'Permissões'
                      : 'Permissions'
                    : lang === 'pt'
                      ? 'Auditoria'
                      : 'Audit'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch">
          <div className="sm:col-span-2 rounded-lg border border-white/10 bg-white/[0.03] p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-display font-semibold text-base text-white">
                {domainInfo.title}
              </h4>
              <span
                className={`text-[11px] font-mono-tech ${
                  selectedDomain === 'audit' ? 'text-amber-300' : 'text-[#38BDF8]'
                }`}
              >
                {domainInfo.status}
              </span>
            </div>
            <ul className="mt-3 space-y-1.5 text-xs text-[#A5AAB0]">
              {domainInfo.items.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#38BDF8] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/[0.02] p-4 flex flex-col justify-center gap-2 text-xs font-mono-tech text-[#94999F]">
            <span>API: Discord Gateway</span>
            <span>
              {lang === 'pt' ? 'Estado: Protótipo Estrutural' : 'State: Structural Blueprint'}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (conceptId === 'txica-monogram') {
    return (
      <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#12100E] text-[#F5F7F2] border border-[#E8C476]/30 p-6 sm:p-8 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#E8C476]">
          <span>TXICA MOÇA · MONOGRAM STUDY</span>
          <span>COMMERCIAL JEWELRY</span>
        </div>

        <div className="my-auto flex items-center justify-center">
          <svg viewBox="0 0 200 120" className="w-48 h-28" aria-hidden="true">
            <circle cx="100" cy="60" r="50" fill="none" stroke="#E8C476" strokeOpacity="0.28" strokeWidth="1" />
            <circle cx="100" cy="60" r="38" fill="none" stroke="#E8C476" strokeOpacity="0.55" strokeWidth="1.2" />
            <path d="M68 42 H104 M86 42 V82" stroke="#E8C476" strokeWidth="3.2" strokeLinecap="square" />
            <path d="M104 82 V42 L120 64 L136 42 V82" fill="none" stroke="#F5F7F2" strokeWidth="2.8" strokeLinejoin="miter" />
          </svg>
        </div>

        <div className="flex items-center justify-between text-[11px] text-[#B8AEA0]">
          <span>
            {lang === 'pt'
              ? 'Curadoria comercial em parceria com ourives externos'
              : 'Commercial curation partnering with external goldsmiths'}
          </span>
          <span className="font-mono-tech text-[#E8C476]">TM</span>
        </div>
      </div>
    );
  }

  if (conceptId === 'spawnin-architecture') {
    const layers =
      lang === 'pt'
        ? ['Camada de Interface & Colaboração', 'Núcleo ERP · CRM · Permissões', 'Segurança & Registo de Auditoria']
        : ['Interface & Collaboration Layer', 'ERP · CRM · Permissions Core', 'Security & Audit Trail'];

    return (
      <div className="w-full rounded-xl bg-[#0F1219] text-[#F5F7F2] border border-[#818CF8]/30 p-6 space-y-3">
        <div className="text-[11px] font-mono-tech text-[#818CF8]">
          SPAWNIN ENTERPRISE SYSTEMS · DOMAIN LAYERS
        </div>
        <div className="space-y-2.5">
          {layers.map((layer, idx) => (
            <div
              key={layer}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 flex items-center justify-between"
            >
              <span className="text-sm font-medium">{layer}</span>
              <span className="text-xs font-mono-tech text-[#818CF8]">0{idx + 1}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // sapwin-flow
  const steps =
    lang === 'pt'
      ? ['Entrada de Processo', 'Validação & Responsável', 'Execução Estruturada', 'Registo Interno']
      : ['Process Intake', 'Validation & Owner', 'Structured Execution', 'Internal Record'];

  return (
    <div className="w-full rounded-xl bg-[#111317] text-[#F5F7F2] border border-white/15 p-6 space-y-4">
      <div className="text-[11px] font-mono-tech text-[#CBD5E1]">
        SAPWIN ENTERPRISE SYSTEMS · PROCESS SEQUENCE
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {steps.map((step, i) => (
          <div key={step} className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
            <div className="text-[11px] font-mono-tech text-[#94999F]">0{i + 1}</div>
            <div className="mt-1 text-xs font-medium text-white">{step}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
