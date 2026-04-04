"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import ScrollReveal from "../components/ScrollReveal";

const testimonials = [
  {
    quote:
      "Baseec brought structure and speed to our product roadmap. We shipped faster without sacrificing quality.",
    person: "Founder, Growth Startup",
  },
  {
    quote:
      "The team communicates clearly, executes quickly, and consistently gives practical technical direction.",
    person: "COO, Consumer App",
  },
  {
    quote:
      "Strong blend of design taste and engineering depth. We saw immediate improvement in execution quality.",
    person: "CEO, Services Platform",
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const intervalId = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 4200);

    return () => clearInterval(intervalId);
  }, []);

  const active = testimonials[activeIndex];

  return (
    <section className="mx-auto w-full max-w-6xl px-6 pb-20 lg:px-10">
      <ScrollReveal interactive>
        <div className="glass-card overflow-hidden rounded-3xl p-8 shadow-sm md:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-900">
            What Clients Say
          </p>
          <div className="mt-6 min-h-[11rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.person}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="max-w-4xl font-[var(--font-display)] text-2xl leading-snug text-slate-800 sm:text-3xl">
                  &ldquo;{active.quote}&rdquo;
                </p>
                <p className="mt-5 text-slate-400">{active.person}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center gap-2">
            {testimonials.map((item, index) => (
              <button
                key={item.person}
                aria-label={`Show testimonial ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "w-8 bg-blue-900"
                    : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
                type="button"
              />
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

