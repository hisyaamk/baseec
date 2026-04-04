import ScrollReveal from "../components/ScrollReveal";
import ParallaxImage from "../components/ParallaxImage";
import { getContent } from "../../lib/content";

export default async function ShowcaseSection() {
  const content = await getContent();
  const projects = content?.projects || [];

  return (
    <section id="showcase" className="mx-auto w-full max-w-6xl px-6 pb-20 lg:px-10">
      <ScrollReveal>
        <h2 className="font-[var(--font-display)] text-4xl font-bold text-slate-800 sm:text-5xl">
          Selected Cases
        </h2>
        <p className="mt-3 text-slate-500">Solutions shipped with measurable outcomes.</p>
      </ScrollReveal>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {projects.map((project, index) => (
          <ScrollReveal key={project.title} delay={index + 1} interactive>
            <article className="card-hover glass-card group overflow-hidden rounded-3xl shadow-sm">
              <ParallaxImage
                src={project.image}
                alt={project.title}
                className="h-48 w-full object-cover transition duration-700 group-hover:scale-105"
                strength={20}
              />
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-900">
                  {project.type}
                </p>
                <h3 className="mt-2 font-[var(--font-display)] text-xl font-semibold text-slate-800 transition-colors duration-300 group-hover:text-blue-900">
                  {project.title}
                </h3>
                <p className="mt-2 text-slate-500">{project.detail}</p>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

