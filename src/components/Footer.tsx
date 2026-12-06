import { Container } from "./Container";
import { Logo } from "./Logo";
import { InstagramIcon, LinkedInIcon, XIcon } from "./SocialIcons";
import { SITE_CONFIG } from "@/data/restaurants";

const NAVIGATE_LINKS = [
  { label: "Restaurant Portfolio", href: "#portfolio", external: false },
  { label: "Agency Home", href: SITE_CONFIG.mainSiteUrl, external: true },
  { label: "Case Studies", href: `${SITE_CONFIG.mainSiteUrl}/case-studies`, external: true },
  { label: "About", href: `${SITE_CONFIG.mainSiteUrl}/about`, external: true },
  { label: "Blog", href: `${SITE_CONFIG.mainSiteUrl}/blog`, external: true },
  { label: "Contact", href: `${SITE_CONFIG.mainSiteUrl}/contact`, external: true },
];

const SERVICE_LINKS = [
  { label: "Web Development", href: `${SITE_CONFIG.mainSiteUrl}/services/web-development` },
  { label: "Digital Marketing", href: `${SITE_CONFIG.mainSiteUrl}/services/digital-marketing` },
  { label: "SEO Optimization", href: `${SITE_CONFIG.mainSiteUrl}/services/seo-optimization` },
  { label: "Brand Strategy", href: `${SITE_CONFIG.mainSiteUrl}/services/brand-strategy` },
  { label: "UI/UX Design", href: `${SITE_CONFIG.mainSiteUrl}/services/ui-ux-design` },
];

export function Footer() {
  return (
    <footer className="hairline-t relative overflow-hidden pt-24 pb-12">
      <div className="bg-orb-left" aria-hidden="true" />

      <Container size="wide" className="relative z-10">
        <div className="grid gap-16 md:grid-cols-[1fr_1fr_1fr_minmax(max-content,1fr)]">
          <div>
            <a
              href={SITE_CONFIG.mainSiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
              aria-label="Ajax Digitech main website"
            >
              <Logo />
            </a>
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
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading text-white">Services</h2>
            <ul className="mt-5 space-y-3 text-sm text-body">
              {SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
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
            <a
              href={`${SITE_CONFIG.mainSiteUrl}/privacy-policy`}
              target="_blank"
              rel="noopener noreferrer"
              className="legal text-body transition-colors hover:text-white"
            >
              Privacy Policy
            </a>
            <a
              href={`${SITE_CONFIG.mainSiteUrl}/terms-of-service`}
              target="_blank"
              rel="noopener noreferrer"
              className="legal text-body transition-colors hover:text-white"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
