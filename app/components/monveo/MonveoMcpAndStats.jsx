"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, Copy, SlidersHorizontal } from "lucide-react";
import {
  BASEEC_LINKS,
  DEFAULT_METRICS,
  DELIVERY_STEPS,
  PIPELINE_BREAKDOWN,
} from "./MonveoData";
import { BaseecBrandMark, PrimaryCtaPills } from "./MonveoIcons";

export function McpIntegrationSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BASEEC_LINKS.emailDisplay);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="monveo-mcp-section" aria-labelledby="architecture-heading">
      <div className="monveo-shell">
        <div className="monveo-split-head">
          <h2 id="architecture-heading" className="monveo-h2">
            From raw records
            <span className="monveo-h2-muted">to clear decisions.</span>
          </h2>
          <div>
            <p className="monveo-lead-muted">
              We connect maps, databases, and clean interfaces into one coherent product—and give
              your team direct content control through Baseec Kitchen.
            </p>
            <p className="monveo-mcp-sub">
              Direct access to engineering, design, and data specialists.
            </p>
          </div>
        </div>

        <div className="monveo-mcp-card">
          <img
            src="/assets/exploration/mcp/scene.webp"
            alt=""
            className="monveo-mcp-scene"
            loading="lazy"
            decoding="async"
          />
          <div className="monveo-mcp-scrim" />

          <div className="monveo-mcp-top">
            <div className="monveo-mcp-server-pill">
              <span className="monveo-mcp-server-label">Email</span>
              <span className="monveo-mcp-server-url">{BASEEC_LINKS.emailDisplay}</span>
              <button
                type="button"
                className="monveo-mcp-copy-btn"
                onClick={handleCopy}
                aria-label="Copy Baseec Tech studio email"
              >
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? `Copied ${BASEEC_LINKS.emailDisplay} to clipboard` : ""}
              </span>
            </div>
          </div>

          <div className="monveo-mcp-chat">
            <div className="monveo-mcp-chat-head">
              <div className="monveo-mcp-assistant">
                <BaseecBrandMark size={26} />
                <span>Baseec Studio</span>
              </div>
              <span className="monveo-mcp-status">
                <span className="monveo-status-dot" aria-hidden="true" />
                Kitchen CMS ready
              </span>
            </div>

            <div className="monveo-mcp-user-msg">How do you take a product from idea to launch?</div>

            <div className="monveo-mcp-tool-pill">baseec · discovery → design → production</div>

            <p className="monveo-mcp-reply">
              Every project combines <strong>clear scope</strong>, <strong>custom UI</strong>, and{" "}
              <strong>structured data</strong> across three core pillars:
            </p>

            <div className="monveo-mcp-breakdown">
              {PIPELINE_BREAKDOWN.map((row) => (
                <div key={row.area}>
                  <div className="monveo-mcp-row-top">
                    <div>
                      <strong>{row.area}</strong> <span>({row.scope})</span>
                    </div>
                    <strong>{row.track}</strong>
                  </div>
                  <div className="monveo-mcp-bar-track">
                    <div className="monveo-mcp-bar-fill" style={{ width: row.width }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="monveo-mcp-steps">
          {DELIVERY_STEPS.map((step) => (
            <div className="monveo-mcp-step" key={step.num}>
              <span className="monveo-step-num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AnimatedMetric({ metric }) {
  const parsed = Number.parseInt(String(metric.value ?? "0"), 10);
  const target = Number.isFinite(parsed) ? parsed : 0;
  const startFrom = target === 0 ? 9 : 0;

  const [displayValue, setDisplayValue] = useState(target);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elRef = useRef(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDisplayValue(target);
      return;
    }

    setDisplayValue(startFrom);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimated) return;
        setHasAnimated(true);
        const start = performance.now();
        const duration = 750;
        const step = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          const current = Math.round(startFrom + (target - startFrom) * eased);
          setDisplayValue(current);
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        observer.disconnect();
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated, startFrom, target]);

  return (
    <div className="monveo-metric-item" ref={elRef}>
      <p>{metric.title}</p>
      <div className="monveo-metric-value">
        {metric.prefix || ""}
        {displayValue}
        {metric.suffix ? ` ${metric.suffix.trim()}` : ""}
      </div>
    </div>
  );
}

export function MetricsSection({ metrics }) {
  const items = metrics?.length ? metrics : DEFAULT_METRICS;

  return (
    <section className="monveo-metrics-section" id="metrics" aria-labelledby="metrics-heading">
      <div className="monveo-shell">
        <div className="monveo-metrics-header">
          <h2 id="metrics-heading" className="monveo-h2">
            Less friction.
            <span className="monveo-h2-muted">More clarity in how you work.</span>
          </h2>
        </div>

        <div className="monveo-metrics-grid">
          {items.map((metric, idx) => (
            <AnimatedMetric key={`${metric.title}-${idx}`} metric={metric} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function FocusCtaSection() {
  return (
    <section className="monveo-focus-outer" aria-labelledby="focus-heading">
      <div className="monveo-focus-banner">
        <img
          src="/assets/exploration/focus-cta/background.webp"
          alt="Baseec Tech products and systems in focus"
          loading="lazy"
          decoding="async"
        />
        <div className="monveo-focus-scrim" />

        <h2 id="focus-heading">
          Your product,
          <br />
          finally in focus.
        </h2>

        <div className="monveo-focus-bottom">
          <p>
            From district-level commodity maps to internal operations dashboards, Baseec Tech
            turns complex workflows into clear software.
          </p>
          <PrimaryCtaPills />
          <div>
            <Link className="monveo-cta-secondary" href={BASEEC_LINKS.kitchen}>
              <SlidersHorizontal size={15} aria-hidden="true" />
              <span>Open Kitchen CMS</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
