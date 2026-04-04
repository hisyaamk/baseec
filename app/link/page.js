"use client";

import { motion, useReducedMotion } from "motion/react";

const contactItems = [
  {
    label: "Tell us about your idea on",
    value: "baseecbase@gmail.com",
    action: "Mail",
    href: "mailto:baseecbase@gmail.com",
    icon: "✉",
  },
  {
    label: "Whatsapp 1",
    value: "Ahmad Rifa'i",
    action: "Call",
    href: "https://api.whatsapp.com/send/?phone=6287777555336&text&app_absent=0",
    icon: "💬",
  },
  {
    label: "Whatsapp 2",
    value: "Khusnul Hisyam",
    action: "Call",
    href: "https://api.whatsapp.com/send/?phone=628558711886&text&app_absent=0",
    icon: "💬",
  },
  {
    label: "Whatsapp 3",
    value: "Sultan Atha Naufal",
    action: "Call",
    href: "https://api.whatsapp.com/send/?phone=6283815743382&text&app_absent=0",
    icon: "💬",
  },
];

export default function ContactLinksPage() {
  const prefersReducedMotion = useReducedMotion();

  const fade = (delay = 0) => ({
    initial: prefersReducedMotion ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: prefersReducedMotion
      ? { duration: 0 }
      : { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_#ecf5ff_0%,_#f8faff_45%,_#ffffff_100%)] px-6 py-12 lg:px-10">
      {/* Ambient blobs */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 top-0 h-72 w-72 rounded-full bg-cyan-100/50 blur-3xl"
        animate={prefersReducedMotion ? undefined : { x: [0, 14, 0], y: [0, -10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-24 h-72 w-72 rounded-full bg-indigo-100/40 blur-3xl"
        animate={prefersReducedMotion ? undefined : { x: [0, -12, 0], y: [0, 12, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <section className="relative mx-auto w-full max-w-4xl">
        {/* Header */}
        <motion.div className="mb-10 flex items-center justify-between gap-4" {...fade(0)}>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
              Baseec
            </p>
            <h1 className="font-[var(--font-display)] text-4xl font-bold text-slate-900 sm:text-5xl">
              Contact &amp; Links
            </h1>
          </div>
          <motion.a
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700"
            whileHover={prefersReducedMotion ? undefined : { y: -2, borderColor: "rgb(203 213 225)" }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
          >
            ← Back Home
          </motion.a>
        </motion.div>

        {/* Cards */}
        <div className="space-y-4">
          {contactItems.map((item, index) => (
            <motion.article
              key={item.value}
              className="group rounded-[2rem] border border-slate-200/80 bg-white/85 p-5 shadow-[0_12px_30px_rgba(15,23,42,0.04)] backdrop-blur-sm sm:p-7"
              {...fade(0.08 + index * 0.1)}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : { y: -4, boxShadow: "0 20px 48px rgba(5,30,61,0.09)", borderColor: "rgb(203 213 225 / 0.9)" }
              }
              whileTap={prefersReducedMotion ? undefined : { scale: 0.995 }}
            >
              <div className="flex items-center gap-4">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-400">{item.label}</p>
                  <p className="mt-1 truncate font-[var(--font-display)] text-2xl font-semibold text-slate-900 sm:text-3xl">
                    {item.value}
                  </p>
                </div>
                <motion.a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-14 min-w-[3.5rem] items-center justify-center rounded-2xl bg-[#051e3d] px-5 text-sm font-semibold text-white"
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.05, backgroundColor: "#0a3060" }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                >
                  {item.action}
                </motion.a>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </main>
  );
}
