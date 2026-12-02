"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

const NAV_LINKS = [
  { label: "Services", href: "#services", section: "services" },
  { label: "Process", href: "#process", section: "process" },
  { label: "Cases", href: "#showcase", section: "showcase" },
];

export default function Navbar() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.section);

    const observers = sectionIds.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { threshold: 0.35, rootMargin: "-80px 0px -40% 0px" }
      );
      obs.observe(el);
      return obs;
    });

    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      observers.forEach((obs) => obs?.disconnect());
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="fixed top-5 left-0 right-0 z-50 flex justify-center px-4">
      <motion.header
        className="flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-3 py-2 backdrop-blur-xl"
        animate={{
          boxShadow: scrolled
            ? "0 8px 32px rgba(0,0,0,0.10)"
            : "0 4px 24px rgba(0,0,0,0.07)",
        }}
        transition={{ duration: 0.3 }}
      >
        <span className="font-[var(--font-display)] pl-3 pr-2 text-base font-bold tracking-tight text-slate-800">
          Baseec.
        </span>

        <nav className="hidden items-center gap-1 md:flex">
          <a
            href="#"
            onClick={() => setActive("")}
            className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition hover:bg-slate-100 hover:text-slate-800"
          >
            <svg
              className="h-3.5 w-3.5 shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h4a1 1 0 001-1v-3h2v3a1 1 0 001 1h4a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
            Home
          </a>

          {NAV_LINKS.map(({ label, href, section }) => {
            const isActive = active === section;
            return (
              <a
                key={section}
                href={href}
                onClick={() => setActive(section)}
                className="relative rounded-full px-4 py-2 text-sm font-medium transition"
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-slate-100"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span
                  className={`relative z-10 transition-colors duration-200 ${
                    isActive
                      ? "text-slate-800"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {label}
                </span>
              </a>
            );
          })}
        </nav>

        <a
          href="/contact"
          className="ml-1 flex items-center gap-2 rounded-full bg-blue-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-600"
        >
          <span className="text-white">Get in Touch</span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full text-white bg-white/25">
            <svg
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
              />
            </svg>
          </span>
        </a>
      </motion.header>
    </div>
  );
}
