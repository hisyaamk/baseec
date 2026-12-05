import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronRight,
  Code2,
  Database,
  Layers,
  MessageCircle,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import {
  BASEEC_LINKS,
  DEFAULT_PLANS,
  DEFAULT_TEAM,
  PLAN_COMPARISON_SPECS,
  PRINCIPLES_CARDS,
} from "./MonveoData";

function PlanCellValue({ rawValue, fallback, darkCol = false }) {
  const value = (rawValue ?? "").trim() || fallback;
  const normalized = value.toLowerCase();

  if (value === "✓" || normalized === "yes" || normalized === "true") {
    return (
      <span
        className="monveo-badge-check"
        style={!darkCol ? { background: "#18181b", color: "#fff" } : undefined}
        aria-label="Included"
      >
        <Check size={14} strokeWidth={2.5} aria-hidden="true" />
      </span>
    );
  }
  if (value === "✕" || normalized === "no" || normalized === "false") {
    return (
      <span
        className="monveo-badge-cross"
        style={
          darkCol
            ? { background: "rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.6)" }
            : undefined
        }
        aria-label="Not included"
      >
        <X size={14} strokeWidth={2.2} aria-hidden="true" />
      </span>
    );
  }
  return <span>{value}</span>;
}

export function ComparisonSection({ plans }) {
  const planItems = plans?.length ? plans : DEFAULT_PLANS;
  const colTemplate =
    planItems.length === 1
      ? "minmax(220px, 1fr) minmax(280px, 1.2fr)"
      : planItems.length === 2
        ? "minmax(200px, 1fr) repeat(2, minmax(240px, 1.15fr))"
        : `minmax(200px, 1.05fr) repeat(${planItems.length}, minmax(220px, 1fr))`;

  return (
    <section className="monveo-comparison-section" id="pricing" aria-labelledby="pricing-heading">
      <div className="monveo-shell">
        <div className="monveo-centered-head">
          <span className="monveo-mono-pill">PRICING PLANS</span>
          <h2 id="pricing-heading" className="monveo-h2">
            How Baseec Tech compares
          </h2>
          <p>
            Compare our pricing plans side by side—clear scope, predictable IDR ranges, and live
            management through Baseec Kitchen.
          </p>
        </div>

        <div className="monveo-compare-scroll">
          <div
            className={`monveo-compare-grid ${planItems.length <= 2 ? "baseec-compare-compact" : ""}`}
            style={{
              gridTemplateColumns: colTemplate,
              minWidth: planItems.length <= 2 ? "560px" : `${220 + planItems.length * 220}px`,
            }}
          >
            <div className="baseec-compare-labels-col">
              <div className="monveo-compare-col-head baseec-compare-head-tall">
                <h3>What’s included</h3>
                <p>Compare timeline, deliverables, and support across Baseec plans.</p>
              </div>
              {PLAN_COMPARISON_SPECS.map((spec, idx) => (
                <div
                  key={spec.key}
                  className={`monveo-compare-cell ${idx % 2 === 1 ? "is-zebra" : ""}`}
                >
                  {spec.label}
                </div>
              ))}
            </div>

            {planItems.map((plan, pIdx) => {
              const isDark = Boolean(plan.highlight);
              const preset =
                DEFAULT_PLANS.find(
                  (d) => d.title.toLowerCase() === (plan.title || "").trim().toLowerCase(),
                ) || {};

              return (
                <div
                  key={`${plan.title}-${pIdx}`}
                  className={isDark ? "monveo-compare-monveo" : "baseec-compare-light-col"}
                >
                  <div className="monveo-compare-col-head baseec-compare-head-tall">
                    <div className="baseec-plan-title-row">
                      <h3>{plan.title}</h3>
                      {isDark && <span className="baseec-plan-badge">Highlighted</span>}
                    </div>
                    {plan.range && <strong className="baseec-compare-price">{plan.range}</strong>}
                    {plan.description && <p>{plan.description}</p>}
                  </div>

                  {PLAN_COMPARISON_SPECS.map((spec, rIdx) => (
                    <div
                      key={spec.key}
                      className={`monveo-compare-cell ${isDark ? "" : "monveo-compare-center"} ${rIdx % 2 === 1 ? "is-zebra" : ""}`}
                    >
                      <PlanCellValue
                        rawValue={plan[spec.key] || preset[spec.key]}
                        fallback={spec.fallback}
                        darkCol={isDark}
                      />
                    </div>
                  ))}

                  <div className="monveo-compare-ctas">
                    <Link
                      className={isDark ? "monveo-cta-primary" : "monveo-cta-dark"}
                      href={BASEEC_LINKS.contact}
                    >
                      <span>Discuss Your Scope</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    {isDark && (
                      <a className="monveo-cta-primary" href={BASEEC_LINKS.email}>
                        <span>Email Baseec</span>
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ConsultationSection({ team }) {
  const members = team?.length ? team : DEFAULT_TEAM;

  return (
    <section className="monveo-consult-section" id="studio" aria-labelledby="studio-heading">
      <div className="monveo-shell">
        <div className="monveo-centered-head">
          <span className="monveo-mono-pill">THE STUDIO</span>
          <h2 id="studio-heading" className="monveo-h2">
            Meet the builders behind Baseec Tech
          </h2>
          <p>
            A small team working directly across mobile development, web engineering, interface
            design, motion, and data systems.
          </p>
        </div>

        <div className="monveo-consult-grid">
          {members.map((person, idx) => {
            const href = person.whatsapp
              ? `https://wa.me/${person.whatsapp}`
              : BASEEC_LINKS.contact;
            const external = Boolean(person.whatsapp);
            return (
              <a
                key={`${person.name}-${idx}`}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="monveo-consult-card"
              >
                <div className="monveo-consult-head">
                  {person.image && (
                    <img
                      src={person.image}
                      alt={person.name}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  <div>
                    <h3 translate="no">{person.name}</h3>
                    {person.role && <span>{person.role}</span>}
                  </div>
                </div>
                <p>
                  {person.bio ||
                    "Collaborates directly with partners on scoping, interface craft, and shipping reliable systems."}
                </p>
                <div className="monveo-consult-foot">
                  <span>{person.whatsapp ? "Direct WhatsApp" : "Studio contact"}</span>
                  <span>{person.whatsapp ? "Message now →" : "Contact →"}</span>
                </div>
              </a>
            );
          })}
        </div>

        <div className="monveo-consult-trust">
          <div className="monveo-trust-items">
            <span className="monveo-trust-item">
              <Users size={16} aria-hidden="true" />
              Direct access to every builder
            </span>
            <span className="monveo-trust-item">
              <MessageCircle size={16} aria-hidden="true" />
              WhatsApp &amp; email communication
            </span>
            <span className="monveo-trust-item">
              <Database size={16} aria-hidden="true" />
              Engineering, design &amp; data together
            </span>
          </div>

          <Link className="monveo-cta-dark" href={BASEEC_LINKS.contact}>
            <Calendar size={16} aria-hidden="true" />
            <span>Talk to Baseec</span>
          </Link>

          <p className="monveo-consult-note">
            Message any teammate directly or start a project brief on our Contact page.
          </p>
        </div>
      </div>
    </section>
  );
}

const PRINCIPLE_ICONS = {
  scope: Layers,
  craft: Sparkles,
  data: Database,
  performance: Code2,
  cms: SlidersHorizontal,
  ownership: ShieldCheck,
};

export function PrivacySection() {
  return (
    <section className="monveo-privacy-section" id="principles" aria-labelledby="principles-heading">
      <div className="monveo-shell">
        <div className="monveo-centered-head">
          <h2 id="principles-heading" className="monveo-h2">
            Built for clarity and ownership.
          </h2>
          <p>
            Thoughtful engineering, deliberate UI motion, and live content management designed to
            keep your product dependable long after launch.
          </p>
        </div>

        <div className="monveo-privacy-grid">
          {PRINCIPLES_CARDS.map((card) => {
            const Icon = PRINCIPLE_ICONS[card.id] || ShieldCheck;
            return (
              <article className="monveo-privacy-card" key={card.id} tabIndex={0}>
                <div className="monveo-privacy-icon">
                  <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            );
          })}
        </div>

        <div className="monveo-privacy-more">
          <Link href={BASEEC_LINKS.kitchen}>
            <span>Manage landing content in Baseec Kitchen</span>
            <ChevronRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
