"use client";

import { useRef, useState } from "react";
import { MonveoNavigationHost, PromoBar } from "./MonveoNavbar";
import MonveoHero from "./MonveoHero";
import { BankWalletsStrip, ProblemCardsSection } from "./MonveoProblemTrack";
import { BentoSystemSection, FeatureShowcaseSection } from "./MonveoShowcaseAndBento";
import { FocusCtaSection, McpIntegrationSection, MetricsSection } from "./MonveoMcpAndStats";
import { ComparisonSection, ConsultationSection, PrivacySection } from "./MonveoComparisonAndTrust";
import { FaqSection, FinalCtaAndFooter } from "./MonveoFaqAndFooter";

export default function MonveoLanding({ content = {} }) {
  const heroRef = useRef(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const projects = content?.projects || [];
  const team = content?.team || [];
  const plans = content?.plans || [];
  const challenges = content?.challenges || [];
  const services = content?.services || [];
  const metrics = content?.metrics || [];
  const faqs = content?.faqs || [];

  return (
    <div className="monveo-page">
      <a className="monveo-skip" href="#main-content">
        Skip to content
      </a>

      <MonveoNavigationHost
        heroRef={heroRef}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <PromoBar />

      <main id="main-content" tabIndex={-1}>
        <MonveoHero
          heroRef={heroRef}
          mobileOpen={mobileOpen}
          onToggleMobile={() => setMobileOpen((prev) => !prev)}
          projectCount={projects.length || 3}
          teamCount={team.length || 3}
        />
        <BankWalletsStrip />
        <ProblemCardsSection challenges={challenges} />
        <FeatureShowcaseSection projects={projects} />
        <BentoSystemSection services={services} />
        <McpIntegrationSection />
        <MetricsSection metrics={metrics} />
        <FocusCtaSection />
        <ComparisonSection plans={plans} />
        <ConsultationSection team={team} />
        <PrivacySection />
        <FaqSection projects={projects} faqs={faqs} />
        <FinalCtaAndFooter
          projectCount={projects.length || 3}
          teamCount={team.length || 3}
        />
      </main>
    </div>
  );
}
