"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { SITE_CONFIG } from "@/data/restaurants";

const NAV_ITEMS = [
  { index: "01", label: "Work", href: "#portfolio", external: false },
  { index: "02", label: "Philosophy", href: "#philosophy", external: false },
  { index: "03", label: "Capabilities", href: "#capabilities", external: false },
  { index: "04", label: "Process", href: "#process", external: false },
  { index: "05", label: "Main Site", href: SITE_CONFIG.mainSiteUrl, external: true },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("portfolio");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["portfolio", "philosophy", "capabilities", "process", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="site-header enter-header py-6" data-scrolled={scrolled ? "true" : "false"}>
        <Container size="wide" className="flex items-center justify-between">
          <a
            href="#top"
            className="logo-link relative inline-flex items-center"
            aria-label="Ajax Digitech — Restaurant Websites Portfolio"
          >
            <span className="logo-glow" aria-hidden="true" />
            <Logo />
          </a>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = !item.external && item.href === `#${activeId}`;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  data-active={isActive ? "true" : "false"}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="nav-link inline-flex items-center gap-1"
                >
                  <span>{item.label}</span>
                  {item.external && (
                    <ArrowUpRight className="h-3 w-3 opacity-70" strokeWidth={1.75} aria-hidden="true" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <a href="#contact" className="btn-premium">
              <span>Let&apos;s Talk</span>
              <ArrowRight className="btn-arrow h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="group inline-flex h-11 w-11 -mr-2.5 flex-col items-end justify-center gap-1.5 md:hidden"
          >
            <span
              className={`h-px bg-white transition-all duration-300 ${
                menuOpen ? "w-6 translate-y-[3.5px] rotate-45" : "w-6 group-hover:w-4"
              }`}
            />
            <span
              className={`h-px bg-white transition-all duration-300 ${
                menuOpen ? "w-6 -translate-y-[3.5px] -rotate-45" : "w-6"
              }`}
            />
          </button>
        </Container>
      </header>

      {menuOpen && (
        <div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-bg/98 px-6 pt-28 pb-10 backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col">
            <p className="eyebrow mb-6">/// Restaurants Showcase</p>
            <nav className="flex flex-col" aria-label="Mobile menu links">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className="hairline-t flex items-center justify-between py-5 text-ink transition-colors hover:text-white"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs tracking-[0.25em] text-silver">
                      {item.index}
                    </span>
                    <span className="font-display text-2xl font-bold tracking-[-0.02em]">
                      {item.label}
                    </span>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-silver" strokeWidth={1.5} aria-hidden="true" />
                </a>
              ))}
            </nav>
          </div>

          <div className="hairline-t flex flex-col gap-5 pt-6">
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="btn-premium w-fit"
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight className="btn-arrow h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
            </a>
            <div className="flex flex-col gap-1.5 text-sm font-light text-body">
              <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white">
                {SITE_CONFIG.email}
              </a>
              <a href={SITE_CONFIG.phoneHref} className="hover:text-white">
                {SITE_CONFIG.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
