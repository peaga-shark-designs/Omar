import React, { useRef } from 'react';
import { useIsTouchDevice, useReducedMotion } from '../hooks/useReducedMotion';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  accentGlow?: string;
  accentBorder?: string;
  enableTilt?: boolean;
  tiltStrength?: number;
}

export function SpotlightCard({
  children,
  className = '',
  accentGlow,
  accentBorder,
  enableTilt = false,
  tiltStrength = 5,
  style,
  ...rest
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || reducedMotion || isTouch) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    el.style.setProperty('--spot-x', `${x}px`);
    el.style.setProperty('--spot-y', `${y}px`);
    el.style.setProperty('--spot-opacity', '1');

    if (enableTilt) {
      const px = (x / rect.width - 0.5) * 2;
      const py = (y / rect.height - 0.5) * 2;
      const rotateY = px * tiltStrength;
      const rotateX = -py * tiltStrength;
      el.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(0)`;
    }
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--spot-opacity', '0');
    if (enableTilt) {
      el.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0)';
    }
  };

  const customVars: React.CSSProperties = {
    ...(accentGlow ? ({ '--project-spot': accentGlow } as React.CSSProperties) : {}),
    ...(accentBorder ? ({ '--project-spot-border': accentBorder } as React.CSSProperties) : {}),
    transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
    ...style,
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={customVars}
      className={`spotlight-surface ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
