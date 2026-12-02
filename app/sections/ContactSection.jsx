"use client";

import { useState } from "react";
import ScrollReveal from "../components/ScrollReveal";

const initialForm = {
  name: "",
  email: "",
  message: "",
  company: "",
};

function validate(form) {
  const nextErrors = {};
  if (!form.name.trim()) nextErrors.name = "Name is required.";
  if (!form.email.trim()) {
    nextErrors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    nextErrors.email = "Please enter a valid email.";
  }
  if (!form.message.trim()) nextErrors.message = "Message is required.";
  return nextErrors;
}

export default function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setSubmitted(false);
    setSubmitError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result?.error || "Failed to send message.");
      }

      setSubmitted(true);
      setForm(initialForm);
    } catch (error) {
      setSubmitted(false);
      if (String(error.message || "").toLowerCase().includes("too many")) {
        setSubmitError("Too many requests. Please wait a moment and try again.");
      } else {
        setSubmitError(error.message || "Failed to send message.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="mx-auto w-full max-w-6xl px-6 pb-24 lg:px-10">
      <ScrollReveal>
        <div className="glass-card rounded-3xl p-8 shadow-sm md:p-12">
          <h2 className="font-[var(--font-display)] text-4xl font-bold text-slate-800 sm:text-5xl">
            Ready to Build with Baseec?
          </h2>
          <p className="mt-3 max-w-2xl text-slate-500">
            Share your project brief and we&apos;ll propose the fastest, clearest execution plan.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="company">Company</label>
              <input
                id="company"
                name="company"
                value={form.company}
                onChange={handleChange}
                autoComplete="off"
                tabIndex={-1}
              />
            </div>

            <div>
              <label htmlFor="name" className="text-sm font-medium text-slate-700">
                Name
              </label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-slate-800 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                placeholder="Your name"
              />
              {errors.name ? <p className="mt-1 text-sm text-red-500">{errors.name}</p> : null}
            </div>

            <div>
              <label htmlFor="email" className="text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-slate-800 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                placeholder="you@company.com"
                type="email"
              />
              {errors.email ? <p className="mt-1 text-sm text-red-500">{errors.email}</p> : null}
            </div>

            <div className="md:col-span-2">
              <label htmlFor="message" className="text-sm font-medium text-slate-700">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                className="mt-2 min-h-36 w-full rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-slate-800 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                placeholder="Tell us about your project"
              />
              {errors.message ? <p className="mt-1 text-sm text-red-500">{errors.message}</p> : null}
            </div>

            <div className="md:col-span-2 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-pill bg-blue-500 text-white shadow-[0_4px_20px_rgba(99,102,241,0.3)] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
              <a
                href="mailto:baseecbase@gmail.com"
                className="btn-pill border border-slate-200 bg-white text-slate-700"
              >
                Or Email Directly
              </a>
              <a href="/contact" className="btn-pill border border-slate-200 bg-white text-slate-700">
                Open Contact Links
              </a>
            </div>

            {submitError ? (
              <p className="md:col-span-2 text-sm font-medium text-red-500">{submitError}</p>
            ) : null}

            {submitted ? (
              <p className="md:col-span-2 text-sm font-medium text-emerald-600">
                Thanks! Your message has been sent to baseecbase@gmail.com.
              </p>
            ) : null}
          </form>
        </div>
      </ScrollReveal>
    </section>
  );
}

