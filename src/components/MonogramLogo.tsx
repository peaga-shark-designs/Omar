import React, { useId, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { usePortfolio } from '../hooks/usePortfolioContext';
import { useIsTouchDevice, useReducedMotion } from '../hooks/useReducedMotion';

export type MonogramLogoVariant = 'gradient' | 'dark' | 'light' | 'mono';
export type MonogramLogoMode = 'navbar' | 'hero' | 'compact' | 'mark';

export interface MonogramLogoProps {
  mode?: MonogramLogoMode;
  size?: 'sm' | 'md' | 'lg' | number;
  variant?: MonogramLogoVariant;
  showWordmark?: boolean;
  enable3D?: boolean;
  sequential?: boolean;
  subtleGlow?: boolean;
  className?: string;
}

export function MonogramLogo({
  mode = 'mark',
  size = 'md',
  variant = 'gradient',
  showWordmark,
  enable3D = true,
  sequential = true,
  subtleGlow = true,
  className = '',
}: MonogramLogoProps) {
  if (mode === 'hero') {
    return (
      <MonogramHeroStage
        enable3D={enable3D}
        sequential={sequential}
        subtleGlow={subtleGlow}
        className={className}
      />
    );
  }

  return (
    <MonogramInlineLockup
      mode={mode}
      size={size}
      variant={variant}
      showWordmark={showWordmark ?? (mode === 'navbar' || mode === 'compact')}
      enable3D={enable3D}
      sequential={sequential}
      subtleGlow={subtleGlow}
      className={className}
    />
  );
}

interface MonogramSymbolSvgProps {
  size: number;
  variant: MonogramLogoVariant;
  sequential: boolean;
  subtleGlow: boolean;
  reducedMotion: boolean;
  tiltActive?: boolean;
  className?: string;
}

function MonogramSymbolSvg({
  size,
  variant,
  sequential,
  subtleGlow,
  reducedMotion,
  tiltActive = false,
  className = '',
}: MonogramSymbolSvgProps) {
  const uid = useId().replace(/:/g, '');
  const bladeGradId = `monogram-blade-${uid}`;
  const coreGradId = `monogram-core-${uid}`;
  const sheenGradId = `monogram-sheen-${uid}`;

  const isAuto = variant === 'gradient';

  const upperFill =
    variant === 'dark'
      ? '#F5F7FA'
      : variant === 'light'
      ? '#090D16'
      : variant === 'mono'
      ? 'currentColor'
      : `url(#${bladeGradId})`;

  const lowerFill =
    variant === 'dark'
      ? '#CBD5E1'
      : variant === 'light'
      ? '#1E293B'
      : variant === 'mono'
      ? 'currentColor'
      : `url(#${bladeGradId})`;

  const coreFill = variant === 'mono' ? 'currentColor' : `url(#${coreGradId})`;
  const shouldAnimate = sequential && !reducedMotion;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 overflow-visible ${className}`}
      style={
        subtleGlow && variant !== 'mono'
          ? {
              filter: tiltActive
                ? 'drop-shadow(0 0 14px rgba(188, 255, 96, 0.34)) drop-shadow(0 4px 12px rgba(56, 189, 248, 0.2))'
                : 'drop-shadow(0 4px 12px rgba(188, 255, 96, 0.16))',
              transition: 'filter 240ms cubic-bezier(0.16, 1, 0.3, 1)',
            }
          : undefined
      }
      aria-hidden="true"
    >
      <defs>
        {isAuto && (
          <linearGradient id={bladeGradId} x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" className="[stop-color:#090D16] dark:[stop-color:#FFFFFF]" />
            <stop offset="55%" className="[stop-color:#1E293B] dark:[stop-color:#DCE5F2]" />
            <stop offset="100%" className="[stop-color:#334155] dark:[stop-color:#94A3B8]" />
          </linearGradient>
        )}
        <linearGradient id={coreGradId} x1="22" y1="27" x2="42" y2="37" gradientUnits="userSpaceOnUse">
          <stop offset="0%" className="[stop-color:#4D7C0F] dark:[stop-color:#BCFF60]" />
          <stop offset="56%" className="[stop-color:#0D9488] dark:[stop-color:#5EEAD4]" />
          <stop offset="100%" className="[stop-color:#2563EB] dark:[stop-color:#38BDF8]" />
        </linearGradient>
        <linearGradient id={sheenGradId} x1="12" y1="12" x2="52" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BCFF60" stopOpacity="0.72" />
          <stop offset="50%" stopColor="#5EEAD4" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.72" />
        </linearGradient>
      </defs>

      {/* Precision Corner Registration Ticks (Sequential Step 4 + Hover Expand) */}
      <motion.g
        initial={shouldAnimate ? { opacity: 0, scale: 0.85 } : false}
        animate={{
          opacity: variant === 'mono' ? 0.45 : tiltActive ? 1 : 0.72,
          scale: tiltActive ? 1.09 : 1,
        }}
        transition={{
          duration: tiltActive ? 0.25 : 0.45,
          delay: shouldAnimate && !tiltActive ? 0.36 : 0,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <path
          d="M10 17V10H17M47 10H54V17M54 47V54H47M17 54H10V47"
          fill="none"
          stroke={variant === 'mono' ? 'currentColor' : `url(#${sheenGradId})`}
          strokeWidth={tiltActive ? '1.5' : '1.25'}
          strokeLinecap="square"
          strokeOpacity={tiltActive ? '0.92' : '0.55'}
        />
      </motion.g>

      {/* Facet 1: Upper-Left Orbital Architecture (Sequential Step 1) */}
      <motion.g
        initial={shouldAnimate ? { opacity: 0, x: -7, y: -7, scale: 0.9 } : false}
        animate={{
          opacity: 1,
          x: tiltActive ? -0.9 : 0,
          y: tiltActive ? -0.9 : 0,
          scale: 1,
        }}
        transition={{ duration: 0.55, delay: shouldAnimate ? 0.04 : 0, ease: [0.16, 1, 0.3, 1] }}
      >
        <path d="M48 12H22L12 22V42L20 34V25L25 20H41L48 12Z" fill={upperFill} />
        {variant !== 'mono' && (
          <motion.path
            d="M46.5 13H22.5L13 22.5"
            fill="none"
            stroke="#BCFF60"
            strokeOpacity="0.68"
            strokeWidth="0.9"
            initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
            animate={{ pathLength: 1, opacity: 0.72 }}
            transition={{ duration: 0.5, delay: shouldAnimate ? 0.28 : 0, ease: [0.16, 1, 0.3, 1] }}
          />
        )}
      </motion.g>

      {/* Facet 2: Lower-Right Counter-Orbital Facet (Sequential Step 2) */}
      <motion.g
        initial={shouldAnimate ? { opacity: 0, x: 7, y: 7, scale: 0.9 } : false}
        animate={{
          opacity: variant === 'mono' ? 0.78 : 0.94,
          x: tiltActive ? 0.9 : 0,
          y: tiltActive ? 0.9 : 0,
          scale: 1,
        }}
        transition={{ duration: 0.55, delay: shouldAnimate ? 0.14 : 0, ease: [0.16, 1, 0.3, 1] }}
      >
        <path d="M16 52H42L52 42V22L44 30V39L39 44H23L16 52Z" fill={lowerFill} />
        {variant !== 'mono' && (
          <motion.path
            d="M17.5 51H41.5L51 41.5"
            fill="none"
            stroke="#38BDF8"
            strokeOpacity="0.58"
            strokeWidth="0.9"
            initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
            animate={{ pathLength: 1, opacity: 0.68 }}
            transition={{ duration: 0.5, delay: shouldAnimate ? 0.32 : 0, ease: [0.16, 1, 0.3, 1] }}
          />
        )}
      </motion.g>

      {/* Facet 3: Dynamic Forward Vector Core (Sequential Step 3) */}
      <motion.g
        initial={shouldAnimate ? { opacity: 0, x: -6, scale: 0.78 } : false}
        animate={{
          opacity: 1,
          x: tiltActive ? 1.8 : 0,
          scale: tiltActive ? 1.05 : 1,
        }}
        transition={{ duration: 0.52, delay: shouldAnimate ? 0.24 : 0, ease: [0.16, 1, 0.3, 1] }}
      >
        <path d="M27 28.5H41L37 35.5H23L27 28.5Z" fill={coreFill} />
        {variant !== 'mono' && (
          <path
            d="M27.4 29.1H40.2"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.55"
            strokeWidth="0.55"
          />
        )}
      </motion.g>

      {/* Geometric Micro-Vertex Nodes (Sequential Step 4) */}
      <motion.g
        initial={shouldAnimate ? { opacity: 0, scale: 0 } : false}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.38, delay: shouldAnimate ? 0.4 : 0, ease: [0.16, 1, 0.3, 1] }}
      >
        <polygon
          points="49,16 51.5,18.5 49,21 46.5,18.5"
          fill={variant === 'mono' ? 'currentColor' : '#BCFF60'}
        />
        <polygon
          points="15,43 17.5,45.5 15,48 12.5,45.5"
          fill={variant === 'mono' ? 'currentColor' : '#38BDF8'}
          fillOpacity="0.9"
        />
      </motion.g>
    </svg>
  );
}

