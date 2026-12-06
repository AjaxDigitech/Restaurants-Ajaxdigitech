"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Check, Copy, Mail, Phone } from "lucide-react";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SITE_CONFIG } from "@/data/restaurants";

export function ContactSection({
  preselectedFocus,
}: {
  preselectedFocus?: string;
}) {
  const [name, setName] = useState("");
  const [restaurantName, setRestaurantName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submittedBrief, setSubmittedBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preselectedFocus) return;
    setNotes((prev) => {
      const refNote = `Focus: ${preselectedFocus}`;
      return prev.includes(refNote) ? prev : prev ? `${refNote}\n${prev}` : refNote;
    });
  }, [preselectedFocus]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formatted = [
      `Restaurant: ${restaurantName.trim()}`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      notes.trim() ? `Notes:\n${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");

    setSubmittedBrief(formatted);
    setCopied(false);
  };

  const mailtoHref = submittedBrief
    ? `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
        `Restaurant Website Inquiry — ${restaurantName || "New Project"}`,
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
    <section id="contact" className="hairline-t py-20 md:py-28">
      <Container size="prose">
        <Reveal>
          <div className="grid gap-14 md:grid-cols-[5fr_7fr] md:items-start">
            <div>
              <p className="eyebrow mb-4">/// Start A Project</p>
              <h2 className="section-title text-ink">
                Ready for your restaurant&apos;s new site?
              </h2>
              <p className="intro mt-5">
                Share your dining concept and goals. We reply within one business day.
              </p>

              <div className="mt-10 space-y-4 text-sm font-light text-body">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-silver" strokeWidth={1.5} aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 text-silver" strokeWidth={1.5} aria-hidden="true" />
                  <span>{SITE_CONFIG.phone}</span>
                </a>
              </div>
            </div>

            <div className="border border-hairline p-6 md:p-8">
              {submittedBrief ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <span className="icon-chip icon-chip-sm">
                      <Check className="h-4 w-4 text-white" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="stat-title text-white">Brief Ready</p>
                      <p className="mt-1 text-sm font-light text-body">
                        Send directly to {SITE_CONFIG.email} or copy below.
                      </p>
                    </div>
                  </div>

                  <pre className="whitespace-pre-wrap border border-hairline bg-white/[0.02] p-4 font-mono text-xs leading-relaxed text-ink">
                    {submittedBrief}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a href={mailtoHref} className="btn-premium">
                      <span>Open Email App</span>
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
                          <span>Copied</span>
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
                      className="min-h-[44px] px-3 font-mono text-[11px] uppercase tracking-[0.2em] text-body transition-colors hover:text-white"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="stat-title mb-2 block text-body">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-none border border-hairline bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-body/50 transition-colors focus:border-silver/50 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-restaurant"
                        className="stat-title mb-2 block text-body"
                      >
                        Restaurant Name
                      </label>
                      <input
                        id="contact-restaurant"
                        type="text"
                        required
                        value={restaurantName}
                        onChange={(e) => setRestaurantName(e.target.value)}
                        placeholder="Alder & Rye"
                        className="w-full rounded-none border border-hairline bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-body/50 transition-colors focus:border-silver/50 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="stat-title mb-2 block text-body">
                      Email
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
                    <label htmlFor="contact-notes" className="stat-title mb-2 block text-body">
                      Project Notes
                    </label>
                    <textarea
                      id="contact-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Location, reservation system, direct ordering, or timeline..."
                      className="w-full rounded-none border border-hairline bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-body/50 transition-colors focus:border-silver/50 focus:outline-none"
                    />
                  </div>

                  <button type="submit" className="btn-premium">
                    <span>Send Inquiry</span>
                    <ArrowRight
                      className="btn-arrow h-3.5 w-3.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                  </button>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
