import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { useIsTouchDevice, useReducedMotion } from '../hooks/useReducedMotion';
import { usePortfolio } from '../hooks/usePortfolioContext';
import {
  RectBounds,
  computeDampedAlpha,
  computeMagneticTarget,
  hasPointerSettled,
  lerpPoint,
} from '../utils/cursorMath';

type CursorVariant =
  | 'default'
  | 'button'
  | 'link'
  | 'project'
  | 'media'
  | 'brand'
  | 'navbar-monogram'
  | 'text';

const DEFAULT_PROJECT_ACCENT = '#BCFF60';

// Frame-rate-independent damping constants (1/s) tuned to reduce follow latency
// while preserving smooth multi-layer trailing depth across 60Hz/120Hz/144Hz monitors.
const CORE_DAMPING = 46;
const RING_DAMPING = 28;
const GLOW_DAMPING = 13;

export function InteractiveCursor() {
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();
  const { t, theme } = usePortfolio();

  const coreRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [pressed, setPressed] = useState(false);
  const [accentColor, setAccentColor] = useState<string>(DEFAULT_PROJECT_ACCENT);

  const visibleRef = useRef(false);
  const variantRef = useRef<CursorVariant>('default');
  const hoveredRectRef = useRef<RectBounds | null>(null);

  const posRef = useRef({
    targetX: -120,
    targetY: -120,
    coreX: -120,
    coreY: -120,
    ringX: -120,
    ringY: -120,
    glowX: -120,
    glowY: -120,
    initialized: false,
  });
  const lastTimeRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (reducedMotion || isTouch) {
      html.classList.remove('custom-cursor-active');
      return;
    }

    html.classList.add('custom-cursor-active');

    const applyVariant = (next: CursorVariant, accent: string, rect: RectBounds | null) => {
      variantRef.current = next;
      hoveredRectRef.current = rect;
      setVariant(next);
      setAccentColor(accent);
    };

    const detectContext = (target: HTMLElement | null) => {
      if (!target) {
        applyVariant('default', DEFAULT_PROJECT_ACCENT, null);
        return;
      }

      if (target.closest('input, textarea, select, [contenteditable="true"]')) {
        applyVariant('text', DEFAULT_PROJECT_ACCENT, null);
        return;
      }

      const navbarMonogramEl = target.closest('[data-cursor="navbar-monogram"]') as HTMLElement | null;
      if (navbarMonogramEl) {
        const rect = navbarMonogramEl.getBoundingClientRect();
        applyVariant(
          'navbar-monogram',
          navbarMonogramEl.dataset.cursorAccent || DEFAULT_PROJECT_ACCENT,
          { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
        );
        return;
      }

      const projectEl = target.closest('[data-cursor="project"]') as HTMLElement | null;
      if (projectEl) {
        applyVariant('project', projectEl.dataset.cursorAccent || DEFAULT_PROJECT_ACCENT, null);
        return;
      }

      const mediaEl = target.closest('[data-cursor="media"]') as HTMLElement | null;
      if (mediaEl) {
        applyVariant('media', mediaEl.dataset.cursorAccent || '#38BDF8', null);
        return;
      }

      if (target.closest('[data-cursor="brand"]')) {
        applyVariant('brand', '#BCFF60', null);
        return;
      }

      if (target.closest('button, [role="button"], [data-cursor="button"]')) {
        applyVariant('button', '#BCFF60', null);
        return;
      }

      if (target.closest('a[href], [data-cursor="link"]')) {
        applyVariant('link', '#5EEAD4', null);
        return;
      }

      applyVariant('default', DEFAULT_PROJECT_ACCENT, null);
    };

    const writeTransforms = (coreX: number, coreY: number, ringX: number, ringY: number, glowX: number, glowY: number) => {
      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${coreX.toFixed(2)}px, ${coreY.toFixed(2)}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowX.toFixed(2)}px, ${glowY.toFixed(2)}px, 0)`;
      }
    };

    const onMove = (e: MouseEvent) => {
      const p = posRef.current;
      p.targetX = e.clientX;
      p.targetY = e.clientY;

      // Snap cleanly on initial entry or re-entry so the reticle never streaks across the viewport
      if (!p.initialized || !visibleRef.current) {
        p.coreX = e.clientX;
        p.coreY = e.clientY;
        p.ringX = e.clientX;
        p.ringY = e.clientY;
        p.glowX = e.clientX;
        p.glowY = e.clientY;
        p.initialized = true;
        writeTransforms(p.coreX, p.coreY, p.ringX, p.ringY, p.glowX, p.glowY);
      }

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      detectContext(e.target as HTMLElement | null);
    };

    const onLeave = () => {
      visibleRef.current = false;
      hoveredRectRef.current = null;
      setVisible(false);
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    const tick = (now: number) => {
      const prev = lastTimeRef.current ?? now - 16.67;
      lastTimeRef.current = now;
      const dtSeconds = Math.max(0.001, (now - prev) / 1000);

      const p = posRef.current;
      if (p.initialized && visibleRef.current) {
        const pointerTarget = { x: p.targetX, y: p.targetY };
        const ringGoal =
          variantRef.current === 'navbar-monogram'
            ? computeMagneticTarget(pointerTarget, hoveredRectRef.current, 0.28, 0.22, 0.5, 14)
            : pointerTarget;

        const coreAlpha = computeDampedAlpha(CORE_DAMPING, dtSeconds);
        const ringAlpha = computeDampedAlpha(
          variantRef.current === 'navbar-monogram' ? RING_DAMPING + 6 : RING_DAMPING,
          dtSeconds
        );
        const glowAlpha = computeDampedAlpha(GLOW_DAMPING, dtSeconds);

        const nextCore = hasPointerSettled({ x: p.coreX, y: p.coreY }, pointerTarget, 0.04)
          ? pointerTarget
          : lerpPoint({ x: p.coreX, y: p.coreY }, pointerTarget, coreAlpha);

        const nextRing = hasPointerSettled({ x: p.ringX, y: p.ringY }, ringGoal, 0.04)
          ? ringGoal
          : lerpPoint({ x: p.ringX, y: p.ringY }, ringGoal, ringAlpha);

        const nextGlow = hasPointerSettled({ x: p.glowX, y: p.glowY }, pointerTarget, 0.08)
          ? pointerTarget
          : lerpPoint({ x: p.glowX, y: p.glowY }, pointerTarget, glowAlpha);

        const changed =
          nextCore.x !== p.coreX ||
          nextCore.y !== p.coreY ||
          nextRing.x !== p.ringX ||
          nextRing.y !== p.ringY ||
          nextGlow.x !== p.glowX ||
          nextGlow.y !== p.glowY;

        if (changed) {
          p.coreX = nextCore.x;
          p.coreY = nextCore.y;
          p.ringX = nextRing.x;
          p.ringY = nextRing.y;
          p.glowX = nextGlow.x;
          p.glowY = nextGlow.y;
          writeTransforms(p.coreX, p.coreY, p.ringX, p.ringY, p.glowX, p.glowY);
        }
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      html.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [reducedMotion, isTouch]);

  if (reducedMotion || isTouch) {
    return null;
  }

  const isLight = theme === 'light';
  const showCustom = visible && variant !== 'text';
  const isNavbarMonogram = variant === 'navbar-monogram';

  return (
    <>
      {/* Ambient chromatic cursor glow (multi-layer damped lerp) */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[1] will-change-transform"
        style={{
          opacity: showCustom
            ? variant === 'project' || variant === 'brand'
              ? 0.85
              : isNavbarMonogram
              ? 0.72
              : 0.55
            : 0,
          transition: 'opacity 220ms ease',
        }}
      >
        <div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-all duration-300"
          style={{
            width:
              variant === 'project' || variant === 'brand'
                ? '400px'
                : isNavbarMonogram
                ? '280px'
                : '320px',
            height:
              variant === 'project' || variant === 'brand'
                ? '400px'
                : isNavbarMonogram
                ? '280px'
                : '320px',
            background:
              variant === 'project'
                ? `radial-gradient(circle, ${accentColor}2A 0%, rgba(56,189,248,0.10) 46%, transparent 72%)`
                : isNavbarMonogram
                ? 'radial-gradient(circle, rgba(188,255,96,0.20) 0%, rgba(56,189,248,0.14) 44%, transparent 74%)'
                : 'radial-gradient(circle, rgba(188,255,96,0.14) 0%, rgba(94,234,212,0.09) 36%, rgba(167,139,250,0.06) 58%, transparent 74%)',
          }}
        />
      </div>

      {/* Interpolated frosted glass outer frame / contextual state */}
      <div
        ref={ringRef}
        aria-hidden="true"
        data-cursor-state={variant}
        className="fixed top-0 left-0 pointer-events-none z-[70] will-change-transform"
        style={{
          opacity: showCustom ? 1 : 0,
          transition: 'opacity 140ms ease',
        }}
      >
        {variant === 'project' ? (
          <div
            className={`-translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full backdrop-blur-xl border text-xs font-semibold tracking-tight whitespace-nowrap transition-transform duration-150 ${
              isLight
                ? 'bg-[#090D16]/90 text-[#F5F7FA] border-white/20'
                : 'bg-[#0B0F18]/82 text-[#F5F7FA] border-white/20'
            } ${pressed ? 'scale-90' : 'scale-100'}`}
            style={{
              boxShadow: `0 10px 30px -4px ${accentColor}55, inset 0 1px 0 rgba(255,255,255,0.22)`,
              borderColor: `${accentColor}88`,
            }}
          >
            <span
              className="w-1.5 h-1.5 rotate-45 shrink-0"
              style={{ backgroundColor: accentColor }}
            />
            <span>{t.cursor.viewProject}</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
          </div>
        ) : variant === 'media' ? (
          <div
            className={`-translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-xl border text-[11px] font-medium whitespace-nowrap transition-transform duration-150 ${
              isLight
                ? 'bg-white/85 text-[#090D16] border-black/15 shadow-lg'
                : 'bg-[#0C121E]/80 text-[#F5F7FA] border-white/20 shadow-[0_10px_28px_rgba(56,189,248,0.25)]'
            } ${pressed ? 'scale-90' : 'scale-100'}`}
          >
            <Maximize2 className="w-3 h-3 text-[#38BDF8]" />
            <span>{t.cursor.exploreMedia}</span>
          </div>
        ) : isNavbarMonogram ? (
          <div
            className={`relative -translate-x-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              pressed ? 'scale-85' : 'scale-100'
            }`}
          >
            {/* Architectural Luminous Framing Disk (zero text blur) */}
            <span
              className={`absolute inset-1 rounded-xl border transition-all duration-200 ${
                isLight
                  ? 'border-[#3E6B00]/45 bg-[#BCFF60]/[0.05] shadow-[0_6px_18px_rgba(62,107,0,0.14)]'
                  : 'border-[#BCFF60]/55 bg-[#BCFF60]/[0.03] shadow-[0_0_24px_rgba(188,255,96,0.22)]'
              }`}
            />
            {/* 4 Corner Registration Brackets matching MonogramLogo geometry */}
            <svg
              viewBox="0 0 48 48"
              fill="none"
              className="w-12 h-12 overflow-visible"
              aria-hidden="true"
            >
              <path
                d="M4 13V4H13M35 4H44V13M44 35V44H35M13 44H4V35"
                fill="none"
                stroke={isLight ? '#3E6B00' : '#BCFF60'}
                strokeWidth="1.5"
                strokeLinecap="square"
              />
              <polygon points="40,7 42,9 40,11 38,9" fill="#38BDF8" />
            </svg>
            {/* Bottom-anchored micro navigation cue (positioned below reticle so never clipped at top bar) */}
            <span
              className={`absolute top-full mt-1.5 px-2 py-0.5 rounded-md font-mono-tech text-[10px] font-semibold tracking-wider uppercase whitespace-nowrap border backdrop-blur-md ${
                isLight
                  ? 'bg-white/90 text-[#090D16] border-[#3E6B00]/30 shadow-sm'
                  : 'bg-[#090D16]/88 text-[#BCFF60] border-[#BCFF60]/35 shadow-[0_6px_16px_rgba(0,0,0,0.45)]'
              }`}
            >
              {t.cursor.homeMark}
            </span>
          </div>
        ) : variant === 'brand' ? (
          <div
            className={`-translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-xl rotate-45 border border-[#BCFF60]/70 bg-[#BCFF60]/10 backdrop-blur-[2px] shadow-[0_0_24px_rgba(188,255,96,0.28)] transition-all duration-200 flex items-center justify-center ${
              pressed ? 'scale-75' : 'scale-100'
            }`}
          >
            <span className="w-5 h-5 rounded-[4px] border border-[#38BDF8]/65" />
          </div>
        ) : variant === 'button' ? (
          <div
            className={`-translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full border backdrop-blur-[2px] transition-all duration-150 flex items-center justify-center ${
              isLight
                ? 'border-[#3E6B00]/65 bg-[#BCFF60]/18 shadow-[0_0_18px_rgba(62,107,0,0.18)]'
                : 'border-[#BCFF60]/75 bg-[#BCFF60]/12 shadow-[0_0_24px_rgba(188,255,96,0.28)]'
            } ${pressed ? 'scale-80' : 'scale-100'}`}
          >
            <span className="w-7 h-7 rounded-full border border-[#38BDF8]/35" />
          </div>
        ) : variant === 'link' ? (
          <div
            className={`-translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full border transition-all duration-150 ${
              isLight
                ? 'border-[#2563EB]/65 bg-[#2563EB]/10'
                : 'border-[#5EEAD4]/70 bg-[#5EEAD4]/10'
            } ${pressed ? 'scale-75' : 'scale-100'}`}
          />
        ) : (
          <div
            className={`-translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border backdrop-blur-[1.5px] transition-all duration-150 ${
              isLight
                ? 'border-[#090D16]/25 bg-white/15 shadow-[0_0_12px_rgba(15,23,42,0.08)]'
                : 'border-white/28 bg-white/[0.03] shadow-[0_0_16px_rgba(188,255,96,0.12)]'
            } ${pressed ? 'scale-75' : 'scale-100'}`}
          />
        )}
      </div>

      {/* Ultra-low-latency damped geometric core reticle */}
      <div
        ref={coreRef}
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[71] will-change-transform"
        style={{
          opacity: showCustom && variant !== 'project' && variant !== 'media' ? 1 : 0,
          transition: 'opacity 110ms ease',
        }}
      >
        {variant === 'link' ? (
          <div className="-translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5">
            <span
              className={`w-1.5 h-1.5 rotate-45 block transition-transform duration-150 ${
                isLight ? 'bg-[#2563EB]' : 'bg-[#5EEAD4]'
              } ${pressed ? 'scale-75' : 'scale-100'}`}
            />
            <span className="w-4 h-[1.5px] rounded-full block bg-gradient-to-r from-[#BCFF60] via-[#5EEAD4] to-[#38BDF8]" />
          </div>
        ) : (
          <div
            className={`-translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ${
              pressed ? 'scale-75' : 'scale-100'
            }`}
          >
            <span
              className={`block rotate-45 transition-all duration-150 ${
                variant === 'button'
                  ? 'w-2 h-2 bg-[#3E6B00] dark:bg-[#BCFF60] shadow-[0_0_8px_rgba(188,255,96,0.65)]'
                  : isNavbarMonogram
                  ? 'w-2.5 h-2.5 bg-gradient-to-tr from-[#BCFF60] via-[#5EEAD4] to-[#38BDF8] shadow-[0_0_12px_rgba(188,255,96,0.85)] ring-1 ring-white/50'
                  : variant === 'brand'
                  ? 'w-2.5 h-2.5 bg-gradient-to-tr from-[#BCFF60] to-[#38BDF8] shadow-[0_0_10px_rgba(56,189,248,0.75)]'
                  : 'w-2 h-2 bg-[#090D16] dark:bg-[#BCFF60] shadow-[0_0_6px_rgba(188,255,96,0.45)]'
              }`}
            />
          </div>
        )}
      </div>
    </>
  );
}
