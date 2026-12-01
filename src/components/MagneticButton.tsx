import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useIsTouchDevice, useReducedMotion } from '../hooks/useReducedMotion';

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  to?: string;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
  strength?: number;
  target?: string;
  rel?: string;
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  to,
  type = 'button',
  ariaLabel,
  strength = 0.24,
  target,
  rel,
}: MagneticProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || isTouch || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x: dx, y: dy });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const innerStyle: React.CSSProperties =
    reducedMotion || isTouch
      ? {}
      : {
          transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
          transition:
            offset.x === 0 && offset.y === 0
              ? 'transform 340ms cubic-bezier(0.16, 1, 0.3, 1)'
              : 'transform 80ms linear',
        };

  const baseClass = `inline-flex items-center justify-center whitespace-nowrap shrink-0 active:scale-[0.98] transition-transform duration-150 ${className}`;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {to ? (
        <Link to={to} style={innerStyle} className={baseClass} aria-label={ariaLabel}>
          {children}
        </Link>
      ) : href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          style={innerStyle}
          className={baseClass}
          aria-label={ariaLabel}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          style={innerStyle}
          className={baseClass}
          aria-label={ariaLabel}
        >
          {children}
        </button>
      )}
    </div>
  );
}
