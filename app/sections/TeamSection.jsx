import ScrollReveal from "../components/ScrollReveal";
import { getContent } from "../../lib/content";

export default async function TeamSection() {
  const content = await getContent();
  const team = content?.team || [];

  return (
    <section id="team" className="mx-auto w-full max-w-6xl px-6 pb-20 lg:px-10">
      <ScrollReveal>
        <h2 className="font-[var(--font-display)] text-4xl font-bold text-slate-800 sm:text-5xl">
          Team Behind the Work
        </h2>
        <p className="mt-3 text-slate-500">
          Small core team with execution-first mindset.
        </p>
      </ScrollReveal>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {team.map((member, index) => (
          <ScrollReveal key={member.name} delay={index + 1}>
            <article className="card-hover glass-card rounded-3xl p-7 shadow-sm">
              <div>
                <div className="rounded-full" aria-hidden="true" />
                <img
                  src={member.image}
                  alt={member.name}
                  className="team-avatar"
                />
              </div>
              <h3 className="mt-5 font-[var(--font-display)] text-xl font-semibold text-slate-800">
                {member.name}
              </h3>
              <p className="mt-1 text-slate-500">{member.role}</p>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

