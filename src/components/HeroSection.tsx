import { ArrowRight } from "lucide-react";
import { Container } from "./Container";
import { STATS_ITEMS } from "@/data/restaurants";

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="relative flex min-h-[90vh] items-center pt-40 pb-24 md:pt-48">
        <img
          src="/images/hero-dining.jpg"
          alt="Moody obsidian luxury dining room interior with candlelight and stone tables"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="hero-scrim absolute inset-0" aria-hidden="true" />
        <div className="bg-orb" aria-hidden="true" />

        <Container size="wide" className="relative z-10">
          <p className="eyebrow enter-up mb-6">
            /// Hospitality &amp; Culinary Web Studio
          </p>

          <h1
            className="hero-title enter-up max-w-5xl text-white"
            style={{ animationDelay: "0.05s" }}
          >
            Websites crafted for{" "}
            <span className="hero-shine">restaurants</span>{" "}
            <span className="text-ash">&amp;</span> culinary brands.
          </h1>

          <p
            className="intro enter-up max-w-xl"
            style={{ animationDelay: "0.12s" }}
          >
            A dedicated restaurant websites portfolio by Ajax Digitech — editorial
            digital flagships engineered to convert dining searches into seated
            reservations, private buyouts, and commission-free direct orders.
          </p>

          <div
            className="enter-up mt-10 flex flex-wrap items-center gap-6"
            style={{ animationDelay: "0.2s" }}
          >
            <a href="#portfolio" className="btn-premium btn-premium--hero">
              <span>Explore Restaurant Work</span>
              <ArrowRight
                className="btn-arrow h-3.5 w-3.5"
                strokeWidth={2.5}
                aria-hidden="true"
              />
            </a>

            <a href="#contact" className="nav-link py-3">
              Request a Proposal
            </a>
          </div>
        </Container>
      </div>

      {/* Architectural Stats Bar */}
      <div className="stats-bar hairline-t hairline-b relative z-10">
        <Container size="wide">
          <div className="grid grid-cols-1 md:grid-cols-3">
            {STATS_ITEMS.map((item) => (
              <div key={item.title} className="stat-item md:pr-8">
                <span className="stat-title text-silver">{item.title}</span>
                <p className="font-display text-lg font-bold tracking-[-0.02em] text-white">
                  {item.headline}
                </p>
                <p className="stat-caption">{item.caption}</p>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
