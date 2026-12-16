import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "./Container";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[86vh] md:min-h-[90vh] items-center overflow-hidden pt-28 pb-14 md:pt-36 md:pb-16"
    >
      <img
        src="/images/hero-dining.jpg"
        alt="Premium restaurant interior with dining tables, chairs, and ambient lighting"
        className="absolute inset-0 h-full w-full object-cover opacity-55 brightness-110 contrast-105"
      />
      <div className="hero-scrim absolute inset-0" aria-hidden="true" />
      <div className="bg-orb" aria-hidden="true" />

      <Container size="wide" className="relative z-10">
        <h1
          className="enter-up max-w-4xl font-display text-[34px] font-bold leading-[1.08] tracking-[-0.04em] text-white sm:text-[48px] md:text-[58px] xl:text-[68px]"
          style={{ animationDelay: "0.05s" }}
        >
          Your menu, your hours and a booking button, on a site that{" "}
          <span className="hero-shine">opens in a blink</span>
        </h1>

        <p
          className="intro enter-up mt-6 max-w-2xl"
          style={{ animationDelay: "0.12s" }}
        >
          We design and build restaurant websites made to meet Google&apos;s Core Web
          Vitals, so diners reach your menu, hours and booking button in seconds. We
          handle hosting, website content and graphics for you.
        </p>

        <div
          className="enter-up mt-8 flex flex-wrap items-center gap-6 md:mt-10"
          style={{ animationDelay: "0.2s" }}
        >
          <Link href="/#contact" className="btn-premium btn-premium--hero">
            <span>Get My Free Site Review</span>
            <ArrowRight
              className="btn-arrow h-3.5 w-3.5"
              strokeWidth={2.5}
              aria-hidden="true"
            />
          </Link>

          <Link
            href="/#work"
            className="nav-link py-3 text-silver hover:text-white"
          >
            See Our Work
          </Link>
        </div>
      </Container>
    </section>
  );
}
