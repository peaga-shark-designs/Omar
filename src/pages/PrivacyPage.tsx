import { useEffect } from 'react';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SpotlightCard } from '../components/SpotlightCard';
import { usePortfolio } from '../hooks/usePortfolioContext';

export function PrivacyPage() {
  const { lang } = usePortfolio();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title =
      lang === 'pt' ? 'Política de Privacidade — OMAR.' : 'Privacy Policy — OMAR.';
  }, [lang]);

  const sectionsPt = [
    {
      title: '1. Dados recolhidos e finalidade',
      body: 'Nos formulários das páginas «Contactar» e «Contratar OMAR», recolhemos apenas as informações que introduces voluntariamente (nome, endereço de email, organização opcional, contexto da mensagem ou proposta de projeto). Estes dados destinam-se exclusivamente a analisar o teu pedido, responder ao contacto ou avaliar uma eventual colaboração.',
    },
    {
      title: '2. Caráter não vinculativo das propostas',
      body: 'O envio de uma proposta através da página «Contratar OMAR» — incluindo a indicação de orçamento ou prazo — serve exclusivamente para enquadramento inicial da conversa. Não constitui automaticamente um contrato, aceitação comercial, reserva de disponibilidade ou obrigação de pagamento.',
    },
    {
      title: '3. Armazenamento seguro e proteção contra abuso',
      body: 'Os pedidos validados são armazenados numa área privada do servidor com acesso restrito a administração autenticada. Os formulários aplicam validação dupla (cliente e servidor), proteção anti-spam e limitação de pedidos por endereço para prevenir envios abusivos.',
    },
    {
      title: '4. Partilha, cookies e retenção',
      body: 'Este portefólio não utiliza cookies publicitários nem vende ou partilha dados pessoais com terceiros. Apenas preferências locais de idioma e tema visual são guardadas no teu navegador. Podes solicitar a eliminação de qualquer pedido submetido indicando o código de referência através da página Contactar.',
    },
  ];

  const sectionsEn = [
    {
      title: '1. Collected Data & Purpose',
      body: 'Across the Contact and Hire pages, we collect only the details you voluntarily provide (name, email address, optional organization, message context, or project proposal details). This information is used strictly to review your inquiry, respond to you, or evaluate a potential collaboration.',
    },
    {
      title: '2. Non-Binding Proposal Notice',
      body: 'Submitting a proposal through the Hire OMAR flow — including indicative budget brackets or timelines — serves solely to frame an initial conversation. It does not constitute a contract, commercial acceptance, reservation of capacity, or payment obligation.',
    },
    {
      title: '3. Secure Storage & Abuse Protection',
      body: 'Validated submissions are stored in a private server area accessible only through authenticated administrative sessions. Forms enforce client and server validation, anti-spam honeypot/timing checks, and per-client rate limiting.',
    },
    {
      title: '4. Sharing, Local Preferences & Deletion',
      body: 'This portfolio does not run advertising trackers and never sells or shares visitor data with third parties. Only your theme and language preferences are kept locally in your browser. You may request deletion of any submitted request by citing its reference code via the Contact page.',
    },
  ];

  const blocks = lang === 'pt' ? sectionsPt : sectionsEn;

  return (
    <div className="relative overflow-hidden py-14 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-panel text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{lang === 'pt' ? 'Voltar ao contacto' : 'Back to contact'}</span>
        </Link>

        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono-tech gradient-text-accent font-semibold">
            <ShieldCheck className="w-4 h-4 text-[#3E6B00] dark:text-[#BCFF60]" />
            <span>{lang === 'pt' ? 'Privacidade & Proteção de Dados' : 'Privacy & Data Protection'}</span>
          </div>
          <h1 className="text-section-display font-display font-bold gradient-text-primary">
            {lang === 'pt' ? 'Política de Privacidade' : 'Privacy Policy'}
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {lang === 'pt'
              ? 'Informação clara e transparente sobre como os teus dados são tratados e protegidos neste portefólio.'
              : 'Clear and transparent information on how your details are processed and safeguarded across this portfolio.'}
          </p>
        </div>

        <SpotlightCard className="rounded-2xl glass-panel p-6 sm:p-9 space-y-7">
          {blocks.map((block) => (
            <section key={block.title} className="relative z-10 space-y-2 pb-6 last:pb-0 border-b last:border-b-0 border-[var(--border-hairline)]">
              <h2 className="font-display font-bold text-lg text-[var(--text-primary)]">
                {block.title}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {block.body}
              </p>
            </section>
          ))}

          <div className="relative z-10 pt-2 flex flex-wrap items-center justify-between gap-4 text-xs font-mono-tech text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" />
              <span>OMAR. · Portugal</span>
            </span>
            <Link to="/hire" className="underline text-[var(--text-primary)] hover:text-[#3E6B00] dark:hover:text-[#BCFF60]">
              {lang === 'pt' ? 'Ir para Contratar OMAR' : 'Go to Hire OMAR'}
            </Link>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}