function MonogramInlineLockup({
  mode,
  size,
  variant,
  showWordmark,
  enable3D,
  sequential,
  subtleGlow,
  className,
}: {
  mode: MonogramLogoMode;
  size: 'sm' | 'md' | 'lg' | number;
  variant: MonogramLogoVariant;
  showWordmark: boolean;
  enable3D: boolean;
  sequential: boolean;
  subtleGlow: boolean;
  className: string;
}) {
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();
  const containerRef = useRef<HTMLSpanElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });
  const [hovered, setHovered] = useState(false);

  const resolvedSymbolSize =
    typeof size === 'number'
      ? size
      : size === 'sm'
      ? 26
      : size === 'lg'
      ? 40
      : mode === 'navbar'
      ? 28
      : 30;

  const textClass =
    size === 'sm' || mode === 'navbar'
      ? 'text-[16px] tracking-[-0.03em]'
      : size === 'lg'
      ? 'text-2xl tracking-[-0.035em]'
      : 'text-[17px] tracking-[-0.03em]';

  const wordmarkColor =
    variant === 'dark'
      ? 'text-[#F5F7FA]'
      : variant === 'light'
      ? 'text-[#090D16]'
      : variant === 'mono'
      ? 'text-current'
      : 'text-[var(--text-primary)]';

  const dotColor =
    variant === 'mono'
      ? 'text-current opacity-75'
      : 'text-[#3E6B00] dark:text-[#BCFF60]';

  const canTilt3D = enable3D && !reducedMotion && !isTouch;
  const shouldAnimate = sequential && !reducedMotion;
  const isNavbarMode = mode === 'navbar';
  const isInteractiveHover = hovered || tilt.active;

  const handleMouseEnter = () => {
    setHovered(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (!hovered) setHovered(true);
    if (!canTilt3D || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
    setTilt({
      rx: -(ny - 0.5) * 18,
      ry: (nx - 0.5) * 20,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    if (!canTilt3D) return;
    setTilt({ rx: 0, ry: 0, active: false });
  };

  return (
    <span
      ref={containerRef}
      data-monogram-mode={mode}
      data-monogram-hovered={isInteractiveHover ? 'true' : 'false'}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group/monogram relative inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${
        isNavbarMode ? 'px-2 py-1 -mx-2 -my-1 rounded-xl transition-colors duration-300' : ''
      } ${className}`}
      style={
        canTilt3D
          ? {
              transform: `perspective(680px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
              transition: tilt.active
                ? 'transform 90ms linear'
                : 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)',
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
    >
      {/* Navbar Hover Glass Framing Surface & Subtle Ambient Volumetric Halo */}
      {isNavbarMode && variant !== 'mono' && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-xl border transition-all duration-300 ${
            isInteractiveHover
              ? 'opacity-100 border-[#3E6B00]/30 dark:border-[#BCFF60]/35 bg-black/[0.035] dark:bg-white/[0.055] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_6px_18px_-6px_rgba(188,255,96,0.22)]'
              : 'opacity-0 border-transparent'
          }`}
        />
      )}

      {subtleGlow && variant !== 'mono' && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-x-2 -inset-y-1.5 rounded-xl transition-opacity duration-300 ${
            isInteractiveHover ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(circle at 25% 50%, rgba(188, 255, 96, 0.22), rgba(56, 189, 248, 0.11) 55%, transparent 78%)',
          }}
        />
      )}

      <span
        className="relative inline-flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={
          canTilt3D
            ? {
                transform: isInteractiveHover ? 'translateZ(14px) scale(1.04)' : 'translateZ(10px)',
              }
            : undefined
        }
      >
        <MonogramSymbolSvg
          size={resolvedSymbolSize}
          variant={variant}
          sequential={sequential}
          subtleGlow={subtleGlow}
          reducedMotion={reducedMotion}
          tiltActive={isInteractiveHover}
        />
      </span>

      {showWordmark && (
        <motion.span
          initial={shouldAnimate ? { opacity: 0, x: -6 } : false}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: shouldAnimate ? 0.32 : 0, ease: [0.16, 1, 0.3, 1] }}
          className={`relative font-display font-extrabold leading-none ${textClass} ${wordmarkColor} transition-all duration-300`}
          style={
            canTilt3D
              ? {
                  transform: isInteractiveHover ? 'translateZ(9px)' : 'translateZ(6px)',
                }
              : undefined
          }
        >
          <span className="inline-flex items-baseline">
            <span>OMAR</span>
            <span
              className={`${dotColor} transition-transform duration-300 ${
                subtleGlow && variant !== 'mono' ? 'drop-shadow-[0_0_8px_rgba(188,255,96,0.45)]' : ''
              } ${isInteractiveHover && isNavbarMode ? 'scale-125' : ''}`}
            >
              .
            </span>
          </span>
          {isNavbarMode && variant !== 'mono' && (
            <span
              aria-hidden="true"
              className={`absolute left-0 right-0 -bottom-1 h-[1.5px] rounded-full bg-gradient-to-r from-[#BCFF60] via-[#5EEAD4] to-[#38BDF8] origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isInteractiveHover ? 'scale-x-100 opacity-95' : 'scale-x-0 opacity-0'
              }`}
            />
          )}
        </motion.span>
      )}
    </span>
  );
}

function MonogramHeroStage({
  enable3D,
  sequential,
  subtleGlow,
  className,
}: {
  enable3D: boolean;
  sequential: boolean;
  subtleGlow: boolean;
  className: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();
  const { t } = usePortfolio();
  const uid = useId().replace(/:/g, '');

  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 50, py: 50, active: false });
  const [pulseCount, setPulseCount] = useState(0);

  const canTilt3D = enable3D && !reducedMotion && !isTouch;
  const shouldAnimate = sequential && !reducedMotion;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt3D || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
    setTilt({
      rx: -(ny - 0.5) * 20,
      ry: (nx - 0.5) * 20,
      px: nx * 100,
      py: ny * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, px: 50, py: 50, active: false }));
  };

  const parallaxOffset = (factor: number) =>
    !canTilt3D
      ? {}
      : {
          transform: `translate3d(${(tilt.ry * factor).toFixed(1)}px, ${(-tilt.rx * factor).toFixed(1)}px, 0)`,
          transition: tilt.active
            ? 'transform 85ms linear'
            : 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1)',
        };

  const mainBladeGrad = `hero-monogram-blade-${uid}`;
  const coreGrad = `hero-monogram-core-${uid}`;
  const shadowGrad = `hero-monogram-shadow-${uid}`;
  const ringGrad = `hero-monogram-ring-${uid}`;

  return (
    <div
      ref={stageRef}
      data-testid="interactive-motion-logo"
      data-cursor="brand"
      data-pointer-active={tilt.active ? 'true' : 'false'}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => !reducedMotion && setPulseCount((c) => c + 1)}
      aria-label={t.hero.monogramLabel}
      className={`group relative w-full aspect-square max-w-[470px] mx-auto select-none flex items-center justify-center rounded-3xl glass-panel overflow-hidden ${className}`}
    >
      {/* Top specular glass edge */}
      <div
        aria-hidden="true"
        className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/55 dark:via-white/30 to-transparent pointer-events-none"
      />

      {/* Subtle volumetric glow layers */}
      {subtleGlow && (
        <>
          <div
            aria-hidden="true"
            className="absolute -top-12 -left-12 w-56 h-56 rounded-full bg-sky-400/18 dark:bg-sky-400/16 blur-3xl pointer-events-none transition-opacity duration-500 group-hover:opacity-90"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-14 -right-10 w-60 h-60 rounded-full bg-violet-500/14 dark:bg-violet-500/18 blur-3xl pointer-events-none transition-opacity duration-500 group-hover:opacity-90"
          />
        </>
      )}

      {/* Precision vector coordinate grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-45 dark:opacity-40 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--border-hairline) 1px, transparent 1px), linear-gradient(to bottom, var(--border-hairline) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(circle at center, black 35%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(circle at center, black 35%, transparent 78%)',
        }}
      />

      {/* Pointer-reactive subtle specular illumination */}
      {subtleGlow && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle 250px at ${tilt.px}% ${tilt.py}%, rgba(188, 255, 96, 0.22), rgba(56, 189, 248, 0.11) 45%, transparent 74%)`,
          }}
        />
      )}

      {/* Ambient breathing core */}
      {subtleGlow && (
        <div
          aria-hidden="true"
          className={`absolute w-56 h-56 rounded-full bg-[#BCFF60]/20 dark:bg-[#BCFF60]/15 blur-3xl pointer-events-none ${
            reducedMotion ? '' : 'animate-monogram-breathe'
          }`}
        />
      )}

      {/* Frosted inner optical prism chamber */}
      <div
        aria-hidden="true"
        className="absolute w-[70%] h-[70%] rounded-3xl rotate-45 border border-white/30 dark:border-white/10 bg-white/15 dark:bg-white/[0.025] backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.22)] pointer-events-none transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
      />

      {/* Click kinetic pulse ripple */}
      {pulseCount > 0 && !reducedMotion && (
        <motion.div
          key={pulseCount}
          aria-hidden="true"
          initial={{ opacity: 0.65, scale: 0.45 }}
          animate={{ opacity: 0, scale: 1.55 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="absolute w-52 h-52 rounded-3xl rotate-45 border border-[#BCFF60]/60 pointer-events-none"
        />
      )}

      {/* 3D Tilt & Sequential Facets Stage */}
      <div
        className="relative w-[82%] h-[82%] flex items-center justify-center"
        style={
          !canTilt3D
            ? undefined
            : {
                transform: `perspective(1000px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
                transition: tilt.active
                  ? 'transform 85ms linear'
                  : 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1)',
                transformStyle: 'preserve-3d',
              }
        }
      >
        {/* Outer Technical Arc Frame */}
        <motion.svg
          viewBox="0 0 400 400"
          initial={shouldAnimate ? { opacity: 0, scale: 0.92 } : false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: shouldAnimate ? 0.08 : 0, ease: [0.16, 1, 0.3, 1] }}
          className={`absolute inset-0 w-full h-full pointer-events-none ${
            reducedMotion ? '' : 'animate-orbit-slow'
          }`}
          aria-hidden="true"
        >
          <circle
            cx="200"
            cy="200"
            r="176"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeWidth="1"
            strokeDasharray="4 10"
          />
          <polygon points="200,18 205,24 200,30 195,24" fill="#BCFF60" />
          <polygon points="356,286 361,291 356,296 351,291" fill="#38BDF8" fillOpacity="0.85" />
        </motion.svg>

        {/* Counter-Rotating Gradient Precision Ring */}
        <motion.svg
          viewBox="0 0 400 400"
          initial={shouldAnimate ? { opacity: 0, scale: 0.9 } : false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: shouldAnimate ? 0.18 : 0, ease: [0.16, 1, 0.3, 1] }}
          className={`absolute inset-0 w-full h-full pointer-events-none ${
            reducedMotion ? '' : 'animate-orbit-reverse'
          }`}
          style={parallaxOffset(0.32)}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={ringGrad} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#BCFF60" />
              <stop offset="50%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#A78BFA" />
            </linearGradient>
          </defs>
          <circle
            cx="200"
            cy="200"
            r="142"
            fill="none"
            stroke={`url(#${ringGrad})`}
            strokeOpacity="0.45"
            strokeWidth="1.4"
            strokeDasharray="96 28 18 24"
          />
          <path
            d="M200 50 L200 62 M200 338 L200 350 M50 200 L62 200 M338 200 L350 200"
            stroke="currentColor"
            strokeOpacity="0.30"
            strokeWidth="1.2"
          />
        </motion.svg>

        {/* Depth Shadow Projection Layer (3D Parallax Counter-Layer) */}
        <svg
          viewBox="0 0 64 64"
          className="absolute w-[60%] h-[60%] pointer-events-none opacity-30 dark:opacity-35"
          style={parallaxOffset(-0.68)}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={shadowGrad} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#A78BFA" />
            </linearGradient>
          </defs>
          <path d="M48 12H22L12 22V42L20 34V25L25 20H41L48 12Z" fill={`url(#${shadowGrad})`} />
          <path d="M16 52H42L52 42V22L44 30V39L39 44H23L16 52Z" fill={`url(#${shadowGrad})`} />
        </svg>

        {/* Primary Sequential 3D Geometric Monogram */}
        <svg
          viewBox="0 0 64 64"
          className="relative w-[60%] h-[60%] overflow-visible drop-shadow-[0_22px_40px_rgba(0,0,0,0.42)]"
          style={parallaxOffset(0.85)}
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id={mainBladeGrad}
              x1={`${Math.max(0, tilt.px - 45)}%`}
              y1={`${Math.max(0, tilt.py - 45)}%`}
              x2={`${Math.min(100, tilt.px + 55)}%`}
              y2={`${Math.min(100, tilt.py + 55)}%`}
            >
              <stop offset="0%" className="[stop-color:#4A7A00] dark:[stop-color:#FFFFFF]" />
              <stop offset="52%" className="[stop-color:#090D16] dark:[stop-color:#DCE4F2]" />
              <stop offset="100%" className="[stop-color:#2563EB] dark:[stop-color:#93C5FD]" />
            </linearGradient>

            <linearGradient id={coreGrad} x1="23" y1="28" x2="41" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" className="[stop-color:#4D7C0F] dark:[stop-color:#BCFF60]" />
              <stop offset="55%" className="[stop-color:#0D9488] dark:[stop-color:#5EEAD4]" />
              <stop offset="100%" className="[stop-color:#2563EB] dark:[stop-color:#38BDF8]" />
            </linearGradient>
          </defs>

          {/* Corner Registration Brackets (Step 4) */}
          <motion.path
            d="M8 16V8H16M48 8H56V16M56 48V56H48M16 56H8V48"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.28"
            strokeWidth="0.7"
            initial={shouldAnimate ? { opacity: 0, scale: 0.92 } : false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: shouldAnimate ? 0.42 : 0, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Facet 1: Upper-Left Orbital Facet (Step 1) */}
          <motion.g
            initial={shouldAnimate ? { opacity: 0, x: -8, y: -8, scale: 0.92 } : false}
            animate={{
              opacity: 1,
              x: tilt.active ? -0.8 : 0,
              y: tilt.active ? -0.8 : 0,
              scale: 1,
            }}
            transition={{ duration: 0.65, delay: shouldAnimate ? 0.08 : 0, ease: [0.16, 1, 0.3, 1] }}
          >
            <path d="M48 12H22L12 22V42L20 34V25L25 20H41L48 12Z" fill={`url(#${mainBladeGrad})`} />
            <motion.path
              d="M46.5 13H22.4L13 22.4"
              fill="none"
              stroke="#BCFF60"
              strokeOpacity="0.65"
              strokeWidth="0.6"
              initial={shouldAnimate ? { pathLength: 0 } : false}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.65, delay: shouldAnimate ? 0.34 : 0, ease: [0.16, 1, 0.3, 1] }}
            />
          </motion.g>

          {/* Facet 2: Lower-Right Counter-Orbital Facet (Step 2) */}
          <motion.g
            initial={shouldAnimate ? { opacity: 0, x: 8, y: 8, scale: 0.92 } : false}
            animate={{
              opacity: 0.94,
              x: tilt.active ? 0.8 : 0,
              y: tilt.active ? 0.8 : 0,
              scale: 1,
            }}
            transition={{ duration: 0.65, delay: shouldAnimate ? 0.2 : 0, ease: [0.16, 1, 0.3, 1] }}
          >
            <path d="M16 52H42L52 42V22L44 30V39L39 44H23L16 52Z" fill={`url(#${mainBladeGrad})`} />
            <motion.path
              d="M17.5 51H41.6L51 41.6"
              fill="none"
              stroke="#38BDF8"
              strokeOpacity="0.55"
              strokeWidth="0.6"
              initial={shouldAnimate ? { pathLength: 0 } : false}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.65, delay: shouldAnimate ? 0.42 : 0, ease: [0.16, 1, 0.3, 1] }}
            />
          </motion.g>

          {/* Facet 3: Dynamic Forward Vector Core (Step 3) */}
          <motion.g
            initial={shouldAnimate ? { opacity: 0, x: -9, scale: 0.84 } : false}
            animate={
              reducedMotion
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    x: tilt.active ? 2.0 : [0, 1.0, 0],
                    scale: tilt.active ? 1.05 : 1,
                  }
            }
            transition={
              tilt.active
                ? { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
                : {
                    opacity: { duration: 0.6, delay: shouldAnimate ? 0.32 : 0 },
                    scale: { duration: 0.6, delay: shouldAnimate ? 0.32 : 0 },
                    x: { duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: shouldAnimate ? 0.35 : 0 },
                  }
            }
          >
            <path d="M27 28.5H41L37 35.5H23L27 28.5Z" fill={`url(#${coreGrad})`} />
            <path
              d="M27.4 29.1H40.2"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.58"
              strokeWidth="0.48"
            />
          </motion.g>

          {/* Precision Vertex Nodes (Step 4) */}
          <motion.g
            initial={shouldAnimate ? { opacity: 0, scale: 0 } : false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: shouldAnimate ? 0.48 : 0, ease: [0.16, 1, 0.3, 1] }}
          >
            <polygon points="49,16 51.5,18.5 49,21 46.5,18.5" fill="#BCFF60" />
            <polygon points="15,43 17.5,45.5 15,48 12.5,45.5" fill="#38BDF8" fillOpacity="0.9" />
          </motion.g>
        </svg>
      </div>

      {/* Architectural Coordinate Footer */}
      <motion.div
        initial={shouldAnimate ? { opacity: 0, y: 6 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: shouldAnimate ? 0.5 : 0, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[11px] font-mono-tech text-[var(--text-muted)] pointer-events-none"
      >
        <span>OMAR · MONOGRAM</span>
        <span className="hidden sm:inline">{t.hero.monogramHint}</span>
      </motion.div>
    </div>
  );
}

export default MonogramLogo;
