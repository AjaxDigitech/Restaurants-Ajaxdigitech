"use client";

import { ArrowRight, Check } from "lucide-react";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

const PLANS = [
  {
    index: "01",
    name: "Single Restaurant Flagship",
    tag: "Independent Dining Rooms",
    summary:
      "Everything an independent restaurant needs to convert local searchers into seated tables and direct orders.",
    features: [
      "Custom dark or light hospitality design",
      "Fast zero-PDF mobile menu & hours layout",
      "Resy, OpenTable, Tock, or direct booking links",
      "Managed hosting, content & graphics included",
      "Google Core Web Vitals & local SEO schema",
    ],
  },
  {
    index: "02",
    name: "Multi-Location & Hospitality Group",
    tag: "Groups & Expanding Concepts",
    summary:
      "Unified brand architecture for multi-unit restaurants, private dining buyouts, and direct pickup storefronts.",
    features: [
      "Shared design system across every location",
      "Location finder, hours & per-unit menu control",
      "Private event & corporate buyout inquiry flows",
      "Commission-free direct ordering integration",
      "Priority updates, analytics & ongoing SEO",
    ],
  },
];

export function PricingSection({
  onSelectPlan,
}: {
  onSelectPlan?: (planName: string) => void;
}) {
  const handleSelect = (planName: string) => {
    onSelectPlan?.(planName);
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="pricing" className="hairline-t py-20 md:py-28">
      <Container size="wide">
        <Reveal>
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow mb-4">/// Pricing &amp; Scope</p>
              <h2 className="section-title text-ink">
                Clear scope, tailored to your dining room.
              </h2>
            </div>
            <div className="md:col-span-5">
              <p className="intro">
                Every restaurant gets a free site review first — so you know exact scope,
                timeline, and deliverables upfront with zero surprise retainers.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {PLANS.map((plan) => (
              <div
                key={plan.index}
                className="flex flex-col justify-between border border-hairline p-8 transition-colors duration-500 hover:border-silver/30"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="eyebrow">{plan.index}</span>
                    <span className="pillar-caption text-body">{plan.tag}</span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.02em] text-white md:text-3xl">
                    {plan.name}
                  </h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-body">
                    {plan.summary}
                  </p>

                  <ul className="hairline-t mt-7 space-y-3 pt-6">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm font-light text-ink"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-silver"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="hairline-t mt-8 pt-6">
                  <button
                    type="button"
                    onClick={() => handleSelect(plan.name)}
                    className="btn-premium"
                  >
                    <span>Get My Free Site Review</span>
                    <ArrowRight
                      className="btn-arrow h-3.5 w-3.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
