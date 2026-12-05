"use client";

import { useEffect, useRef, useState } from "react";
import {
  DEFAULT_CHALLENGES,
  DELIVERY_FEED_STATES,
  OPERATIONS_ACCOUNTS,
  ORBIT_PILLARS,
  SPRINT_MILESTONES,
  STACK_CAPABILITIES,
} from "./MonveoData";

function CardOverlay({ index, tick }) {
  const slot = index % 6;

  if (slot === 0) {
    const state = DELIVERY_FEED_STATES[tick % DELIVERY_FEED_STATES.length];
    return (
      <div className="monveo-glass-widget" aria-hidden="true">
        <div className="monveo-widget-head">
          <span>Active studio stream</span>
          <span className="monveo-widget-badge">{state.badge}</span>
        </div>
        <div className="monveo-spend-list">
          {state.items.map((item) => (
            <div className="monveo-spend-item" key={item.project}>
              <span>{item.project}</span>
              <span style={{ color: "#dfff5f" }}>{item.status}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (slot === 1) {
    return (
      <svg className="monveo-constellation-svg" viewBox="0 0 320 320" fill="none" aria-hidden="true">
        <path
          d="M58 84L154 62L252 108L212 222L92 246L58 84Z"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.5"
          className="monveo-dash-flow"
        />
        <path
          d="M154 62L152 162L252 108M152 162L92 246M152 162L212 222M58 84L152 162"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1.25"
          className="monveo-dash-flow"
        />
        {[
          [58, 84, false],
          [154, 62, true],
          [252, 108, false],
          [152, 162, true],
          [212, 222, false],
          [92, 246, true],
        ].map(([cx, cy, delay], idx) => (
          <g key={idx} className={delay ? "monveo-node-pulse-delay" : "monveo-node-pulse"}>
            <circle cx={cx} cy={cy} r="14" fill="rgba(255,255,255,0.16)" />
            <circle cx={cx} cy={cy} r="5.5" fill="#fff" />
          </g>
        ))}
      </svg>
    );
  }

  if (slot === 2) {
    const activeIdx = tick % SPRINT_MILESTONES.length;
    return (
      <div className="monveo-glass-widget" aria-hidden="true">
        <div className="monveo-widget-head">
          <span>Sprint cadence</span>
          <span className="monveo-widget-badge">{activeIdx + 1} / 3</span>
        </div>
        <div className="monveo-goal-list">
          {SPRINT_MILESTONES.map((step, idx) => {
            const circumference = 2 * Math.PI * 14;
            const dashOffset = circumference * (1 - step.pct / 100);
            return (
              <div
                key={step.title}
                className={`monveo-goal-row ${idx === activeIdx ? "is-highlighted" : ""}`}
              >
                <div className="monveo-goal-meta">
                  <strong>{step.title}</strong>
                  <span>{step.target}</span>
                </div>
                <div className="monveo-goal-ring">
                  <svg width="36" height="36" viewBox="0 0 36 36">
                    <circle
                      cx="18"
                      cy="18"
                      r="14"
                      stroke="rgba(255,255,255,0.2)"
                      strokeWidth="3"
                      fill="none"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="14"
                      stroke="#fff"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                      fill="none"
                    />
                  </svg>
                  <span>{step.pct}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (slot === 3) {
    return (
      <div className="monveo-stress-stage" aria-hidden="true">
        <svg className="monveo-stress-loop" viewBox="0 0 280 260" fill="none">
          <circle
            cx="140"
            cy="130"
            r="84"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <circle
            cx="140"
            cy="130"
            r="84"
            stroke="rgba(255,255,255,0.8)"
            strokeWidth="2"
            strokeDasharray="64 464"
            strokeLinecap="round"
            className="monveo-loop-spin"
          />
        </svg>
        <div className="monveo-stress-pill monveo-stress-pill-top">
          Unclear
          <br />
          Workflows
        </div>
        <div className="monveo-stress-pill monveo-stress-pill-mid">
          Slow
          <br />
          Decisions
        </div>
        <div className="monveo-stress-pill monveo-stress-pill-bot">
          Fragmented
          <br />
          Tools
        </div>
      </div>
    );
  }

  if (slot === 4) {
    const posClasses = ["monveo-orbit-n", "monveo-orbit-e", "monveo-orbit-s", "monveo-orbit-w"];
    return (
      <div className="monveo-orbit-stage" aria-hidden="true">
        <div className="monveo-orbit-ring">
          {ORBIT_PILLARS.map((label, i) => (
            <div key={label} className={`monveo-orbit-node baseec-orbit-pill ${posClasses[i]}`}>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <div className="monveo-orbit-center">
          Baseec
          <br />
          Stack
        </div>
      </div>
    );
  }

  const account = OPERATIONS_ACCOUNTS[tick % OPERATIONS_ACCOUNTS.length];
  const isAlt = tick % 2 === 1;
  return (
    <div className={`monveo-balance-card ${isAlt ? "is-alt" : ""}`} aria-hidden="true">
      <div className="monveo-balance-bank">
        <strong>{account.label}</strong>
        <span>{account.sub}</span>
      </div>
      <div className="monveo-balance-amount">{account.metric}</div>
    </div>
  );
}

export function BankWalletsStrip() {
  return (
    <section className="monveo-banks-section" aria-label="Core technologies and capabilities">
      <div className="monveo-shell">
        <h2 className="monveo-banks-heading">
          Built for teams across public data, internal operations, and product design.
          <span>Practical software without agency bloat.</span>
        </h2>
        <div className="monveo-banks-row baseec-cap-row">
          {STACK_CAPABILITIES.map((item) => (
            <span className="baseec-cap-pill" key={item}>
              {item}
            </span>
          ))}
          <span className="monveo-banks-more">+ custom stacks</span>
        </div>
      </div>
    </section>
  );
}

export function ProblemCardsSection({ challenges }) {
  const items = challenges?.length ? challenges : DEFAULT_CHALLENGES;
  const wrapRef = useRef(null);
  const railRef = useRef(null);
  const [translateX, setTranslateX] = useState(0);
  const [stickyActive, setStickyActive] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const interval = setInterval(() => {
      setTick((t) => t + 1);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktopMq = window.matchMedia("(min-width: 1024px)");

    const updateLayout = () => {
      if (reduced || !desktopMq.matches) {
        setStickyActive(false);
        setTranslateX(0);
        return;
      }
      setStickyActive(true);
    };

    updateLayout();
    desktopMq.addEventListener("change", updateLayout);

    let raf = 0;
    const onScroll = () => {
      if (reduced || !desktopMq.matches || !wrapRef.current || !railRef.current) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = wrapRef.current.getBoundingClientRect();
        const scrollable = Math.max(1, wrapRef.current.offsetHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
        const maxShift = Math.max(0, railRef.current.scrollWidth - window.innerWidth);
        setTranslateX(progress * maxShift);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();

    return () => {
      cancelAnimationFrame(raf);
      desktopMq.removeEventListener("change", updateLayout);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items.length]);

  return (
    <section
      className="monveo-problems-outer"
      id="challenges"
      aria-labelledby="problems-heading"
    >
      <div
        className="monveo-problems-track-wrap"
        ref={wrapRef}
        style={stickyActive ? { minHeight: "260vh" } : undefined}
      >
        <div
          className="monveo-problems-sticky"
          style={stickyActive ? { position: "sticky", top: "36px" } : undefined}
        >
          <div className="monveo-shell">
            <div className="monveo-split-head">
              <h2 id="problems-heading" className="monveo-h2">
                Why digital products get stuck.
              </h2>
              <p className="monveo-lead-muted">
                Disconnected tools, slow reporting, and unclear interfaces turn everyday
                operations into manual work—keeping teams from moving forward.
              </p>
            </div>
          </div>

          <div className="monveo-problems-viewport">
            <div
              className="monveo-problems-rail"
              ref={railRef}
              style={
                stickyActive
                  ? { transform: `translate3d(-${translateX.toFixed(1)}px, 0, 0)` }
                  : undefined
              }
            >
              {items.map((card, index) => (
                <article className="monveo-problem-card" key={`${card.title}-${index}`}>
                  <div className="monveo-problem-media">
                    <img
                      src={
                        card.image ||
                        DEFAULT_CHALLENGES[index % DEFAULT_CHALLENGES.length].image
                      }
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="monveo-problem-overlay">
                      <CardOverlay index={index} tick={tick} />
                    </div>
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
