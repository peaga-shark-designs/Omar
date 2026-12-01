import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useIsTouchDevice, useReducedMotion } from '../hooks/useReducedMotion';

interface HireMagneticButtonProps {
  children: React.ReactNode;
  to?: string;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
}

export function HireMagneticButton({
  children,
  to = '/hire',
  onClick,
  className = '',
  ariaLabel,
}: HireMagneticButtonProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();

  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [spot, setSpot] = useState({ px: 50, py: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || isTouch || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const rx = e.clientX - rect.left;
    const ry = e.clientY - rect.top;
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    setOffset({ x: dx, y: dy });
    setSpot({
      px: (rx / rect.width) * 100,
      py: (ry / rect.height) * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
    setSpot((prev) => ({ ...prev, active: false }));
  };

  const style: React.CSSProperties =
    reducedMotion || isTouch
      ? {}
      : {
          transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
          transition: spot.active
            ? 'transform 80ms linear'
            : 'transform 340ms cubic-bezier(0.16, 1, 0.3, 1)',
        };

  const innerContent = (
    <span className="relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl p-[1.5px] hire-cta-gradient shadow-[0_8px_28px_rgba(188,255,96,0.22)] hover:shadow-[0_12px_34px_rgba(56,189,248,0.32)] transition-shadow duration-300">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(circle 80px at ${spot.px}% ${spot.py}%, rgba(255,255,255,0.65), transparent 70%)`,
        }}
      />
      <span
        className={`relative z-10 inline-flex items-center justify-center gap-2 rounded-[10.5px] bg-[#0B101B] text-[#F5F7FA] dark:bg-[#0B101B]/92 dark:text-[#F5F7FA] font-semibold whitespace-nowrap shrink-0 ${className}`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[10.5px] transition-opacity duration-200"
          style={{
            opacity: spot.active ? 0.35 : 0,
            background: `radial-gradient(circle 90px at ${spot.px}% ${spot.py}%, rgba(188,255,96,0.55), rgba(56,189,248,0.25) 55%, transparent 80%)`,
          }}
        />
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      </span>
    </span>
  );

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block shrink-0"
    >
      {onClick ? (
        <button
          type="button"
          onClick={onClick}
          style={style}
          aria-label={ariaLabel}
          className="inline-flex items-center whitespace-nowrap shrink-0 active:scale-[0.98]"
        >
          {innerContent}
        </button>
      ) : (
        <Link
          to={to}
          style={style}
          aria-label={ariaLabel}
          className="inline-flex items-center whitespace-nowrap shrink-0 active:scale-[0.98]"
        >
          {innerContent}
        </Link>
      )}
    </div>
  );
}
