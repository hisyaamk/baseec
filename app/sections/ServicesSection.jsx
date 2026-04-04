import ScrollReveal from "../components/ScrollReveal";

const services = [
  {
    code: "01",
    title: "Interface and Motion Design",
    detail:
      "Premium interfaces, interaction direction, and motion systems that improve clarity and conversion.",
  },
  {
    code: "02",
    title: "Web and App Engineering",
    detail:
      "Fast product development for websites, web apps, and automation workflows with clean architecture.",
  },
  {
    code: "03",
    title: "Data and Decision Systems",
    detail:
      "Dashboarding, reporting, and practical data pipelines that support daily business decisions.",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="mx-auto w-full max-w-6xl px-6 pb-20 lg:px-10"
    >
      <ScrollReveal>
        <h2 className="font-[var(--font-display)] text-4xl font-bold text-slate-800 sm:text-5xl">
          What We Build
        </h2>
        <p className="mt-3 max-w-2xl text-slate-500">
          End-to-end product support from strategy to launch, with strong
          execution cadence.
        </p>
      </ScrollReveal>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {services.map((service, index) => (
          <ScrollReveal key={service.title} delay={index + 1} interactive>
            <article className="card-hover glass-card group h-full rounded-3xl p-7 shadow-sm transition-colors duration-300 hover:border-slate-200/80">
              <p
                className="font-[var(--font-display)] text-blue-900 text-4xl font-bold transition-transform duration-300 group-hover:translate-x-1"
              >
                {service.code}
              </p>
              <h3 className="mt-5 font-[var(--font-display)] text-xl font-semibold text-slate-800 transition-colors duration-300 group-hover:text-blue-900">
                {service.title}
              </h3>
              <p className="mt-3 leading-relaxed text-slate-500 transition-transform duration-300 group-hover:translate-y-0.5">
                {service.detail}
              </p>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

