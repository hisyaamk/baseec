import ScrollReveal from "../components/ScrollReveal";

const highlights = [
  {
    title: "Affordable Prices",
    description: "The prices of some of the services we offer are really affordable.",
    icon: "/img/icon-discount.svg",
    alt: "Affordable prices icon",
  },
  {
    title: "Guaranteed Safety",
    description: "Customer safety is what we always guarantee.",
    icon: "/img/icon-shield.svg",
    alt: "Guaranteed safety icon",
  },
  {
    title: "Various Locations",
    description: "We are ready and available in various locations.",
    icon: "/img/icon-location.svg",
    alt: "Various locations icon",
  },
];

export default function ResultsSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 pb-20 lg:px-10">
      <div className="grid gap-8 md:grid-cols-3 md:gap-10">
        {highlights.map((item, index) => (
          <ScrollReveal key={item.title} delay={index + 1}>
            <article className="flex items-start gap-4">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-[#051e3d] shadow-[0_8px_24px_rgba(5,30,61,0.2)]">
                <img src={item.icon} alt={item.alt} className="h-8 w-8" />
              </div>
              <div>
                <h3 className="font-[var(--font-display)] text-xl font-semibold leading-tight text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-sm text-lg leading-relaxed text-slate-500">
                  {item.description}
                </p>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

