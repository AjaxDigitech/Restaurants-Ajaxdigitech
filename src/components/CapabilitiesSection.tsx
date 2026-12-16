"use client";

import { ArrowUpRight, Gauge, PenTool, Rocket } from "lucide-react";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

const STEPS = [
  {
    index: "01",
    title: "Free Site Review & Speed Audit",
    summary:
      "We inspect your current restaurant site against Google Core Web Vitals and show where diners drop off before reaching your menu, hours, or booking button.",
    icon: Gauge,
  },
  {
    index: "02",
    title: "Design, Content & Graphics Handled",
    summary:
      "We write crisp hospitality copy, prepare clean dish imagery, and structure zero-PDF mobile menus with direct Resy, OpenTable, Tock, or pickup flows.",
    icon: PenTool,
  },
  {
    index: "03",
    title: "Hosting, Launch & Ongoing Care",
    summary:
      "We deploy on fast edge hosting with structured local Restaurant schema so your site opens in a blink and stays effortless for your team to update.",
    icon: Rocket,
  },
];

export function HowItWorksSection({
  onSelectStep,
}: {
  onSelectStep?: (title: string) => void;
}) {
  const handleSelect = (title: string) => {
    onSelectStep?.(title);
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="how-it-works" className="hairline-t py-20 md:py-28">
      <Container size="wide">
        <Reveal>
          <div className="grid gap-14 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <p className="eyebrow mb-4">/// How It Works</p>
              <h2 className="section-title text-ink">
                Built for speed,{" "}
                <span className="text-gradient-silver">handled end-to-end.</span>
              </h2>
              <p className="intro mt-5">
                You run the kitchen and dining room. We handle hosting, copywriting,
                graphics, and Core Web Vitals performance.
              </p>
            </div>

            <div className="hairline-b md:col-span-7">
              {STEPS.map((item) => {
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
