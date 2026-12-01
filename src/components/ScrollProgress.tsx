import { motion, useScroll } from 'motion/react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reducedMotion = useReducedMotion();

  if (reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left bg-[#4A7A00] dark:bg-[#BCFF60]"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
