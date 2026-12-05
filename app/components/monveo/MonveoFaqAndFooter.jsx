"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Mail, MessageCircle, Pause, Play } from "lucide-react";
import { BASEEC_LINKS, DEFAULT_FAQS, DEFAULT_PROJECTS } from "./MonveoData";
import { BaseecWordmark } from "./MonveoIcons";
import Monveo3DLogo from "./Monveo3DLogo";

export function FaqSection({ projects, faqs }) {
  const projectSlides = (projects?.length ? projects : DEFAULT_PROJECTS).filter((p) => p.image);
  const slides = projectSlides.length ? projectSlides : DEFAULT_PROJECTS;
  const faqItems = faqs?.length ? faqs : DEFAULT_FAQS;

  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const safeIndex = Math.min(slideIndex, Math.max(0, slides.length - 1));

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPaused(true);
    }
  }, []);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIndex((i) => (i + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  const currentProject = slides[safeIndex];

  return (
    <section className="monveo-faq-section" id="faq" aria-labelledby="faq-heading">
      <div className="monveo-shell">
        <div className="monveo-faq-grid">
          <div
            className="monveo-carousel-wrap"
            aria-roledescription="carousel"
            aria-label="Baseec Tech project previews"
          >
            <div className="monveo-carousel-frame baseec-project-carousel-frame">
              {slides.map((slide, idx) => (
                <div
                  key={`${slide.title}-${idx}`}
                  className={`monveo-carousel-slide ${idx === safeIndex ? "is-active" : ""}`}
                  aria-hidden={idx !== safeIndex}
                >
                  <img
                    src={slide.image}
                    alt={`${slide.title} preview`}
                    loading="lazy"
                    fetchPriority={idx === 0 ? undefined : "low"}
                    decoding="async"
                  />
                </div>
              ))}
              {currentProject && (
                <div className="baseec-carousel-caption">
                  {currentProject.type && <span>{currentProject.type}</span>}
                  <strong>{currentProject.title}</strong>
                </div>
              )}
            </div>

            <div className="monveo-carousel-controls">
              <div className="monveo-carousel-bars">
                {slides.map((slide, idx) => (
                  <button
                    key={`${slide.title}-${idx}`}
                    type="button"
                    aria-label={`Show project ${idx + 1} of ${slides.length}`}
                    aria-current={idx === safeIndex ? "true" : undefined}
                    className={`monveo-carousel-bar ${idx === safeIndex ? "is-active" : ""}`}
                    onClick={() => setSlideIndex(idx)}
                  />
                ))}
              </div>

              <div className="monveo-carousel-right">
                <span className="monveo-carousel-counter" aria-live="polite">
                  {safeIndex + 1} / {slides.length}
                </span>
                <button
                  type="button"
                  className="monveo-carousel-pause"
                  onClick={() => setPaused((p) => !p)}
                >
                  {paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
                  <span>{paused ? "Play" : "Pause"}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="monveo-faq-col">
            <h2 id="faq-heading" className="monveo-h2">
              Frequently asked questions
            </h2>
            <div className="monveo-faq-list">
              {faqItems.map((item, idx) => (
                <details className="monveo-faq-item" key={`${item.question}-${idx}`}>
                  <summary className="monveo-faq-summary">
                    <span>{item.question}</span>
                    <ChevronDown size={22} className="monveo-faq-chevron" aria-hidden="true" />
                  </summary>
                  <div className="monveo-faq-answer">{item.answer}</div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCtaAndFooter({ projectCount = 3, teamCount = 3, anchorPrefix = "" }) {
  return (
    <section className="monveo-final-section" id="join" aria-labelledby="final-cta-heading">
      <img
        src="/assets/exploration/final-cta/background.webp"
        alt=""
        className="monveo-final-bg"
        loading="lazy"
        decoding="async"
      />
      <div className="monveo-final-scrim" />

      <div className="monveo-final-cta">
        <h2 id="final-cta-heading">What are you building next?</h2>
        <p>
          Share the idea, the operational bottleneck, or what you’ve built so far. Baseec Tech
          designs interfaces, builds software, and makes data easier to use.
        </p>
        <div className="monveo-cta-row">
          <Link className="monveo-cta-primary" href={BASEEC_LINKS.contact}>
            <span>Talk to Baseec</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <a className="monveo-cta-secondary" href={BASEEC_LINKS.email}>
            <Mail size={15} aria-hidden="true" />
            <span>Email Baseec</span>
          </a>
        </div>
        <div className="monveo-final-proof">
          <div className="monveo-proof-stat">
            <strong>{projectCount}+</strong>
            <span>Shipped Systems</span>
          </div>
          <div className="monveo-proof-stat">
            <strong>{teamCount} Builders</strong>
            <span>Software, Design &amp; Data</span>
          </div>
        </div>
      </div>

      <footer className="monveo-footer-card">
        <svg
          className="monveo-footer-watermark"
          viewBox="0 0 1200 180"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="baseecFooterGrad" x1="0" y1="0" x2="0" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#26262a" />
              <stop offset="1" stopColor="#141416" />
            </linearGradient>
          </defs>
          <text
            x="50%"
            y="148"
            textAnchor="middle"
            fill="url(#baseecFooterGrad)"
            fontSize="168"
            fontWeight="600"
            letterSpacing="-0.04em"
            fontFamily="var(--font-sans-monveo)"
          >
            Baseec Tech
          </text>
        </svg>

        <div className="monveo-footer-top">
          <div className="monveo-footer-brand">
            <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
              <Monveo3DLogo />
              <BaseecWordmark />
            </div>
            <p>
              Baseec Tech is a technology venture building thoughtful software, interface design,
              and data systems.
            </p>
            <div className="monveo-social-row">
              <a
                className="monveo-social-btn"
                href={BASEEC_LINKS.email}
                aria-label="Email Baseec Tech"
              >
                <Mail size={16} aria-hidden="true" />
              </a>
              <Link
                className="monveo-social-btn"
                href={BASEEC_LINKS.contact}
                aria-label="WhatsApp and Contact"
              >
                <MessageCircle size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="monveo-footer-col">
            <a href={`${anchorPrefix}#work`}>Selected Work</a>
            <a href={`${anchorPrefix}#services`}>What We Build</a>
            <a href={`${anchorPrefix}#studio`}>The Studio</a>
            <a href={`${anchorPrefix}#pricing`}>Pricing Plans</a>
            <a href={`${anchorPrefix}#faq`}>FAQ</a>
          </div>

          <div className="monveo-footer-col">
            <Link href={BASEEC_LINKS.contact}>Contact Studio</Link>
            <a href={BASEEC_LINKS.email}>{BASEEC_LINKS.emailDisplay}</a>
          </div>
        </div>

        <div className="monveo-footer-divider" />

        <div className="monveo-footer-bottom">
          <div className="monveo-footer-legal">
            <span>© {new Date().getFullYear()} Baseec Tech · Software, design, data.</span>
          </div>
        </div>
      </footer>
    </section>
  );
}
