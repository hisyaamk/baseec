import ScrollReveal from "../components/ScrollReveal";
import { getContent } from "../../lib/content";

export default async function PricingSection() {
  const content = await getContent();
  const plans = content?.plans || [];

  return (
    <section id="pricing" className="mx-auto w-full max-w-6xl px-6 pb-20 lg:px-10">
      <ScrollReveal>
        <h2 className="font-[var(--font-display)] text-4xl font-bold text-slate-800 sm:text-5xl">
          Engagement Models
        </h2>
        <p className="mt-3 max-w-2xl text-slate-500">
          Flexible range based on scope, complexity, and delivery timeline.
        </p>
      </ScrollReveal>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {plans.map((plan, index) => (
          <ScrollReveal key={plan.title} delay={index + 1}>
            <article
              className={`card-hover h-full rounded-3xl p-7 shadow-sm ${
                plan.highlight
                  ? "bg-blue-500 text-white"
                  : "glass-card"
              }`}
            >
              <h3
                className={`font-[var(--font-display)] text-xl font-semibold ${
                  plan.highlight ? "text-white" : "text-slate-800"
                }`}
              >
                {plan.title}
              </h3>
              <p className={`mt-3 leading-relaxed ${plan.highlight ? "text-blue-200" : "text-slate-500"}`}>
                {plan.description}
              </p>
              <p
                className={`mt-8 text-xl font-bold font-[var(--font-display)] ${
                  plan.highlight ? "text-white" : "text-blue-500"
                }`}
              >
                {plan.range}
              </p>
              <a
                href="#contact"
                className={`btn-pill mt-5 inline-flex text-sm ${
                  plan.highlight
                    ? "bg-white text-blue-600 hover:shadow-[0_8px_24px_rgba(255,255,255,0.3)]"
                    : "border border-slate-200 bg-white text-slate-700"
                }`}
              >
                Get Started
              </a>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

