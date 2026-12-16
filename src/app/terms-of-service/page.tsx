import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/Container";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { TopBar } from "@/components/TopBar";
import { SITE_CONFIG } from "@/data/restaurants";

export const metadata: Metadata = {
  title: "Terms of Service — Ajax Digitech | Restaurant Websites Portfolio",
  description:
    "Terms governing the use of restaurants.ajaxdigitech.com and hospitality web design services by Ajax Digitech.",
};

const SECTIONS = [
  {
    index: "01",
    title: "Acceptance of Terms",
    body: [
      "By accessing or using restaurants.ajaxdigitech.com, you agree to these Terms of Service. If you do not agree with any part of these terms, please refrain from using the site.",
    ],
  },
  {
    index: "02",
    title: "Portfolio & Intellectual Property",
    body: [
      "All website layouts, code, copy, design systems, and brand presentation displayed on this portfolio remain the intellectual property of Ajax Digitech or the respective featured restaurant clients.",
      "You may view and share links to this portfolio for evaluating our hospitality web services, but you may not copy, scrape, redistribute, or republish site assets for commercial use without prior written permission.",
    ],
  },
  {
    index: "03",
    title: "Featured Client & Live Demo Links",
    body: [
      "This portfolio includes links to live restaurant websites and interactive showcases. External client websites are operated under their respective restaurant brands and may have their own reservation, ordering, and privacy terms.",
    ],
  },
  {
    index: "04",
    title: "Consultation & Call Requests",
    body: [
      "Submitting a Request a Call form initiates a discovery conversation and does not create a binding client contract, pricing guarantee, or project start date. Formal project scopes, timelines, and deliverables are governed by a separate written agreement.",
    ],
  },
  {
    index: "05",
    title: "Limitation of Liability",
    body: [
      "This website is provided on an 'as-is' and 'as-available' basis. Ajax Digitech is not liable for any indirect, incidental, or consequential damages arising from temporary unavailability or use of this site.",
    ],
  },
  {
    index: "06",
    title: "Contact",
    body: [
      `Questions regarding these Terms of Service may be sent to ${SITE_CONFIG.email} or by calling ${SITE_CONFIG.phone}.`,
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <>
      <TopBar />
      <SiteHeader />
      <main id="main" className="pt-36 pb-20 md:pt-48 md:pb-32">
        <Container size="narrow">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-silver transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="hairline-b mt-10 pb-12">
            <p className="eyebrow mb-4">/// Legal • Effective December 2026</p>
            <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-white md:text-6xl">
              Terms of Service
            </h1>
            <p className="intro mt-5 max-w-2xl">
              Terms and conditions for browsing our restaurant portfolio and requesting a
              hospitality web consultation.
            </p>
          </div>

          <div className="mt-12 space-y-12">
            {SECTIONS.map((section) => (
              <section key={section.index} className="hairline-t pt-8 first:border-t-0 first:pt-0">
                <p className="eyebrow mb-3">{section.index}</p>
                <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-white">
                  {section.title}
                </h2>
                <div className="mt-4 space-y-4 text-[16px] font-light leading-[1.65] text-body">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
