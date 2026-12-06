"use client";

import {
  ArrowUpRight,
  BookOpen,
  CalendarCheck,
  Search,
  ShoppingBag,
  UtensilsCrossed,
} from "lucide-react";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { CAPABILITIES, type CapabilityItem } from "@/data/restaurants";

const CAPABILITY_ICONS: Record<CapabilityItem["iconName"], typeof UtensilsCrossed> = {
  utensils: UtensilsCrossed,
  calendar: CalendarCheck,
  "book-open": BookOpen,
  "shopping-bag": ShoppingBag,
  search: Search,
};

export function CapabilitiesSection({
  onSelectCapability,
}: {
  onSelectCapability?: (title: string) => void;
}) {
  const handleSelect = (title: string) => {
    onSelectCapability?.(title);
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="capabilities" className="hairline-t py-20 md:py-32">
      <Container size="wide">
        <Reveal>
          <div className="mb-16 grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow mb-4">/// Hospitality Capabilities</p>
              <h2 className="section-title text-ink">
                Engineered for dining rooms, bars &amp; culinary groups.
              </h2>
            </div>
            <div className="md:col-span-5">
              <p className="intro">
                Select any discipline below to pre-configure a scoped restaurant proposal for your
                opening or digital relaunch.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="hairline-b">
          {CAPABILITIES.map((item) => {
            const Icon = CAPABILITY_ICONS[item.iconName];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.title)}
                className="hairline-t service-row group block w-full py-10 text-left md:py-12"
              >
                <div className="grid items-start gap-6 md:grid-cols-12 md:items-center">
                  <div className="md:col-span-1">
                    <span className="font-mono text-xs tracking-[0.25em] text-silver">
                      {item.index}
                    </span>
                  </div>

                  <div className="flex items-center gap-5 md:col-span-5">
                    <span className="icon-chip">
                      <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-white md:text-3xl">
                      {item.title}
                    </h3>
                  </div>

                  <div className="md:col-span-5">
                    <p className="text-sm font-light leading-relaxed text-body">
                      {item.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="pillar-caption border border-hairline px-3 py-1 text-silver"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="hidden justify-end md:col-span-1 md:flex">
                    <ArrowUpRight
                      className="h-5 w-5 text-body transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:translate-x-1 group-hover:text-white"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
