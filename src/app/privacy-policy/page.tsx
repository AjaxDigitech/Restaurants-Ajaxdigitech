import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/Container";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { TopBar } from "@/components/TopBar";
import { SITE_CONFIG } from "@/data/restaurants";

export const metadata: Metadata = {
  title: "Privacy Policy — Ajax Digitech | Restaurant Websites Portfolio",
  description:
    "How Ajax Digitech collects, uses, and protects information submitted through restaurants.ajaxdigitech.com.",
};

const SECTIONS = [
  {
    index: "01",
    title: "Information We Collect",
    body: [
      "When you submit a Request a Call form on restaurants.ajaxdigitech.com, we collect only the details you choose to provide: your name, phone number, restaurant name, city or location, preferred call time, and optional project notes.",
      "We do not sell, rent, or trade your contact details to third-party data brokers or marketing networks.",
    ],
  },
  {
    index: "02",
    title: "How We Use Your Information",
    body: [
      "Your submission is used strictly to respond to your consultation request, prepare relevant restaurant web design examples, and contact you at your preferred call window.",
      "Call request submissions are delivered to our studio inbox and stored securely in our internal lead system so our team can follow up and track request status.",
    ],
  },
  {
    index: "03",
    title: "Service Providers & Infrastructure",
    body: [
      "We rely on trusted infrastructure providers (such as Vercel hosting, Upstash Redis storage, and Resend email delivery) solely to operate this website and deliver your call request to our team.",
      "Administrative access to submitted leads is restricted to authorized Ajax Digitech team members via signed, HTTP-only authentication sessions.",
    ],
  },
  {
    index: "04",
    title: "Cookies & Essential Storage",
    body: [
      "Public visitors browsing the restaurant portfolio are not tracked with advertising cookies. Essential HTTP-only session cookies are used exclusively on the restricted administrative route.",
    ],
  },
  {
    index: "05",
    title: "Data Retention & Your Rights",
    body: [
      "We retain inquiry details only as long as needed to handle your request or ongoing project communications. You may request access to, correction of, or deletion of your submitted information at any time.",
    ],
  },
  {
    index: "06",
    title: "Contact",
    body: [
      `For any privacy-related questions or deletion requests, email us at ${SITE_CONFIG.email} or call ${SITE_CONFIG.phone}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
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
              Privacy Policy
            </h1>
            <p className="intro mt-5 max-w-2xl">
              How Ajax Digitech handles information shared through our restaurant websites
              portfolio and call request desk.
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
