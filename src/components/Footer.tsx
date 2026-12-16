import Link from "next/link";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { InstagramIcon, LinkedInIcon, XIcon } from "./SocialIcons";
import { SITE_CONFIG } from "@/data/restaurants";

const NAVIGATE_LINKS = [
  { label: "Restaurant Portfolio", href: "/#portfolio" },
  { label: "What We Build", href: "/#services" },
  { label: "Request a Call", href: "/#contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
];

const SERVICE_LINKS = [
  { label: "Bespoke Restaurant Design", href: "/#services" },
  { label: "Reservations & Private Dining", href: "/#services" },
  { label: "Zero-PDF Digital Menus", href: "/#services" },
  { label: "Commission-Free Ordering", href: "/#services" },
  { label: "Local Culinary SEO", href: "/#services" },
];

export function Footer() {
  return (
    <footer className="hairline-t relative overflow-hidden pt-24 pb-12">
      <div className="bg-orb-left" aria-hidden="true" />

      <Container size="wide" className="relative z-10">
        <div className="grid gap-16 md:grid-cols-[1fr_1fr_1fr_minmax(max-content,1fr)]">
          <div>
            <Link
              href="/"
              className="inline-block"
              aria-label="Ajax Digitech — Restaurant Websites Portfolio"
            >
              <Logo />
            </Link>
            <p className="mt-5 max-w-xs text-sm font-light leading-relaxed text-body">
              A premium studio building web experiences and digital systems for hospitality brands
              that intend to lead.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ajax Digitech on LinkedIn"
                className="social-circle"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ajax Digitech on Instagram"
                className="social-circle"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ajax Digitech on X"
                className="social-circle"
              >
                <XIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="footer-heading text-white">Navigate</h2>
            <ul className="mt-5 space-y-3 text-sm text-body">
              {NAVIGATE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading text-white">Services</h2>
            <ul className="mt-5 space-y-3 text-sm text-body">
              {SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading text-white">Get in touch</h2>
            <div className="mt-5 space-y-3.5 text-sm font-light text-body">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="footer-email inline-flex items-center gap-2.5 text-ink transition-colors hover:text-white"
              >
                <span className="email-dot" aria-hidden="true" />
                <span>{SITE_CONFIG.email}</span>
              </a>
              <p>
                <a href={SITE_CONFIG.phoneHref} className="transition-colors hover:text-white">
                  {SITE_CONFIG.phone}
                </a>
              </p>
              <p className="text-body">{SITE_CONFIG.hours}</p>
            </div>
          </div>
        </div>

        <div className="hairline-t mt-16 flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="legal text-body">
            © 2026 Ajax Digitech. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="legal text-body transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="legal text-body transition-colors hover:text-white"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
