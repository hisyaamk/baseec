import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { BASEEC_LINKS } from "./MonveoData";

export function LaurelWreath({ mirrored = false }) {
  return (
    <svg
      width="32"
      height="56"
      viewBox="0 0 32 56"
      fill="none"
      aria-hidden="true"
      style={mirrored ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M20 50C12 45 7 36 7 25C7 16 11 9 17 4"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path d="M13 44C9 43 7 40 8 37C11 38 14 40 13 44Z" fill="currentColor" opacity="0.88" />
      <path d="M9 36C5 34 4 30 6 28C9 29 11 32 9 36Z" fill="currentColor" opacity="0.88" />
      <path d="M8 27C4 24 4 20 7 18C9 20 10 23 8 27Z" fill="currentColor" opacity="0.88" />
      <path d="M10 18C7 15 8 11 11 10C13 12 13 15 10 18Z" fill="currentColor" opacity="0.88" />
      <path d="M15 11C13 8 15 4 18 4C19 7 18 10 15 11Z" fill="currentColor" opacity="0.88" />
    </svg>
  );
}

export function BaseecBrandMark({ size = 26 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 67 67"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M0 0H33.5C52.0015 0 67 14.9985 67 33.5C67 52.0015 52.0015 67 33.5 67C14.9985 67 0 52.0015 0 33.5V0Z"
        fill="currentColor"
      />
      <circle cx="22.3332" cy="22.3333" r="11.1666" fill="#DFFF5F" />
    </svg>
  );
}

export function BaseecWordmark({ compact = false }) {
  return (
    <span className="baseec-brand-lockup">
      <BaseecBrandMark size={compact ? 22 : 26} />
      <span>Baseec Tech</span>
    </span>
  );
}

export function PrimaryCtaPills({ className = "" }) {
  return (
    <div className={`monveo-cta-row ${className}`.trim()}>
      <Link className="monveo-cta-primary" href={BASEEC_LINKS.contact}>
        <span>Plan a Project</span>
        <ArrowRight size={15} aria-hidden="true" />
      </Link>
      <a className="monveo-cta-secondary" href={BASEEC_LINKS.work}>
        <Layers size={15} aria-hidden="true" />
        <span>See Selected Work</span>
      </a>
    </div>
  );
}
