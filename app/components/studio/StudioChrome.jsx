const navLinks = [
  { label: "Work", href: "#work", section: "work" },
  { label: "Studio", href: "#studio", section: "studio" },
  { label: "Pricing", href: "#pricing", section: "pricing" },
  { label: "Contact", href: "/contact", section: "contact" },
];

const emailHref = "mailto:baseecbase@gmail.com";

function StudioMark() {
  return (
    <>
      <img src="/img/mark-baseec.svg" width="40" height="40" alt="" />
      <img src="/img/mark-baseec-2.svg" width="40" height="40" alt="" />
    </>
  );
}

export function StudioHeader({ activeSection }) {
  const onContactPage = activeSection === "contact";

  return (
    <header className="header wrap">
      <a className="brand" href={onContactPage ? "/" : "#top"} aria-label="Baseec Tech, home">
        <span className="brand-mark" aria-hidden="true">
          <StudioMark />
        </span>
        <span className="brand-name">
          Baseec <span>Tech</span>
        </span>
      </a>

      <nav className="nav-pill" aria-label="Main navigation">
        {navLinks.map((link) => {
          const active = activeSection === link.section;

          return (
            <a
              key={link.section}
              className={active ? "active" : undefined}
              href={onContactPage && link.href.startsWith("#") ? `/${link.href}` : link.href}
              aria-current={active ? (onContactPage ? "page" : "location") : undefined}
            >
              {link.label}
            </a>
          );
        })}
      </nav>

      <div className="header-actions">
        <span className="beta-status">
          <i aria-hidden="true" />
          Software · design · data
        </span>
        <a className="button primary small" href={onContactPage ? emailHref : "/contact"}>
          Say Hello <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}

export function StudioFooter({ homeHref = "#top" }) {
  return (
    <footer className="footer wrap">
      <div className="footer-top">
        <a className="footer-mark brand-mark" href={homeHref} aria-label="Back to Baseec home">
          <StudioMark />
        </a>
        <p>
          Built with care.
          <br />
          <span>Shipped without drama.</span>
        </p>
        <a className="text-link" href={emailHref}>
          Say Hello <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="footer-wordmark" aria-hidden="true">
        Baseec Tech
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Baseec Tech</span>
        <span>Software, design, data.</span>
        <a href={emailHref}>
          Say Hello <span aria-hidden="true">↗</span>
        </a>
      </div>
    </footer>
  );
}
