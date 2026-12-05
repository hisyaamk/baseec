"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, SlidersHorizontal, X } from "lucide-react";
import { BASEEC_LINKS, NAV_ITEMS } from "./MonveoData";
import { BaseecWordmark } from "./MonveoIcons";

function NavLinkItem({ item, baseHref = "", className, onClick, tabIndex }) {
  const href = item.href.startsWith("#") ? `${baseHref}${item.href}` : item.href;
  return (
    <a href={href} className={className} onClick={onClick} tabIndex={tabIndex}>
      {item.label}
    </a>
  );
}

export function PromoBar() {
  return (
    <div className="monveo-promo-wrap">
      <div className="monveo-promo-bar">
        <span className="monveo-promo-tag">Baseec Tech · Software, Design &amp; Data</span>
        <Link className="monveo-promo-link" href={BASEEC_LINKS.contact}>
          <span>Start a Project</span>
          <img
            src="/assets/exploration/figma-hero/arrow.svg"
            width={24}
            height={24}
            alt=""
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  );
}

export function HeroInlineNav({ mobileOpen, onToggleMobile, baseHref = "" }) {
  return (
    <header className="monveo-hero-nav" aria-label="Primary header">
      <nav className="monveo-hero-links" aria-label="Primary">
        {NAV_ITEMS.map((item) => (
          <NavLinkItem key={item.label} item={item} baseHref={baseHref} />
        ))}
      </nav>

      <Link className="monveo-nav-logo monveo-hero-brand" href="/" aria-label="Baseec Tech home">
        <BaseecWordmark />
      </Link>

      <div className="monveo-hero-nav-right">
        <Link className="monveo-start-free" href={BASEEC_LINKS.contact}>
          Plan a Project
        </Link>
        <button
          type="button"
          className="monveo-nav-burger"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="monveo-mobile-drawer"
          onClick={onToggleMobile}
        >
          {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}

export function StickyFloatingNav({ visible, mobileOpen, onToggleMobile, baseHref = "" }) {
  const linkTabIndex = visible ? 0 : -1;

  return (
    <div
      className={`monveo-sticky-nav-wrap ${visible ? "is-visible" : ""}`}
      aria-hidden={!visible}
    >
      <nav className="monveo-sticky-nav" aria-label="Sticky navigation">
        <div className="monveo-sticky-links">
          {NAV_ITEMS.map((item) => (
            <NavLinkItem key={item.label} item={item} baseHref={baseHref} tabIndex={linkTabIndex} />
          ))}
        </div>

        <Link
          className="monveo-nav-logo"
          href="/"
          aria-label="Baseec Tech home"
          tabIndex={linkTabIndex}
        >
          <BaseecWordmark compact />
        </Link>

        <div className="monveo-sticky-right">
          <a
            className="monveo-sticky-pill"
            href={`${baseHref}${BASEEC_LINKS.work}`}
            tabIndex={linkTabIndex}
          >
            <span>Selected Work</span>
          </a>
          <Link
            className="monveo-sticky-pill"
            href={BASEEC_LINKS.contact}
            tabIndex={linkTabIndex}
          >
            <span>Plan a Project</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="monveo-nav-burger"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="monveo-mobile-drawer"
            tabIndex={linkTabIndex}
            onClick={onToggleMobile}
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>
    </div>
  );
}

export function MobileNavDrawer({ open, stickyOffset = false, onClose, baseHref = "" }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <div
      id="monveo-mobile-drawer"
      className={`monveo-mobile-drawer ${stickyOffset ? "is-sticky-offset" : ""}`}
      hidden={!open}
      role="dialog"
      aria-label="Navigation menu"
    >
      {NAV_ITEMS.map((item) => (
        <NavLinkItem
          key={item.label}
          item={item}
          baseHref={baseHref}
          className="monveo-mobile-drawer-link"
          onClick={onClose}
        />
      ))}
      <div className="monveo-mobile-drawer-divider" />
      <div className="monveo-mobile-drawer-stores">
        <Link href={BASEEC_LINKS.contact} onClick={onClose}>
          <span>Plan a Project</span>
        </Link>
        <a href={BASEEC_LINKS.email} onClick={onClose}>
          <span>Email Studio</span>
        </a>
      </div>
    </div>
  );
}

export function MonveoNavigationHost({ heroRef, mobileOpen, setMobileOpen, baseHref = "" }) {
  const [stickyVisible, setStickyVisible] = useState(false);

  useEffect(() => {
    const heroEl = heroRef?.current;
    if (!heroEl) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setStickyVisible(!entry.isIntersecting);
      },
      { threshold: 0.08 }
    );
    observer.observe(heroEl);
    return () => observer.disconnect();
  }, [heroRef]);

  return (
    <>
      <StickyFloatingNav
        visible={stickyVisible}
        mobileOpen={mobileOpen}
        baseHref={baseHref}
        onToggleMobile={() => setMobileOpen((prev) => !prev)}
      />
      <MobileNavDrawer
        open={mobileOpen}
        stickyOffset={stickyVisible}
        baseHref={baseHref}
        onClose={() => setMobileOpen(false)}
      />
    </>
  );
}
