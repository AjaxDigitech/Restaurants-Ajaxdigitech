import { Mail, Phone } from "lucide-react";
import { Container } from "./Container";
import { SITE_CONFIG } from "@/data/restaurants";

export function BurgerIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Top bun */}
      <path d="M4 10a8 8 0 0 1 16 0H4z" fill="currentColor" fillOpacity={0.2} />
      {/* Lettuce / wave */}
      <path d="M4 13h16" />
      {/* Patty / cheese */}
      <path d="M5 16h14" />
      {/* Bottom bun */}
      <path d="M6 19h12a2 2 0 0 0 2-2H4a2 2 0 0 0 2 2z" fill="currentColor" fillOpacity={0.2} />
    </svg>
  );
}

export function TopBar() {
  return (
    <div className="top-bar fixed top-0 right-0 left-0 z-[55] hidden h-[34px] md:block">
      <Container
        size="wide"
        className="grid h-full grid-cols-[1fr_auto_1fr] items-center gap-4"
      >
        <div className="justify-self-start">
          <span className="legal flex items-center gap-2 font-bold tracking-[0.1em]">
            <span className="burger-bounce text-bg">
              <BurgerIcon className="h-3.5 w-3.5" />
            </span>
            <span>Premium website for your restaurant</span>
          </span>
        </div>

        <div className="justify-self-center">
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="legal flex items-center gap-1.5 font-bold transition-opacity hover:opacity-60"
          >
            <Mail className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
            <span>{SITE_CONFIG.email}</span>
          </a>
        </div>

        <div className="flex items-center gap-4 justify-self-end">
          <a
            href={SITE_CONFIG.phoneHref}
            className="legal flex items-center gap-1.5 font-bold transition-opacity hover:opacity-60"
          >
            <Phone className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
            <span>{SITE_CONFIG.phone}</span>
          </a>
        </div>
      </Container>
    </div>
  );
}
