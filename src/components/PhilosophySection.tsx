import { Smartphone, Sparkles, TrendingUp } from "lucide-react";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { PHILOSOPHY_PILLARS } from "@/data/restaurants";

const PILLAR_ICONS = {
  sparkles: Sparkles,
  smartphone: Smartphone,
  "trending-up": TrendingUp,
};

export function PhilosophySection() {
  return (
    <section id="philosophy" className="hairline-t py-20 md:py-32">
      <Container size="prose">
        <Reveal>
          <div className="grid gap-16 md:grid-cols-[7fr_5fr] md:items-start">
            <div>
              <p className="eyebrow mb-5">/// The Hospitality Standard</p>
              <h2 className="font-display text-3xl font-bold leading-[1.2] tracking-[-0.02em] text-white md:text-5xl">
                A great dining room commands the senses before the first course arrives.{" "}
                <span className="text-gradient-silver">
                  Your website is the digital threshold.
                </span>
              </h2>

              <div className="mt-8 space-y-5 text-[17px] font-light leading-[1.625] text-body">
                <p>
                  Most restaurants invest deeply in culinary talent, lighting, and interior
                  architecture — only to send high-intent diners to dated templates, illegible
                  pinch-to-zoom PDF menus, and fragmented third-party booking portals.
                </p>
                <p>
                  Ajax Digitech designs and engineers bespoke hospitality platforms that preserve
                  your room&apos;s atmosphere while capturing direct covers, private dining revenue,
                  and margin-positive takeout orders.
                </p>
              </div>
            </div>

            <div className="border border-hairline p-8">
              <p className="eyebrow mb-6">/// Studio Benchmarks</p>
              <div className="space-y-6">
                {PHILOSOPHY_PILLARS.map((pillar, idx) => {
                  const Icon = PILLAR_ICONS[pillar.iconName];
                  return (
                    <div
                      key={pillar.title}
                      className={`group flex items-start gap-4 ${
                        idx > 0 ? "hairline-t pt-6" : ""
                      }`}
                    >
                      <span className="icon-chip icon-chip-sm mt-0.5">
                        <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="stat-title">{pillar.title}</p>
                        <p className="mt-1.5 text-sm font-light leading-relaxed text-body">
                          {pillar.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
