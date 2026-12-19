import { motion } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

/**
 * Motion-powered editorial reveal for React components and sections.
 * Uses transform & opacity only; respects prefers-reduced-motion.
 */
export default function CinematicReveal({
  children,
  delay = 0,
  y = 24,
  className = '',
  duration = 0.72,
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
