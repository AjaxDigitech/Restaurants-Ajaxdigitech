import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { PROCESS_STEPS } from "@/data/restaurants";

export function ProcessSection() {
  return (
    <section id="process" className="hairline-t py-20 md:py-32">
      <Container size="prose">
        <Reveal>
          <div className="mb-16 max-w-2xl">
            <p className="eyebrow mb-4">/// Four-Week Delivery</p>
            <h2 className="section-title text-ink">
              From culinary audit to opening night online.
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-x-16 gap-y-12 md:grid-cols-2 md:gap-y-16">
          {PROCESS_STEPS.map((step, idx) => (
            <Reveal key={step.index} delay={idx * 70}>
              <article className="hairline-t pt-8">
                <p className="eyebrow mb-4">
                  {step.index} /// {step.timeframe}
                </p>
                <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-body">
                  {step.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
