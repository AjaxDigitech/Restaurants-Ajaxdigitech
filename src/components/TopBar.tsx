import { Mail, Phone } from "lucide-react";
import { Container } from "./Container";
import { InstagramIcon, LinkedInIcon, XIcon } from "./SocialIcons";
import { SITE_CONFIG } from "@/data/restaurants";

export function TopBar() {
  return (
    <div className="top-bar fixed top-0 right-0 left-0 z-[55] hidden h-[34px] md:block">
      <Container size="wide" className="flex h-full items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="legal flex items-center gap-2.5 font-bold">
            <span className="ping-dot" aria-hidden="true" />
            <span className="hidden lg:inline">{SITE_CONFIG.announcement}</span>
            <span className="lg:hidden">Hospitality Showcase</span>
          </span>

          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="legal flex items-center gap-1.5 font-bold transition-opacity hover:opacity-60"
          >
            <Mail className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
            <span>{SITE_CONFIG.email}</span>
          </a>

          <a
            href={SITE_CONFIG.phoneHref}
            className="legal hidden items-center gap-1.5 font-bold transition-opacity hover:opacity-60 lg:flex"
          >
            <Phone className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
            <span>{SITE_CONFIG.phone}</span>
          </a>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={SITE_CONFIG.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ajax Digitech on LinkedIn"
            className="border-b border-transparent pb-0.5 transition-colors hover:border-bg"
          >
            <LinkedInIcon className="h-3.5 w-3.5" />
          </a>
          <a
            href={SITE_CONFIG.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ajax Digitech on Instagram"
            className="border-b border-transparent pb-0.5 transition-colors hover:border-bg"
          >
            <InstagramIcon className="h-3.5 w-3.5" />
          </a>
          <a
            href={SITE_CONFIG.socials.x}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ajax Digitech on X"
            className="border-b border-transparent pb-0.5 transition-colors hover:border-bg"
          >
            <XIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </Container>
    </div>
  );
}
