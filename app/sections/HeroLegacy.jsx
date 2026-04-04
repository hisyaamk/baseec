"use client";

import { motion, useReducedMotion } from "motion/react";

export default function HeroLegacy() {
  const prefersReducedMotion = useReducedMotion();

  const introTransition = (delay = 0) => ({
    duration: prefersReducedMotion ? 0 : 0.7,
    delay,
    ease: [0.22, 1, 0.36, 1],
  });

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-28 pb-20 text-center">
      {/* Soft radial gradient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(165,180,252,0.25) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 80% 80%, rgba(196,181,253,0.18) 0%, transparent 60%)",
        }}
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-[10%] top-28 h-28 w-28 rounded-full bg-cyan-200/35 blur-3xl"
        animate={prefersReducedMotion ? undefined : { y: [0, -18, 0], x: [0, 10, 0] }}
        transition={prefersReducedMotion ? { duration: 0 } : { duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] bottom-24 h-36 w-36 rounded-full bg-indigo-200/30 blur-3xl"
        animate={prefersReducedMotion ? undefined : { y: [0, 16, 0], x: [0, -12, 0] }}
        transition={prefersReducedMotion ? { duration: 0 } : { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      />

      {/* Badge */}
      <motion.p
        className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-blue-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-blue-500"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={introTransition(0.05)}
      >
        <motion.span
          className="h-1.5 w-1.5 rounded-full bg-blue-400"
          animate={prefersReducedMotion ? undefined : { scale: [1, 1.35, 1] }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
        Digital Product Studio
      </motion.p>

      {/* Headline */}
      <motion.div
        className="mt-8"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={introTransition(0.14)}
      >
        <motion.h1
          className="font-[var(--font-display)] text-5xl font-bold leading-[1.0] text-slate-800 sm:text-7xl lg:text-8xl"
          animate={prefersReducedMotion ? undefined : { y: [0, -3, 0] }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          Stop Waiting.
        </motion.h1>
        <motion.h2
          className="mt-1 font-[var(--font-display)] text-5xl font-bold leading-[1.0] sm:text-7xl lg:text-8xl"
          style={{
            background: "linear-gradient(135deg, #131594 0%, #465cff 60%, #7dd3fc 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
          animate={prefersReducedMotion ? undefined : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 10, repeat: Infinity, ease: "linear" }}
        >
          Start Shipping.
        </motion.h2>
      </motion.div>

      {/* Subtext */}
      <motion.p
        className="mx-auto mt-7 max-w-lg text-lg leading-relaxed text-slate-500"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={introTransition(0.24)}
      >
        Let&apos;s make your dream happen. We help teams turn ideas into practical
        products across design, engineering, and data.
      </motion.p>

      {/* CTA row */}
      <motion.div
        className="mt-9 flex flex-wrap items-center justify-center gap-3"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={introTransition(0.34)}
      >
        <motion.a
          href="#contact"
          className="btn-pill bg-blue-500 text-white shadow-[0_4px_20px_rgba(99,102,241,0.35)]"
          whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.02 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
        >
          <p className="text-white">Start a Project </p>
          <span className="flex h-6 w-6 text-white items-center justify-center rounded-full bg-white/25">
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </span>
        </motion.a>
        <motion.a
          href="#showcase"
          className="btn-pill border border-slate-200 bg-white text-slate-700 shadow-sm"
          whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.01 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
        >
          View Cases
        </motion.a>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        className="mt-12 flex flex-col items-center gap-2 text-xs text-slate-400"
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={introTransition(0.5)}
      >
        <motion.svg
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
          animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </motion.svg>
        Scroll Down
      </motion.div>
    </section>
  );
}

