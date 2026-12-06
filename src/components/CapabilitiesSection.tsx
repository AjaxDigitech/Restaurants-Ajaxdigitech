"use client";

import { ArrowUpRight, CalendarCheck, ShoppingBag, UtensilsCrossed } from "lucide-react";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

const CORE_SERVICES = [
  {
    index: "01",
    title: "Bespoke Restaurant Design",
    summary:
      "Custom editorial websites tailored to your dining room, photography, and culinary voice — never recycled templates.",
    icon: UtensilsCrossed,
  },
  {
    index: "02",
    title: "Reservations & Private Dining",
    summary:
      "Frictionless booking paths with Resy, OpenTable, Tock, or SevenRooms plus dedicated private-event inquiry flows.",
    icon: CalendarCheck,
  },
  {
    index: "03",
    title: "Zero-PDF Menus & Direct Ordering",
    summary:
      "Fast mobile menus and commission-free pickup ordering designed to keep guest margins on your own domain.",
    icon: ShoppingBag,
  },
];

export function CapabilitiesSection({
  onSelectCapability,
}: {
  onSelectCapability?: (title: string) => void;
}) {
  const handleSelect = (title: string) => {
    onSelectCapability?.(title);
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="hairline-t py-20 md:py-28">
      <Container size="wide">
        <Reveal>
          <div className="grid gap-14 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <p className="eyebrow mb-4">/// What We Build</p>
              <h2 className="section-title text-ink">
                Built for bookings,{" "}
                <span className="text-gradient-silver">not clutter.</span>
              </h2>
              <p className="intro mt-5">
                Every site pairs hospitality art direction with fast mobile menu clarity
                and direct conversion.
              </p>
            </div>

            <div className="hairline-b md:col-span-7">
              {CORE_SERVICES.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.index}
                    type="button"
                    onClick={() => handleSelect(item.title)}
                    className="hairline-t service-row group flex w-full items-start justify-between gap-6 py-8 text-left"
                  >
                    <div className="flex items-start gap-5">
                      <span className="icon-chip mt-0.5">
                        <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="eyebrow mb-2">{item.index}</p>
                        <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-white md:text-2xl">
                          {item.title}
                        </h3>
                        <p className="mt-2 max-w-lg text-sm font-light leading-relaxed text-body">
                          {item.summary}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className="mt-1 h-5 w-5 shrink-0 text-body transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:translate-x-1 group-hover:text-white"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
