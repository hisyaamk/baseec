"use client";

import { useEffect, useRef, useState } from "react";
import { Moon, Pause, Play, Sun } from "lucide-react";
import { LaurelWreath, PrimaryCtaPills } from "./MonveoIcons";
import { HeroInlineNav } from "./MonveoNavbar";

export default function MonveoHero({
  heroRef,
  mobileOpen,
  onToggleMobile,
  projectCount = 3,
  teamCount = 3,
}) {
  const [mode, setMode] = useState("light");
  const [videoPaused, setVideoPaused] = useState(false);
  const lightVideoRef = useRef(null);
  const darkVideoRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVideoPaused(true);
    }
  }, []);

  useEffect(() => {
    for (const vid of [lightVideoRef.current, darkVideoRef.current]) {
      if (!vid) continue;
      if (videoPaused) {
        vid.pause();
      } else {
        vid.play().catch(() => {});
      }
    }
  }, [videoPaused]);

  return (
    <div className="monveo-hero-outer" id="top">
      <section className="monveo-hero" ref={heroRef} aria-labelledby="hero-heading">
        <div className="monveo-hero-media">
          <img
            src="/assets/exploration/figma-hero/background.webp"
            alt=""
            className="monveo-hero-poster"
            fetchPriority="high"
            decoding="async"
          />
          <video
            ref={lightVideoRef}
            className={`monveo-hero-video ${mode === "light" ? "is-active" : ""}`}
            src="/assets/exploration/hero-freedom.webm"
            poster="/assets/exploration/figma-hero/background.webp"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
          <video
            ref={darkVideoRef}
            className={`monveo-hero-video ${mode === "dark" ? "is-active" : ""}`}
            src="/assets/exploration/hero-freedom-dark.webm"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
        </div>

        <div className="monveo-hero-scrim-top" />
        <div className="monveo-hero-scrim-left" />
        <div className="monveo-hero-scrim-bottom" />

        <div className="monveo-hero-controls">
          <div className="monveo-mode-toggle" role="group" aria-label="Hero atmosphere">
            <button
              type="button"
              className={`monveo-mode-btn ${mode === "light" ? "is-active" : ""}`}
              aria-label="Daylight scene"
              aria-pressed={mode === "light"}
              onClick={() => setMode("light")}
            >
              <Sun size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`monveo-mode-btn ${mode === "dark" ? "is-active" : ""}`}
              aria-label="Night sky scene"
              aria-pressed={mode === "dark"}
              onClick={() => setMode("dark")}
            >
              <Moon size={18} aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            className="monveo-mode-single"
            aria-label={mode === "light" ? "Switch to night sky scene" : "Switch to daylight scene"}
            onClick={() => setMode((prev) => (prev === "light" ? "dark" : "light"))}
          >
            {mode === "light" ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
          </button>

          <button
            type="button"
            className="monveo-video-pause"
            aria-label={videoPaused ? "Play background video" : "Pause background video"}
            onClick={() => setVideoPaused((prev) => !prev)}
          >
            {videoPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          </button>
        </div>

        <div className="monveo-hero-inner">
          <HeroInlineNav
            mobileOpen={mobileOpen}
            onToggleMobile={onToggleMobile}
          />

          <div className="monveo-hero-content">
            <h1 id="hero-heading" className="monveo-hero-title">
              Software for how you work.
            </h1>
            <p className="monveo-hero-copy">
              Baseec Tech designs interfaces, builds software,
              <br className="monveo-mobile-break" /> and makes data easier to use.
            </p>
            <PrimaryCtaPills className="monveo-hero-actions" />
          </div>

          <div className="monveo-hero-bottom">
            <div className="monveo-hero-proof">
              <div className="monveo-award">
                <LaurelWreath />
                <div className="monveo-award-text">
                  <span className="monveo-award-rank">Baseec</span>
                  <span className="monveo-award-label">Software &amp; Data</span>
                  <span className="monveo-award-sub">Technology Studio</span>
                </div>
                <LaurelWreath mirrored />
              </div>

              <div className="monveo-award">
                <LaurelWreath />
                <div className="monveo-award-text">
                  <span className="monveo-award-rank">UI &amp; Motion</span>
                  <span className="monveo-award-label">Design Systems</span>
                  <span className="monveo-award-sub">Built to Ship</span>
                </div>
                <LaurelWreath mirrored />
              </div>

              <div className="monveo-proof-stat">
                <strong>{projectCount}+</strong>
                <span>Featured Products</span>
              </div>

              <div className="monveo-proof-stat">
                <strong>{teamCount} Specialists</strong>
                <span>Engineering, Design &amp; Data</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
