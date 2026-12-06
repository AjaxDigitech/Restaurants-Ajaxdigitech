"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Globe,
  Mail,
  Phone,
} from "lucide-react";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { CAPABILITIES, SITE_CONFIG } from "@/data/restaurants";

const SERVICE_OPTIONS = [
  "Full Restaurant Website Flagship",
  ...CAPABILITIES.map((c) => c.title),
  "Multi-Location Hospitality Group Rollout",
];

export function ContactSection({
  preselectedFocus,
}: {
  preselectedFocus?: string;
}) {
  const [name, setName] = useState("");
  const [restaurantName, setRestaurantName] = useState("");
  const [email, setEmail] = useState("");
  const [focus, setFocus] = useState(SERVICE_OPTIONS[0]);
  const [notes, setNotes] = useState("");
  const [submittedBrief, setSubmittedBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preselectedFocus) return;
    if (SERVICE_OPTIONS.includes(preselectedFocus)) {
      setFocus(preselectedFocus);
    } else {
      setFocus("Full Restaurant Website Flagship");
      setNotes((prev) => {
        const refNote = `Interested in architecture similar to ${preselectedFocus}.`;
        return prev.includes(refNote) ? prev : prev ? `${refNote}\n${prev}` : refNote;
      });
    }
  }, [preselectedFocus]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formatted = [
      `Restaurant / Group: ${restaurantName.trim()}`,
      `Contact Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Primary Scope: ${focus}`,
      notes.trim() ? `Project Details:\n${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");

    setSubmittedBrief(formatted);
    setCopied(false);
  };

  const mailtoHref = submittedBrief
    ? `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
        `Restaurant Web Inquiry — ${restaurantName || "New Hospitality Project"}`,
      )}&body=${encodeURIComponent(submittedBrief)}`
    : `mailto:${SITE_CONFIG.email}`;

  const handleCopyBrief = async () => {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(submittedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="hairline-t relative overflow-hidden py-20 md:py-32">
      <Container size="prose" className="relative z-10">
        <Reveal>
          <div className="grid gap-16 md:grid-cols-[7fr_5fr] md:items-start">
            {/* Left Column: Headline + Sharp-Edged Inquiry Form */}
            <div>
              <p className="eyebrow mb-4">/// Start A Project</p>
              <h2 className="section-title text-ink">
                Ready to elevate your restaurant online?
              </h2>
              <p className="intro mt-5 max-w-xl">
                Share your dining concept, current reservation or POS stack, and launch goals.
                We reply within one business day with tailored direction.
              </p>

              <div className="mt-10 border border-hairline p-6 md:p-8">
                {submittedBrief ? (
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <span className="icon-chip icon-chip-sm">
                        <Check className="h-4 w-4 text-white" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="stat-title text-white">Restaurant Brief Prepared</p>
                        <p className="mt-1.5 text-sm font-light text-body">
                          Send this formatted brief directly to{" "}
                          <span className="text-ink">{SITE_CONFIG.email}</span> via your mail
                          client or copy it to your clipboard.
                        </p>
                      </div>
                    </div>

                    <pre className="whitespace-pre-wrap border border-hairline bg-white/[0.02] p-4 font-mono text-xs leading-relaxed text-ink">
                      {submittedBrief}
                    </pre>

                    <div className="flex flex-wrap items-center gap-3">
                      <a href={mailtoHref} className="btn-premium">
                        <span>Open in Email App</span>
                        <ArrowRight
                          className="btn-arrow h-3.5 w-3.5"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex min-h-[44px] items-center gap-2 border border-divider px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.15em] text-ink transition-colors hover:border-silver/50 hover:text-white"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-silver" strokeWidth={1.75} aria-hidden="true" />
                            <span>Copied Brief</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-silver" strokeWidth={1.5} aria-hidden="true" />
                            <span>Copy Brief</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setSubmittedBrief(null)}
                        className="min-h-[44px] px-3 text-[11px] font-mono uppercase tracking-[0.2em] text-body transition-colors hover:text-white"
                      >
                        Edit Details
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="stat-title mb-2.5 block text-body">
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Marco Bellini"
                          className="w-full rounded-none border border-hairline bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-body/50 transition-colors focus:border-silver/50 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-restaurant"
                          className="stat-title mb-2.5 block text-body"
                        >
                          Restaurant / Group
                        </label>
                        <input
                          id="contact-restaurant"
                          type="text"
                          required
                          value={restaurantName}
                          onChange={(e) => setRestaurantName(e.target.value)}
                          placeholder="Osteria Vespera"
                          className="w-full rounded-none border border-hairline bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-body/50 transition-colors focus:border-silver/50 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-email" className="stat-title mb-2.5 block text-body">
                          Work Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="owner@restaurant.com"
                          className="w-full rounded-none border border-hairline bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-body/50 transition-colors focus:border-silver/50 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-scope" className="stat-title mb-2.5 block text-body">
                          Primary Focus
                        </label>
                        <select
                          id="contact-scope"
                          value={focus}
                          onChange={(e) => setFocus(e.target.value)}
                          className="w-full rounded-none border border-hairline bg-white/[0.03] px-4 py-3 text-sm text-ink transition-colors focus:border-silver/50 focus:outline-none"
                        >
                          {SERVICE_OPTIONS.map((option) => (
                            <option key={option} value={option} className="bg-bg text-ink">
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-notes" className="stat-title mb-2.5 block text-body">
                        Concept, Location &amp; Goals
                      </label>
                      <textarea
                        id="contact-notes"
                        rows={4}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="City, reservation system (Resy, OpenTable, Tock, SevenRooms), direct ordering needs, or target opening date..."
                        className="w-full rounded-none border border-hairline bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-body/50 transition-colors focus:border-silver/50 focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <button type="submit" className="btn-premium">
                        <span>Prepare Project Brief</span>
                        <ArrowRight
                          className="btn-arrow h-3.5 w-3.5"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                      </button>

                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="text-xs font-mono uppercase tracking-[0.2em] text-body transition-colors hover:text-white"
                      >
                        Or email directly
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Right Column: Structured Studio Meta Box */}
            <div className="border border-hairline p-8">
              <p className="eyebrow mb-6">/// Direct Agency Desk</p>

              <div className="space-y-6">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hairline-t group flex items-start gap-4 pt-6"
                >
                  <span className="icon-chip icon-chip-sm mt-0.5">
                    <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="stat-title">Email</p>
                    <p className="mt-1 text-sm font-light text-body transition-colors group-hover:text-white">
                      {SITE_CONFIG.email}
                    </p>
                  </div>
                </a>

                <a
                  href={SITE_CONFIG.phoneHref}
                  className="hairline-t group flex items-start gap-4 pt-6"
                >
                  <span className="icon-chip icon-chip-sm mt-0.5">
                    <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="stat-title">Direct Line</p>
                    <p className="mt-1 text-sm font-light text-body transition-colors group-hover:text-white">
                      {SITE_CONFIG.phone}
                    </p>
                  </div>
                </a>

                <div className="hairline-t flex items-start gap-4 pt-6">
                  <span className="icon-chip icon-chip-sm mt-0.5">
                    <Clock className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="stat-title">Studio Hours</p>
                    <p className="mt-1 text-sm font-light text-body">{SITE_CONFIG.hours}</p>
                  </div>
                </div>

                <a
                  href={SITE_CONFIG.mainSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hairline-t group flex items-start justify-between gap-4 pt-6"
                >
                  <div className="flex items-start gap-4">
                    <span className="icon-chip icon-chip-sm mt-0.5">
                      <Globe className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="stat-title">Parent Agency</p>
                      <p className="mt-1 text-sm font-light text-body transition-colors group-hover:text-white">
                        ajaxdigitech.com
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 text-body transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
