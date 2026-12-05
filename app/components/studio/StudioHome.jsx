import { StudioFooter, StudioHeader } from "./StudioChrome";
import ProjectPreview from "./ProjectPreview";

const services = [
  ["Software", "Web and mobile products, internal tools, and dashboards."],
  ["Design", "Interfaces and motion that help people find their way."],
  ["Data", "Maps, data pipelines, and tools that turn records into decisions."],
];

export default function StudioHome({ projects = [], team = [], plans = [] }) {
  return (
    <div className="studio-site" id="top">
      <a className="studio-skip" href="#main">Skip to content</a>
      <StudioHeader overImage />
      <main id="main" tabIndex={-1}>
      <section className="studio-hero" aria-labelledby="hero-title">
        <picture className="studio-hero-image">
          <source media="(max-width: 650px)" srcSet="/img/baseec-hero-mobile.webp" />
          <img src="/img/baseec-hero.webp" width="1920" height="1200" alt="" fetchPriority="high" />
        </picture>
        <div className="studio-hero-copy">
          <h1 id="hero-title">
            <span>Software for</span>
            <span>how you work.</span>
          </h1>
          <p>Baseec Tech designs interfaces, builds software, and makes data easier to use.</p>
          <div className="studio-actions">
            <a className="studio-button studio-button-accent" href="/contact">Plan a Project</a>
            <a className="studio-button studio-button-clear" href="#work">See Our Work</a>
          </div>
        </div>
        <a className="studio-photo-credit" href="https://unsplash.com/photos/rf5R1qXwlDU">
          Tegallalang, Bali · Photo by Silas Baisch
        </a>
      </section>
        <section className="studio-section studio-wrap" id="work" aria-labelledby="work-title">
          <div className="studio-section-heading">
            <h2 id="work-title">Selected Work</h2>
            <p>From district-level maps to the tools that keep inventory moving.</p>
          </div>
          {projects.length > 0 ? (
            <div className="studio-projects">
              {projects.map((project, index) => <ProjectPreview project={project} key={index} />)}
            </div>
          ) : (
            <p className="studio-empty">New projects will appear here when published.</p>
          )}
        </section>

        <section className="studio-section studio-services" id="services" aria-labelledby="services-title">
          <div className="studio-wrap studio-split">
            <h2 id="services-title">What We Build</h2>
            <dl className="studio-list">
              {services.map(([title, detail]) => (
                <div className="studio-row" key={title}>
                  <dt>{title}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="studio-section studio-wrap studio-split" id="studio" aria-labelledby="studio-title">
          <div>
            <h2 id="studio-title">The Studio</h2>
            <p className="studio-intro">A small team working across engineering, interface design, and data.</p>
          </div>
          {team.length > 0 && (
            <ul className="studio-list" role="list">
              {team.map(({ name, role, image }, index) => (
                <li className="studio-member" key={index}>
                  {image && <img src={image} width="56" height="56" alt="" loading="lazy" decoding="async" />}
                  <div>
                    <h3 translate="no">{name}</h3>
                    {role && <p>{role}</p>}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="studio-section studio-wrap studio-pricing" id="pricing" aria-labelledby="pricing-title">
          <div className="studio-section-heading">
            <h2 id="pricing-title">Pricing Plans</h2>
            <a className="studio-text-link" href="/contact">Discuss Your Scope</a>
          </div>
          {plans.length > 0 ? (
            <ul className="studio-list" role="list">
              {plans.map(({ title, description, range, highlight }, index) => (
                <li className={highlight ? "studio-plan studio-plan-highlight" : "studio-plan"} key={index}>
                  <div>
                    <h3>{title}</h3>
                    {description && <p>{description}</p>}
                  </div>
                  {range && <strong>{range}</strong>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="studio-empty">Contact the studio for a project estimate.</p>
          )}
        </section>

        <section className="studio-wrap studio-invite" id="say-hello" aria-labelledby="invite-title">
          <h2 id="invite-title">What Are You Building?</h2>
          <a className="studio-button studio-button-accent" href="/contact">Talk to Baseec</a>
        </section>
      </main>
      <StudioFooter />
    </div>
  );
}
