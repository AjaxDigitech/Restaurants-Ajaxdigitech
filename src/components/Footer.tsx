import Link from "next/link";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { InstagramIcon, LinkedInIcon, XIcon } from "./SocialIcons";
import { SITE_CONFIG } from "@/data/restaurants";

const SITE_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Pricing", href: "/#pricing" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "About", href: "/#about" },
  { label: "Free Site Review", href: "/#contact" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
];

export function Footer() {
  return (
    <footer className="hairline-t relative overflow-hidden pt-20 pb-12 md:pt-24">
      <div className="bg-orb-left" aria-hidden="true" />

      <Container size="wide" className="relative z-10">
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr_1fr_minmax(max-content,1fr)] md:gap-16">
          <div>
            <Link
              href="/"
              className="inline-block"
              aria-label="Ajax Digitech — Restaurant Websites Portfolio"
            >
              <Logo />
            </Link>
            <p className="mt-5 max-w-xs text-sm font-light leading-relaxed text-body">
              Websites that get found and get chosen — built exclusively for restaurants
              and hospitality groups.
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
            <h2 className="footer-heading text-white">Site</h2>
            <ul className="mt-5 space-y-3 text-sm text-body">
              {SITE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading text-white">Legal</h2>
            <ul className="mt-5 space-y-3 text-sm text-body">
              {LEGAL_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading text-white">Contact</h2>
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
              Privacy
            </Link>
            <Link
              href="/terms-of-service"
              className="legal text-body transition-colors hover:text-white"
            >
              Terms
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
