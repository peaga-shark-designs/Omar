import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface SplitHeadlineProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  highlightLastWord?: boolean;
}

export function SplitHeadline({
  text,
  className = '',
  as = 'h1',
  highlightLastWord = false,
}: SplitHeadlineProps) {
  const reducedMotion = useReducedMotion();
  const words = text.split(' ');
  const Tag = as;

  if (reducedMotion) {
    return (
      <Tag className={className}>
        {words.map((word, idx) => (
          <React.Fragment key={`${word}-${idx}`}>
            <span
              className={
                highlightLastWord && idx === words.length - 1
                  ? 'gradient-text-accent'
                  : undefined
              }
            >
              {word}
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, idx) => {
        const isAccent = highlightLastWord && idx === words.length - 1;
        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0 pb-[0.06em]"
          >
            <motion.span
              className={`inline-block ${isAccent ? 'gradient-text-accent' : ''}`}
              initial={{ y: '105%', opacity: 0, filter: 'blur(6px)' }}
              animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
              transition={{
                duration: 0.72,
                delay: idx * 0.085,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}

interface ScrollHighlightParagraphProps {
  text: string;
  className?: string;
}

function ScrollHighlightMotion({ text, className = '' }: ScrollHighlightParagraphProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.9', 'end 0.45'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.4, 1], [0.48, 0.92, 1]);

  return (
    <motion.p ref={containerRef} style={{ opacity }} className={className}>
      {text}
    </motion.p>
  );
}

export function ScrollHighlightParagraph({ text, className = '' }: ScrollHighlightParagraphProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <p className={className}>{text}</p>;
  }

  return <ScrollHighlightMotion text={text} className={className} />;
}

const SCRAMBLE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·/';

export function ScrambleText({ text, className = '' }: { text: string; className?: string }) {
  const [display, setDisplay] = useState(text);
  const reducedMotion = useReducedMotion();
  const intervalRef = useRef<number | null>(null);

  const triggerScramble = () => {
    if (reducedMotion) return;
    if (intervalRef.current !== null) window.clearInterval(intervalRef.current);

    let iteration = 0;
    intervalRef.current = window.setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < iteration) return text[idx];
            return SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
          })
          .join('')
      );
      iteration += 0.55;
      if (iteration >= text.length) {
        if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
        setDisplay(text);
      }
    }, 24);
  };

  return (
    <span onMouseEnter={triggerScramble} className={className}>
      {display}
    </span>
  );
}
