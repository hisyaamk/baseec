const navLinks = [
  ["Work", "work"],
  ["Studio", "studio"],
  ["Pricing", "pricing"],
];

function StudioBrand() {
  return (
    <a className="studio-brand" href="/" translate="no">
      <img src="/img/mark-baseec.svg" width="36" height="36" alt="" />
      Baseec Tech
    </a>
  );
}

export function StudioHeader({ overImage = false, onContact = false }) {
  return (
    <header className={overImage ? "studio-header studio-header-image" : "studio-header studio-wrap"}>
      <nav className="studio-nav" aria-label="Main navigation">
        {navLinks.map(([label, id]) => <a key={id} href={`/#${id}`}>{label}</a>)}
      </nav>
      <StudioBrand />
      <a
        className="studio-button studio-header-action"
        href="/contact"
        aria-current={onContact ? "page" : undefined}
      >
        Contact
      </a>
    </header>
  );
}

export function StudioFooter() {
  return (
    <footer className="studio-footer studio-wrap">
      <StudioBrand />
      <a className="studio-text-link" href="mailto:baseecbase@gmail.com">Email Baseec</a>
      <p>© {new Date().getFullYear()} <span translate="no">Baseec Tech</span></p>
    </footer>
  );
}
