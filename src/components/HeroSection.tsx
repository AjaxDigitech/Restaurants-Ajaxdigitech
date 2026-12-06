import { ArrowRight } from "lucide-react";
import { Container } from "./Container";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[82vh] items-center overflow-hidden pt-36 pb-20 md:pt-44 md:pb-28"
    >
      <img
        src="/images/hero-dining.jpg"
        alt="Moody obsidian luxury dining room interior with candlelight and stone tables"
        className="absolute inset-0 h-full w-full object-cover opacity-60 brightness-110 contrast-105"
      />
      <div className="hero-scrim absolute inset-0" aria-hidden="true" />
      <div className="bg-orb" aria-hidden="true" />

      <Container size="wide" className="relative z-10">
        <p className="eyebrow enter-up mb-6">
          /// Restaurant Websites Portfolio
        </p>

        <h1
          className="hero-title enter-up max-w-4xl text-white"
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
          Selected hospitality websites engineered by Ajax Digitech — designed to
          elevate dining rooms, streamline table bookings, and grow direct orders.
        </p>

        <div
          className="enter-up mt-10 flex flex-wrap items-center gap-6"
          style={{ animationDelay: "0.2s" }}
        >
          <a href="#portfolio" className="btn-premium btn-premium--hero">
            <span>View Selected Work</span>
            <ArrowRight
              className="btn-arrow h-3.5 w-3.5"
              strokeWidth={2.5}
              aria-hidden="true"
            />
          </a>

          <a href="#contact" className="nav-link py-3">
            Start a Project
          </a>
        </div>
      </Container>
    </section>
  );
}
