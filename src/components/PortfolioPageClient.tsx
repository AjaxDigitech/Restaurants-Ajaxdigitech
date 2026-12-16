"use client";

import { useState } from "react";
import { HeroSection } from "./HeroSection";
import { PortfolioShowcase } from "./PortfolioShowcase";
import { HowItWorksSection } from "./CapabilitiesSection";
import { PricingSection } from "./PricingSection";
import { AboutSection } from "./AboutSection";
import { ContactSection } from "./ContactSection";

export function PortfolioPageClient() {
  const [preselectedFocus, setPreselectedFocus] = useState<string | undefined>(undefined);

  return (
    <>
      <HeroSection />
      <PortfolioShowcase
        onSelectProjectConcept={(projectName) => setPreselectedFocus(`Similar to ${projectName}`)}
      />
      <PricingSection
        onSelectPlan={(planName) => setPreselectedFocus(planName)}
      />
      <HowItWorksSection
        onSelectStep={(stepTitle) => setPreselectedFocus(stepTitle)}
      />
      <AboutSection />
      <ContactSection preselectedFocus={preselectedFocus} />
    </>
  );
}
