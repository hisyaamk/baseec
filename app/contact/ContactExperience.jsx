"use client";

import { useRef, useState } from "react";
import { ArrowRight, Check, Copy, Mail } from "lucide-react";
import { BASEEC_LINKS } from "../components/monveo/MonveoData";
import { HeroInlineNav, MonveoNavigationHost, PromoBar } from "../components/monveo/MonveoNavbar";
import { FinalCtaAndFooter } from "../components/monveo/MonveoFaqAndFooter";

const FALLBACK_WHATSAPP = [
  { name: "Ahmad Rifa’i", role: "Mobile Developer and Animator", image: "/img/1.png", whatsapp: "6287777555336" },
  { name: "Khusnul Hisyam", role: "Web Developer and Designer", image: "/img/2.png", whatsapp: "628558711886" },
  { name: "Sultan Atha Naufal", role: "Web Developer and Data Engineer", image: "/img/3.png", whatsapp: "6283815743382" },
];

export default function ContactExperience({ team = [], projectCount = 3 }) {
  const heroRef = useRef(null);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const [values, setValues] = useState({ name: "", email: "", message: "", company: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const contacts = team?.length
    ? team.map((member, idx) => ({
        name: member.name,
        role: member.role,
        image: member.image || FALLBACK_WHATSAPP[idx % FALLBACK_WHATSAPP.length].image,
        whatsapp: member.whatsapp || FALLBACK_WHATSAPP[idx % FALLBACK_WHATSAPP.length].whatsapp,
      }))
    : FALLBACK_WHATSAPP;

  const validateField = (field, raw) => {
    const val = (raw ?? "").trim();
    if (field === "name" && !val) return "Error: Enter your name.";
    if (field === "email") {
      if (!val) return "Error: Enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        return "Error: Enter an email address in the format you@example.com.";
      }
    }
    if (field === "message" && !val) return "Error: Share a few details about your project.";
    return "";
  };

  const handleChange = (field, nextValue) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    setSubmitStatus(null);
    if (errors[field]) {
      const nextErr = validateField(field, nextValue);
      if (!nextErr) {
        setErrors((prev) => ({ ...prev, [field]: "" }));
      }
    }
  };

  const handleBlur = (field) => {
    if (!values[field] && !touched[field]) return;
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, values[field]) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const nextErrors = {
      name: validateField("name", values.name),
      email: validateField("email", values.email),
      message: validateField("message", values.message),
    };
    setTouched({ name: true, email: true, message: true });
    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.message) {
      messageRef.current?.focus();
      return;
    }

    setSubmitting(true);
    setSubmitStatus(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(data?.error || "Could not send message. Please try again or email us directly.");
      }
      setValues({ name: "", email: "", message: "", company: "" });
      setTouched({});
      setErrors({});
      setSubmitStatus({
        type: "success",
        text: "Message sent. We’ll reply to your email shortly.",
      });
    } catch (error) {
      setSubmitStatus({ type: "error", text: error.message });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BASEEC_LINKS.emailDisplay);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="monveo-page">
      <a className="monveo-skip" href="#main-content">
        Skip to content
      </a>

      <MonveoNavigationHost
        heroRef={heroRef}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        baseHref="/"
      />

      <PromoBar />

      <main id="main-content" tabIndex={-1}>
        <div className="monveo-hero-outer">
          <section className="baseec-contact-hero" ref={heroRef} aria-labelledby="contact-title">
            <div className="monveo-hero-media">
              <img
                src="/assets/exploration/figma-hero/background.webp"
                alt=""
                className="monveo-hero-poster"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <div className="monveo-hero-scrim-top" />
            <div className="monveo-hero-scrim-left" />
            <div className="monveo-hero-scrim-bottom" />

            <div className="monveo-hero-inner">
              <HeroInlineNav
                mobileOpen={mobileOpen}
                onToggleMobile={() => setMobileOpen((prev) => !prev)}
                baseHref="/"
              />

              <div className="monveo-hero-content">
                <h1 id="contact-title" className="monveo-hero-title">
                  Tell Us What You’re Building.
                </h1>
                <p className="monveo-hero-copy">
                  Share the idea, the problem, or what you’ve built so far.
                </p>
                <div className="monveo-cta-row monveo-hero-actions">
                  <a className="monveo-cta-primary" href={BASEEC_LINKS.email}>
                    <Mail size={15} aria-hidden="true" />
                    <span>Email Baseec</span>
                  </a>
                  <a className="monveo-cta-secondary" href="#whatsapp">
                    <span>Message on WhatsApp</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>

        <section className="baseec-contact-section" aria-labelledby="contact-form-title">
          <div className="monveo-shell">
            <div className="baseec-contact-grid">
              <div className="baseec-contact-panel">
                <h2 id="contact-form-title">Start a project brief</h2>
                <p>Send a note directly to the studio inbox and we will follow up with next steps.</p>

                <form
                  className="baseec-form"
                  action="/api/contact"
                  method="POST"
                  noValidate
                  onSubmit={handleSubmit}
                >
                  <input
                    type="text"
                    name="company"
                    value={values.company}
                    onChange={(e) => handleChange("company", e.target.value)}
                    className="baseec-honeypot"
                    tabIndex={-1}
                    aria-hidden="true"
                    autoComplete="off"
                  />

                  <div className="baseec-field">
                    <label htmlFor="contact-name">
                      Full name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={nameRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      className="baseec-input"
                      autoComplete="name"
                      required
                      enterKeyHint="next"
                      value={values.name}
                      aria-invalid={errors.name ? "true" : "false"}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      onChange={(e) => handleChange("name", e.target.value)}
                      onBlur={() => handleBlur("name")}
                    />
                    {errors.name && (
                      <span id="contact-name-error" className="baseec-field-error">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="baseec-field">
                    <label htmlFor="contact-email">
                      Email address <span aria-hidden="true">*</span>
                    </label>
                    <span id="contact-email-hint" className="baseec-field-hint">
                      Format: you@example.com
                    </span>
                    <input
                      ref={emailRef}
                      id="contact-email"
                      name="email"
                      type="email"
                      className="baseec-input"
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      required
                      enterKeyHint="next"
                      value={values.email}
                      aria-invalid={errors.email ? "true" : "false"}
                      aria-describedby={
                        errors.email ? "contact-email-hint contact-email-error" : "contact-email-hint"
                      }
                      onChange={(e) => handleChange("email", e.target.value)}
                      onBlur={() => handleBlur("email")}
                    />
                    {errors.email && (
                      <span id="contact-email-error" className="baseec-field-error">
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="baseec-field">
                    <label htmlFor="contact-message">
                      Project details <span aria-hidden="true">*</span>
                    </label>
                    <span id="contact-message-hint" className="baseec-field-hint">
                      Scope, timeline, or links to existing work.
                    </span>
                    <textarea
                      ref={messageRef}
                      id="contact-message"
                      name="message"
                      className="baseec-textarea"
                      required
                      value={values.message}
                      aria-invalid={errors.message ? "true" : "false"}
                      aria-describedby={
                        errors.message
                          ? "contact-message-hint contact-message-error"
                          : "contact-message-hint"
                      }
                      onChange={(e) => handleChange("message", e.target.value)}
                      onBlur={() => handleBlur("message")}
                    />
                    {errors.message && (
                      <span id="contact-message-error" className="baseec-field-error">
                        {errors.message}
                      </span>
                    )}
                  </div>

                  {submitStatus && (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`baseec-form-status ${submitStatus.type === "success" ? "is-success" : "is-error"}`}
                    >
                      {submitStatus.text}
                    </div>
                  )}

                  <div>
                    <button type="submit" className="monveo-cta-dark" disabled={submitting}>
                      <span>{submitting ? "Sending…" : "Send Message"}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </form>
              </div>

              <div className="baseec-direct-stack" id="whatsapp">
                <div className="baseec-email-card">
                  <h3>Direct studio email</h3>
                  <p>Prefer your own mail client? Copy our studio address or open a new draft.</p>
                  <div className="monveo-mcp-server-pill" style={{ width: "fit-content" }}>
                    <span className="monveo-mcp-server-url">{BASEEC_LINKS.emailDisplay}</span>
                    <button
                      type="button"
                      className="monveo-mcp-copy-btn"
                      onClick={handleCopyEmail}
                      aria-label="Copy studio email address"
                    >
                      {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                      <span>{copied ? "Copied" : "Copy"}</span>
                    </button>
                    <span className="sr-only" aria-live="polite">
                      {copied ? `Copied ${BASEEC_LINKS.emailDisplay} to clipboard` : ""}
                    </span>
                  </div>
                </div>

                <div className="baseec-contact-panel" style={{ padding: "28px 24px" }}>
                  <h2 id="whatsapp-title" translate="no" style={{ fontSize: "24px" }}>
                    WhatsApp
                  </h2>
                  <p style={{ marginBottom: "18px" }}>
                    Message someone from the studio directly.
                  </p>
                  <div className="baseec-wa-list">
                    {contacts.map((person) => (
                      <a
                        key={person.whatsapp}
                        href={`https://wa.me/${person.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="baseec-wa-card"
                      >
                        <div className="baseec-wa-left">
                          <img src={person.image} alt="" loading="lazy" decoding="async" />
                          <div>
                            <strong translate="no">{person.name}</strong>
                            <span>{person.role}</span>
                          </div>
                        </div>
                        <span className="baseec-wa-cta">Message →</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FinalCtaAndFooter
          projectCount={projectCount}
          teamCount={contacts.length}
          anchorPrefix="/"
        />
      </main>
    </div>
  );
}
