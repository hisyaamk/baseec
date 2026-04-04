"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

/**
 * Wraps an <img> with a subtle vertical parallax on scroll.
 * strength: how many pixels the image shifts (default 28).
 */
export default function ParallaxImage({ src, alt, className = "", strength = 28 }) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-strength, strength]
  );

  return (
    <div ref={ref} className="overflow-hidden">
      <motion.img
        src={src}
        alt={alt}
        style={{ y }}
        className={className}
      />
    </div>
  );
}
