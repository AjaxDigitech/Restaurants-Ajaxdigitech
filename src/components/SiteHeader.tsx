"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, Phone } from "lucide-react";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { BurgerIcon } from "./TopBar";
import { SITE_CONFIG } from "@/data/restaurants";

const NAV_ITEMS = [
  { index: "01", label: "Work", href: "/#work", sectionId: "work" },
  { index: "02", label: "Pricing", href: "/#pricing", sectionId: "pricing" },
  { index: "03", label: "How It Works", href: "/#how-it-works", sectionId: "how-it-works" },
  { index: "04", label: "About", href: "/#about", sectionId: "about" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("work");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["work", "pricing", "how-it-works", "about", "contact"];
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
          <Link
            href="/"
            className="logo-link relative inline-flex items-center"
            aria-label="Ajax Digitech — Restaurant Websites Portfolio"
          >
            <span className="logo-glow" aria-hidden="true" />
            <Logo />
          </Link>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = item.sectionId === activeId;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  data-active={isActive ? "true" : "false"}
                  className="nav-link inline-flex items-center gap-1"
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <Link href="/#contact" className="btn-premium">
              <span>Get a Free Site Review</span>
              <ArrowRight className="btn-arrow h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
            </Link>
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
          className="fixed inset-0 z-40 flex flex-col justify-between bg-bg/98 px-6 pt-28 pb-10 backdrop-blur-xl md:hidden overflow-y-auto"
        >
          <div className="flex flex-col">
            <p className="eyebrow mb-6">/// Menu</p>
            <nav className="flex flex-col" aria-label="Mobile menu links">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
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
                </Link>
              ))}
            </nav>
          </div>

          <div className="hairline-t flex flex-col gap-6 pt-6">
            <Link
              href="/#contact"
              onClick={() => setMenuOpen(false)}
              className="btn-premium w-fit"
            >
              <span>Get a Free Site Review</span>
              <ArrowRight className="btn-arrow h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
            </Link>

            {/* Topbar content in vertical style on mobile */}
            <div className="flex flex-col gap-2.5 pt-2 text-xs font-light text-body border-t border-hairline">
              <span className="flex items-center gap-2 pt-2 text-silver font-medium">
                <BurgerIcon className="h-3.5 w-3.5 text-silver" />
                <span>Premium website for your restaurant</span>
              </span>
              <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-silver" />
                <span>{SITE_CONFIG.email}</span>
              </a>
              <a href={SITE_CONFIG.phoneHref} className="hover:text-white flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-silver" />
                <span>{SITE_CONFIG.phone}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
