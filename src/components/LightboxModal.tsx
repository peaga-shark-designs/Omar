import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePortfolio } from '../hooks/usePortfolioContext';
import type { StudioWorkItem } from '../types/portfolio';
import { MotionFramePreview } from './MotionFramePreview';

interface LightboxModalProps {
  items: StudioWorkItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}: LightboxModalProps) {
  const { lang, t } = usePortfolio();
  const [motionEnabled, setMotionEnabled] = useState(true);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex!] : null;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && activeIndex !== null) {
        onSelectIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft' && activeIndex !== null) {
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, activeIndex, items.length, onClose, onSelectIndex]);

  if (!isOpen || !activeItem) return null;

  const isAnimatedWork =
    activeItem.kind === 'motion-study' ||
    activeItem.kind === 'interface-concept' ||
    activeItem.kind === 'monogram-study';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.title[lang]}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#06080D]/85 backdrop-blur-xl p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-2xl border border-white/15 bg-[#0D111A]/85 backdrop-blur-2xl text-[#F5F7FA] overflow-hidden shadow-[0_32px_100px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.14)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/10">
          <div className="min-w-0">
            <p className="text-xs font-mono-tech text-[#94A3B8] truncate">
              {activeItem.projectName} · {activeItem.medium[lang]}
            </p>
            <h3 className="text-base sm:text-lg font-display font-semibold text-white truncate">
              {activeItem.title[lang]}
            </h3>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {isAnimatedWork && (
              <button
                type="button"
                onClick={() => setMotionEnabled((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.06] border border-white/15 text-xs font-medium text-[#F5F7FA] hover:bg-white/12 transition-colors whitespace-nowrap shrink-0"
                aria-label={t.studio.toggleMotion}
              >
                {motionEnabled ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{motionEnabled ? t.studio.motionActive : t.studio.motionPaused}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.studio.closeLightbox}
              className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center text-[#F5F7FA] hover:bg-white/12 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Media Stage */}
        <div className="p-6 bg-[#06080D]/80">
          {activeItem.kind === 'image' && activeItem.imageSrc ? (
            <div className="relative rounded-xl overflow-hidden bg-[#121622] border border-white/10">
              <img
                src={activeItem.imageSrc}
                alt={activeItem.title[lang]}
                referrerPolicy="no-referrer"
                className="w-full max-h-[58vh] object-cover"
              />
            </div>
          ) : activeItem.conceptId ? (
            <MotionFramePreview conceptId={activeItem.conceptId} animate={motionEnabled} />
          ) : null}
        </div>

        {/* Footer & Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-4 border-t border-white/10 bg-white/[0.02]">
          <p className="text-sm text-[#B4BCC8] max-w-xl">{activeItem.description[lang]}</p>
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to={`/projetos/${activeItem.projectSlug}`}
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#BCFF60] to-[#96F572] text-[#06080D] text-xs font-semibold shadow-[0_6px_20px_rgba(188,255,96,0.22)] hover:brightness-105 transition-all whitespace-nowrap shrink-0"
            >
              {t.projects.openCaseStudy}
            </Link>
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex! - 1 + items.length) % items.length)}
              aria-label={t.studio.previousWork}
              className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center text-[#F5F7FA] hover:bg-white/12 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex! + 1) % items.length)}
              aria-label={t.studio.nextWork}
              className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center text-[#F5F7FA] hover:bg-white/12 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
