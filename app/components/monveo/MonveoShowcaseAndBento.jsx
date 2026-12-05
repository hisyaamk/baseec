"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  BASEEC_LINKS,
  BENTO_PROMPTS,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
} from "./MonveoData";

export function FeatureShowcaseSection({ projects }) {
  const slides = projects?.length ? projects : DEFAULT_PROJECTS;
  const [activeIndex, setActiveIndex] = useState(0);
  const manualOverrideRef = useRef(false);
  const trackRef = useRef(null);
  const [stickyActive, setStickyActive] = useState(false);

  const safeIndex = Math.min(activeIndex, Math.max(0, slides.length - 1));

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktopMq = window.matchMedia("(min-width: 1024px)");

    const updateMode = () => {
      setStickyActive(!reduced && desktopMq.matches && slides.length > 1);
    };
    updateMode();
    desktopMq.addEventListener("change", updateMode);

    let raf = 0;
    const onScroll = () => {
      if (reduced || !desktopMq.matches || !trackRef.current || manualOverrideRef.current) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = trackRef.current.getBoundingClientRect();
        const scrollable = Math.max(1, trackRef.current.offsetHeight - window.innerHeight);
        const progress = Math.min(0.999, Math.max(0, -rect.top / scrollable));
        const idx = Math.floor(progress * slides.length);
        setActiveIndex(idx);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      desktopMq.removeEventListener("change", updateMode);
      window.removeEventListener("scroll", onScroll);
    };
  }, [slides.length]);

  const handleTabSelect = (index) => {
    manualOverrideRef.current = true;
    setActiveIndex(index);
    setTimeout(() => {
      manualOverrideRef.current = false;
    }, 3500);
  };

  const activeSlide = slides[safeIndex];

  return (
    <section
      className="monveo-showcase-outer"
      id="work"
      aria-label="Selected Baseec Tech projects"
    >
      <div
        className="monveo-showcase-track"
        ref={trackRef}
        style={stickyActive ? { minHeight: `${Math.max(170, slides.length * 65)}vh` } : undefined}
      >
        <div
          className="monveo-showcase-card"
          style={stickyActive ? { position: "sticky", top: "68px" } : undefined}
        >
          <div className="monveo-showcase-media">
            {slides.map((slide, idx) => (
              <div
                key={`${slide.title}-${idx}`}
                className={`monveo-showcase-slide ${idx === safeIndex ? "is-active" : ""}`}
                aria-hidden={idx !== safeIndex}
              >
                <img
                  src={slide.image || DEFAULT_PROJECTS[idx % DEFAULT_PROJECTS.length].image}
                  alt={`${slide.title} interface`}
                  loading={idx === 0 ? "eager" : "lazy"}
                  fetchPriority={idx === 0 ? undefined : "low"}
                  decoding="async"
                />
              </div>
            ))}
          </div>

          <div className="monveo-showcase-scrim" />

          <div className="monveo-showcase-content">
            <div className="monveo-showcase-copy" aria-live="polite">
              {activeSlide.type && (
                <span className="baseec-showcase-badge">{activeSlide.type}</span>
              )}
              <h3>{activeSlide.title}</h3>
              <p>{activeSlide.detail}</p>
              <div style={{ marginTop: "18px" }}>
                <Link className="monveo-cta-secondary" href={BASEEC_LINKS.contact}>
                  <span>Discuss a Similar Project</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="monveo-showcase-tabs" role="tablist" aria-label="Selected projects">
              {slides.map((slide, idx) => (
                <button
                  key={`${slide.title}-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={idx === safeIndex}
                  className={`monveo-showcase-tab ${idx === safeIndex ? "is-active" : ""}`}
                  onClick={() => handleTabSelect(idx)}
                >
                  <span>{slide.title}</span>
                  <span>{String(idx + 1).padStart(2, "0")}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BentoSystemSection({ services }) {
  const items = services?.length ? services : DEFAULT_SERVICES;
  const [promptIndex, setPromptIndex] = useState(0);
  const [charCount, setCharCount] = useState(BENTO_PROMPTS[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPromptIndex(2);
      setCharCount(BENTO_PROMPTS[2].length);
      return;
    }

    const current = BENTO_PROMPTS[promptIndex];
    let delay = deleting ? 26 : 48;

    if (!deleting && charCount >= current.length) {
      delay = 1800;
    } else if (deleting && charCount <= 0) {
      delay = 300;
    }

    const timer = setTimeout(() => {
      if (!deleting) {
        if (charCount < current.length) {
          setCharCount((c) => c + 1);
        } else {
          setDeleting(true);
        }
      } else if (charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setDeleting(false);
        setPromptIndex((i) => (i + 1) % BENTO_PROMPTS.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [promptIndex, charCount, deleting]);

  const typedText = BENTO_PROMPTS[promptIndex].slice(0, charCount);
  const card0 = items[0] || DEFAULT_SERVICES[0];
  const card1 = items[1] || DEFAULT_SERVICES[1];
  const card2 = items[2] || DEFAULT_SERVICES[2];
  const card3 = items[3] || DEFAULT_SERVICES[3];

  return (
    <section className="monveo-system-section" id="services" aria-labelledby="system-heading">
      <div className="monveo-shell">
        <div className="monveo-split-head">
          <h2 id="system-heading" className="monveo-h2">
            What we build across software, design, and data.
          </h2>
          <p className="monveo-lead-muted">
            Web and mobile products, thoughtful interfaces, and spatial or operational data
            systems—crafted by one focused studio team.
          </p>
        </div>

        <div className="monveo-bento-grid">
          <article className="monveo-bento-card monveo-bento-tall">
            <img
              src={card0.image || DEFAULT_SERVICES[0].image}
              alt=""
              className="monveo-bento-bg"
              loading="lazy"
              decoding="async"
            />
            <div className="monveo-bento-scrim" />

            <div className="monveo-bento-prompt" aria-hidden="true">
              <div className="monveo-bento-orb">
                <video
                  src="/assets/exploration/bento/ai-loading-icon.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              </div>
              <div className="monveo-typewriter">
                <span>{typedText}</span>
                <span className="monveo-cursor" />
              </div>
            </div>

            <div className="monveo-bento-copy">
              <h3>{card0.title}</h3>
              <p>{card0.description}</p>
            </div>
          </article>

          <article className="monveo-bento-card monveo-bento-wide">
            <img
              src={card1.image || DEFAULT_SERVICES[1].image}
              alt=""
              className="monveo-bento-bg"
              loading="lazy"
              decoding="async"
            />
            <div className="monveo-bento-scrim" />
            <div className="monveo-bento-copy">
              <h3>{card1.title}</h3>
              <p>{card1.description}</p>
            </div>
          </article>

          <article className="monveo-bento-card">
            <img
              src={card2.image || DEFAULT_SERVICES[2].image}
              alt=""
              className="monveo-bento-bg"
              loading="lazy"
              decoding="async"
            />
            <div className="monveo-bento-scrim" />
            <div className="monveo-bento-copy">
              <h3>{card2.title}</h3>
              <p>{card2.description}</p>
            </div>
          </article>

          <article className="monveo-bento-card">
            <img
              src={card3.image || DEFAULT_SERVICES[3].image}
              alt=""
              className="monveo-bento-bg"
              loading="lazy"
              decoding="async"
            />
            <div className="monveo-bento-scrim" />
            <div className="monveo-bento-copy">
              <h3>{card3.title}</h3>
              <p>{card3.description}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
