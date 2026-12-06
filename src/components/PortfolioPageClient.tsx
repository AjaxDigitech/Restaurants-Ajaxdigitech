"use client";

import { useState } from "react";
import { HeroSection } from "./HeroSection";
import { PortfolioShowcase } from "./PortfolioShowcase";
import { CapabilitiesSection } from "./CapabilitiesSection";
import { ContactSection } from "./ContactSection";

export function PortfolioPageClient() {
  const [preselectedFocus, setPreselectedFocus] = useState<string | undefined>(undefined);

  return (
    <>
      <HeroSection />
      <PortfolioShowcase
        onSelectProjectConcept={(projectName) => setPreselectedFocus(`Similar to ${projectName}`)}
      />
      <CapabilitiesSection
        onSelectCapability={(capabilityTitle) => setPreselectedFocus(capabilityTitle)}
      />
      <ContactSection preselectedFocus={preselectedFocus} />
    </>
  );
}
