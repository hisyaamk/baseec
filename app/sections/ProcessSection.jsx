import ScrollReveal from "../components/ScrollReveal";

const steps = [
  {
    number: "01",
    name: "Kick-off Briefing",
    detail: "We align objective, scope, and success metrics with your core stakeholders.",
    time: "1-3 Day",
  },
  {
    number: "02",
    name: "Product Blueprint",
    detail: "We define UX, technical approach, and rollout plan with clear priorities.",
    time: "Week 1",
  },
  {
    number: "03",
    name: "Build in Sprints",
    detail: "We execute fast with weekly updates so decisions stay sharp and accountable.",
    time: "Week 2-5",
  },
  {
    number: "04",
    name: "Launch and Handover",
    detail: "You receive production-ready assets, docs, and support for post-launch confidence.",
    time: "Final Week",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="mx-auto w-full max-w-6xl px-6 pb-20 lg:px-10">
      <ScrollReveal>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-900">
          4 Simple Steps
        </p>
        <h2 className="mt-3 font-[var(--font-display)] text-4xl font-bold text-slate-800 sm:text-5xl">
          Your Roadmap
          <br />
          to Building the Future.
        </h2>
        <p className="mt-3 max-w-2xl text-slate-500">
          Simple, fast, and clear from first call to final delivery.
        </p>
      </ScrollReveal>

      <div className="relative mt-10 space-y-4">
        <div
          aria-hidden="true"
          className="absolute bottom-4 left-[2.6rem] top-4 hidden w-px bg-gradient-to-b from-blue-200 via-slate-200 to-transparent md:block"
        />
        {steps.map((step, index) => (
          <ScrollReveal key={step.name} delay={Math.min(index + 1, 4)} interactive y={18}>
            <article className="card-hover relative grid gap-4 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100 md:grid-cols-[88px_1fr_auto] md:items-center">
              <div>
                {/* <span
                  aria-hidden="true"
                  className="absolute left-[2.15rem] top-1/2 hidden h-3.5 w-3.5 -translate-y-1/2 rounded-full border-4 border-white shadow-[0_0_0_6px_rgba(191,219,254,0.85)] md:block"
                style={{ backgroundColor: "#3b82f6" }}
                /> */}
                <p
                  className="font-[var(--font-display)] text-blue-900 text-4xl font-bold"
                >
                  {step.number}
                </p>
              </div>
              <div>
                <h3 className="font-[var(--font-display)] text-xl font-semibold text-slate-800">
                  {step.name}
                </h3>
                <p className="mt-1.5 text-slate-500">{step.detail}</p>
              </div>
              <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-blue-500">
                {step.time}
              </span>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

