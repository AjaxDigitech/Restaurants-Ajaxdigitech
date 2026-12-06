"use client";

import { useState } from "react";
import { HeroSection } from "./HeroSection";
import { PortfolioShowcase } from "./PortfolioShowcase";
import { PhilosophySection } from "./PhilosophySection";
import { CapabilitiesSection } from "./CapabilitiesSection";
import { ProcessSection } from "./ProcessSection";
import { ContactSection } from "./ContactSection";

export function PortfolioPageClient() {
  const [preselectedFocus, setPreselectedFocus] = useState<string | undefined>(undefined);

  return (
    <>
      <HeroSection />
      <PortfolioShowcase
        onSelectProjectConcept={(projectName) => setPreselectedFocus(projectName)}
      />
      <PhilosophySection />
      <CapabilitiesSection
        onSelectCapability={(capabilityTitle) => setPreselectedFocus(capabilityTitle)}
      />
      <ProcessSection />
      <ContactSection preselectedFocus={preselectedFocus} />
    </>
  );
}
