"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Check, Copy, Mail, Phone } from "lucide-react";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SITE_CONFIG } from "@/data/restaurants";

const CALL_TIME_SLOTS = [
  "Morning (9:00 AM – 12:00 PM)",
  "Afternoon (12:00 PM – 4:00 PM)",
  "Evening (4:00 PM – 7:00 PM)",
  "Flexible / Anytime",
];

export function ContactSection({
  preselectedFocus,
}: {
  preselectedFocus?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [restaurantName, setRestaurantName] = useState("");
  const [location, setLocation] = useState("");
  const [preferredTime, setPreferredTime] = useState(CALL_TIME_SLOTS[1]);
  const [notes, setNotes] = useState("");
  const [submittedBrief, setSubmittedBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preselectedFocus) return;
    setNotes((prev) => {
      const refNote = `Topic: ${preselectedFocus}`;
      return prev.includes(refNote) ? prev : prev ? `${refNote}\n${prev}` : refNote;
    });
  }, [preselectedFocus]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formatted = [
      `Call Request — ${restaurantName.trim()}`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Location: ${location.trim()}`,
      `Preferred Call Time: ${preferredTime}`,
      notes.trim() ? `Notes:\n${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");

    setSubmittedBrief(formatted);
    setCopied(false);
  };

  const mailtoHref = submittedBrief
    ? `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
        `Call Request — ${restaurantName || "Restaurant Website"}`,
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
              <p className="eyebrow mb-4">/// Request A Call</p>
              <h2 className="section-title text-ink">
                Schedule a quick call for your restaurant.
              </h2>
              <p className="intro mt-5">
                Share your location and preferred time — we&apos;ll reach out directly to
                discuss your restaurant&apos;s website.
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
                      <p className="stat-title text-white">Call Request Ready</p>
                      <p className="mt-1 text-sm font-light text-body">
                        Send directly to {SITE_CONFIG.email} or copy your details below.
                      </p>
                    </div>
                  </div>

                  <pre className="whitespace-pre-wrap border border-hairline bg-white/[0.02] p-4 font-mono text-xs leading-relaxed text-ink">
                    {submittedBrief}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a href={mailtoHref} className="btn-premium">
                      <span>Send Call Request</span>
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
                          <span>Copy Details</span>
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
                      <label htmlFor="contact-phone" className="stat-title mb-2 block text-body">
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 234-5678"
                        className="w-full rounded-none border border-hairline bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-body/50 transition-colors focus:border-silver/50 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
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

                    <div>
                      <label htmlFor="contact-location" className="stat-title mb-2 block text-body">
                        Location / City
                      </label>
                      <input
                        id="contact-location"
                        type="text"
                        required
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="Austin, TX"
                        className="w-full rounded-none border border-hairline bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-body/50 transition-colors focus:border-silver/50 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-time" className="stat-title mb-2 block text-body">
                      Preferred Call Time
                    </label>
                    <select
                      id="contact-time"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full rounded-none border border-hairline bg-white/[0.03] px-4 py-3 text-sm text-ink transition-colors focus:border-silver/50 focus:outline-none"
                    >
                      {CALL_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot} className="bg-bg text-ink">
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-notes" className="stat-title mb-2 block text-body">
                      Notes (Optional)
                    </label>
                    <textarea
                      id="contact-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Timezone or anything you'd like us to review before calling..."
                      className="w-full rounded-none border border-hairline bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-body/50 transition-colors focus:border-silver/50 focus:outline-none"
                    />
                  </div>

                  <button type="submit" className="btn-premium">
                    <span>Request a Call</span>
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
