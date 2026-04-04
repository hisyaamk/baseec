import ContactSection from "./sections/ContactSection";
import ScrollReveal from "./components/ScrollReveal";
import Navbar from "./components/Navbar";
import FloatingCta from "./sections/FloatingCta";
import HeroLegacy from "./sections/HeroLegacy";
import PricingSection from "./sections/PricingSection";
import ProcessSection from "./sections/ProcessSection";
import ResultsSection from "./sections/ResultsSection";
import ServicesSection from "./sections/ServicesSection";
import ShowcaseSection from "./sections/ShowcaseSection";
import TeamSection from "./sections/TeamSection";
import TestimonialsSection from "./sections/TestimonialsSection";

export default function HomePage() {
  return (
    <div className="relative overflow-x-hidden bg-[#f8faff] text-slate-800">
      <Navbar />

      <main>
        <ScrollReveal delay={1} interactive>
          <HeroLegacy />
        </ScrollReveal>
        <ScrollReveal delay={2} interactive>
          <ResultsSection />
        </ScrollReveal>
        <ScrollReveal delay={3} interactive>
          <ServicesSection />
        </ScrollReveal>
        <ScrollReveal delay={4} interactive>
          <ProcessSection />
        </ScrollReveal>
        <ScrollReveal delay={5} interactive>
          <ShowcaseSection />
        </ScrollReveal>
        <ScrollReveal delay={6} interactive>
          <TeamSection />
        </ScrollReveal>
        <ScrollReveal delay={7} interactive>
          <TestimonialsSection />
        </ScrollReveal>
        <ScrollReveal delay={8} interactive>
          <PricingSection />
        </ScrollReveal>
        <ScrollReveal delay={9} interactive>
          <ContactSection />
        </ScrollReveal>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
            <div>
              <p className="font-[var(--font-display)] text-6xl font-bold tracking-tight text-slate-200 sm:text-7xl lg:text-8xl">
                Baseec.
              </p>
              <p className="mt-4 max-w-sm text-slate-500">
                Modern digital product and design partner. We build products that ship.
              </p>
            </div>
            <nav className="flex flex-col gap-3 text-sm font-medium text-slate-500 md:items-end">
              <a href="#services" className="transition hover:text-slate-900">Services</a>
              <a href="#process" className="transition hover:text-slate-900">Process</a>
              <a href="#showcase" className="transition hover:text-slate-900">Cases</a>
              <a href="#contact" className="transition hover:text-slate-900">Contact</a>
              <a href="mailto:baseectech@gmail.com" className="transition hover:text-slate-900">baseectech@gmail.com</a>
            </nav>
          </div>
          <div className="mt-12 border-t border-slate-100 pt-6 text-xs text-slate-400">
            © {new Date().getFullYear()} Baseec Tech. All rights reserved.
          </div>
        </div>
      </footer>
      {/* <FloatingCta /> */}
    </div>
  );
}
