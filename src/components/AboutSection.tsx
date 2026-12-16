import { Container } from "./Container";
import { Reveal } from "./Reveal";

const STUDIO_POINTS = [
  {
    title: "Websites That Get Found and Get Chosen",
    detail:
      "Built for Google Core Web Vitals and local search intent so hungry guests find you first.",
  },
  {
    title: "Zero Template Compromises",
    detail:
      "Every layout is crafted around your restaurant's atmosphere, menu structure, and booking flow.",
  },
  {
    title: "One Studio, Complete Execution",
    detail:
      "Web development, SEO, branding, graphics, and hosting managed under one roof.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="hairline-t py-20 md:py-28">
      <Container size="prose">
        <Reveal>
          <div className="grid gap-14 md:grid-cols-[7fr_5fr] md:items-start">
            <div>
              <p className="eyebrow mb-4">/// About Ajax Digitech</p>
              <h2 className="font-display text-3xl font-bold leading-[1.2] tracking-[-0.02em] text-white md:text-4xl">
                A focused digital studio helping restaurants{" "}
                <span className="text-gradient-silver">turn searches into seated tables.</span>
              </h2>
              <p className="intro mt-6">
                Founded by Aijaz Mahdavi, Ajax Digitech partners with independent restaurants
                and hospitality brands across the US and Australia — pairing fast engineering
                with editorial visual direction.
              </p>
            </div>

            <div className="border border-hairline p-7 md:p-8">
              <div className="space-y-5">
                {STUDIO_POINTS.map((point, idx) => (
                  <div
                    key={point.title}
                    className={idx > 0 ? "hairline-t pt-5" : ""}
                  >
                    <p className="stat-title">{point.title}</p>
                    <p className="mt-1.5 text-sm font-light leading-relaxed text-body">
                      {point.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
