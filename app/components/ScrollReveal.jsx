"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Wraps children with smooth in-view reveal and optional hover interaction.
 */
export default function ScrollReveal({
  children,
  delay = 0,
  className = "",
  y = 24,
  duration = 0.65,
  interactive = false,
}) {
  const prefersReducedMotion = useReducedMotion();

  const revealDelay = Math.min(delay * 0.08, 0.5);

  const initial = prefersReducedMotion
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y };
  const inView = { opacity: 1, y: 0 };
  const transition = prefersReducedMotion
    ? { duration: 0 }
    : { duration, delay: revealDelay, ease: [0.22, 1, 0.36, 1] };

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={inView}
      viewport={{ once: true, amount: 0.12 }}
      transition={transition}
      whileHover={
        interactive && !prefersReducedMotion
          ? { y: -4, scale: 1.005, transition: { duration: 0.2 } }
          : undefined
      }
    >
      {children}
    </motion.div>
  );
}
