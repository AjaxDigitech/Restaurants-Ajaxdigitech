"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Monitor,
  Smartphone,
  X,
} from "lucide-react";
import type { RestaurantProject } from "@/data/restaurants";

interface CaseStudyModalProps {
  project: RestaurantProject | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onRequestSimilar: (projectName: string) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onPrev,
  onNext,
  onRequestSimilar,
}: CaseStudyModalProps) {
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [screenTab, setScreenTab] = useState<"hero" | "highlights">("hero");

  useEffect(() => {
    setViewport("desktop");
    setScreenTab("hero");
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8"
    >
      <div
        className="absolute inset-0 bg-black/85 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex max-h-[92vh] w-full max-w-[1220px] flex-col overflow-hidden border border-silver/20 bg-bg">
        {/* Top Modal Header */}
        <div className="hairline-b flex items-center justify-between px-5 py-4 md:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="eyebrow">
              {project.index} /// {project.category}
            </span>
            <span className="hidden text-xs font-mono uppercase tracking-[0.2em] text-body sm:inline">
              • {project.location}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous restaurant project"
              className="inline-flex h-11 w-11 items-center justify-center border border-hairline text-body transition-colors hover:border-silver/40 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next restaurant project"
              className="inline-flex h-11 w-11 items-center justify-center border border-hairline text-body transition-colors hover:border-silver/40 hover:text-white"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="ml-1 inline-flex h-11 w-11 items-center justify-center border border-hairline text-body transition-colors hover:border-silver/40 hover:text-white"
            >
              <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Modal Body */}
        <div className="grid overflow-y-auto lg:grid-cols-12">
          {/* Left Interactive Website Preview & Metrics */}
          <div className="hairline-b flex flex-col justify-between gap-6 p-5 md:p-8 lg:col-span-7 lg:border-r lg:border-b-0 lg:border-hairline">
            <div>
              {/* Preview Controls */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1 border border-hairline p-1">
                  <button
                    type="button"
                    onClick={() => setScreenTab("hero")}
                    className={`px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                      screenTab === "hero"
                        ? "bg-white/[0.08] text-white"
                        : "text-body hover:text-white"
                    }`}
                  >
                    Flagship Hero
                  </button>
                  <button
                    type="button"
                    onClick={() => setScreenTab("highlights")}
                    className={`px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                      screenTab === "highlights"
                        ? "bg-white/[0.08] text-white"
                        : "text-body hover:text-white"
                    }`}
                  >
                    Guest Flows
                  </button>
                </div>

                <div className="flex items-center gap-1 border border-hairline p-1">
                  <button
                    type="button"
                    onClick={() => setViewport("desktop")}
                    aria-label="Desktop preview mode"
                    aria-pressed={viewport === "desktop"}
                    className={`inline-flex h-9 w-9 items-center justify-center transition-colors ${
                      viewport === "desktop"
                        ? "bg-white/[0.08] text-white"
                        : "text-body hover:text-white"
                    }`}
                  >
                    <Monitor className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport("mobile")}
                    aria-label="Mobile preview mode"
                    aria-pressed={viewport === "mobile"}
                    className={`inline-flex h-9 w-9 items-center justify-center transition-colors ${
                      viewport === "mobile"
                        ? "bg-white/[0.08] text-white"
                        : "text-body hover:text-white"
                    }`}
                  >
                    <Smartphone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Architectural Browser Frame */}
              <div className="flex justify-center border border-hairline bg-[#030303] p-3 md:p-5">
                <div
                  className={`w-full border border-divider bg-bg transition-all duration-300 ${
                    viewport === "mobile" ? "max-w-[340px]" : "max-w-full"
                  }`}
                >
                  {/* Simulated Browser Chrome */}
                  <div className="hairline-b flex items-center justify-between px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 bg-silver/50" />
                      <span className="h-1.5 w-1.5 bg-silver/30" />
                      <span className="h-1.5 w-1.5 bg-silver/20" />
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.12em] text-body">
                      {project.id}.com
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-silver">
                      {project.year}
                    </span>
                  </div>

                  {/* Simulated Website Viewport */}
                  <div className="relative min-h-[300px] overflow-hidden md:min-h-[340px]">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="absolute inset-0 h-full w-full object-cover opacity-45"
                    />
                    <div className="case-card-scrim absolute inset-0" />

                    <div className="relative z-10 flex h-full min-h-[300px] flex-col justify-between p-5 md:min-h-[340px] md:p-7">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-white">
                          {project.name}
                        </span>
                        <span className="border border-silver/30 bg-bg/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-silver">
                          {screenTab === "hero" ? "Live Concept" : "UX Spec"}
                        </span>
                      </div>

                      {screenTab === "hero" ? (
                        <div className="mt-8 space-y-4">
                          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-silver">
                            {project.previewMockup.eyebrow}
                          </p>
                          <h4
                            className={`font-display font-bold leading-tight tracking-[-0.02em] text-white ${
                              viewport === "mobile" ? "text-xl" : "text-2xl md:text-3xl"
                            }`}
                          >
                            {project.previewMockup.headline}
                          </h4>
                          <p className="max-w-md text-xs font-light leading-relaxed text-ink/85 md:text-sm">
                            {project.previewMockup.subline}
                          </p>
                          <div className="flex flex-wrap items-center gap-3 pt-1">
                            <span className="btn-premium pointer-events-none">
                              <span>{project.previewMockup.primaryAction}</span>
                              <ArrowRight className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                            </span>
                            <span className="border border-silver/30 bg-bg/75 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.15em] text-ink">
                              {project.previewMockup.secondaryAction}
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="mt-6 grid gap-3 bg-bg/85 p-4 backdrop-blur-sm">
                          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-silver">
                            /// Engineered Hospitality Journeys
                          </p>
                          {project.previewMockup.highlights.map((item) => (
                            <div
                              key={item.label}
                              className="hairline-t flex flex-col gap-1 pt-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                            >
                              <span className="font-display text-xs font-bold uppercase tracking-[0.08em] text-white">
                                {item.label}
                              </span>
                              <span className="text-xs font-light text-body">{item.detail}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Impact Metrics Grid */}
            <div className="grid grid-cols-1 border border-hairline sm:grid-cols-3">
              {project.metrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`flex flex-col gap-1.5 p-4 ${
                    idx > 0 ? "border-t border-hairline sm:border-t-0 sm:border-l" : ""
                  }`}
                >
                  <span className="font-display text-2xl font-bold tracking-[-0.02em] text-white">
                    {metric.value}
                  </span>
                  <span className="stat-caption">{metric.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Architectural Narrative */}
          <div className="flex flex-col justify-between gap-8 p-5 md:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <h3
                  id="case-study-modal-title"
                  className="font-display text-2xl font-bold tracking-[-0.02em] text-white md:text-3xl"
                >
                  {project.name}
                </h3>
                <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.2em] text-silver">
                  {project.cuisine}
                </p>
              </div>

              <div className="hairline-t pt-5">
                <p className="stat-title mb-2">The Challenge</p>
                <p className="text-sm font-light leading-relaxed text-body">
                  {project.challenge}
                </p>
              </div>

              <div className="hairline-t pt-5">
                <p className="stat-title mb-2">Our Solution</p>
                <p className="text-sm font-light leading-relaxed text-body">
                  {project.solution}
                </p>
              </div>

              <div className="hairline-t pt-5">
                <p className="stat-title mb-3">Key Deliverables</p>
                <ul className="space-y-2.5">
                  {project.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-light text-ink"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-silver"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="hairline-t pt-5">
                <p className="stat-title mb-3">Stack &amp; Integrations</p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="pillar-caption border border-hairline px-3 py-1 text-silver"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="hairline-t flex flex-wrap items-center gap-3 pt-6">
              <button
                type="button"
                onClick={() => onRequestSimilar(project.name)}
                className="btn-premium"
              >
                <span>Build Similar For Your Restaurant</span>
                <ArrowRight className="btn-arrow h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
              </button>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-divider px-5 py-3 text-[10px] font-bold uppercase tracking-[0.15em] text-ink transition-colors hover:border-silver/50 hover:text-white"
                >
                  <span>Visit Live Site</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
