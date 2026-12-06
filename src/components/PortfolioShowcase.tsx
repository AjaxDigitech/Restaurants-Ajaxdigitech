"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { CaseStudyModal } from "./CaseStudyModal";
import {
  PORTFOLIO_CATEGORIES,
  RESTAURANT_PROJECTS,
  type RestaurantCategory,
  type RestaurantProject,
} from "@/data/restaurants";

function getCardColSpan(index: number, total: number): string {
  if (index === total - 1 && total % 2 === 1) {
    return "md:col-span-12";
  }
  const rowIndex = Math.floor(index / 2);
  const isEvenRow = rowIndex % 2 === 0;
  if (isEvenRow) {
    return index % 2 === 0 ? "md:col-span-7" : "md:col-span-5";
  }
  return index % 2 === 0 ? "md:col-span-5" : "md:col-span-7";
}

export function PortfolioShowcase({
  onSelectProjectConcept,
}: {
  onSelectProjectConcept?: (projectName: string) => void;
}) {
  const [activeCategory, setActiveCategory] = useState<RestaurantCategory>("All");
  const [selectedProject, setSelectedProject] = useState<RestaurantProject | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? RESTAURANT_PROJECTS
      : RESTAURANT_PROJECTS.filter((item) => item.category === activeCategory);

  const handleOpenPrev = () => {
    if (!selectedProject) return;
    const idx = filteredProjects.findIndex((p) => p.id === selectedProject.id);
    const prevIdx = (idx - 1 + filteredProjects.length) % filteredProjects.length;
    setSelectedProject(filteredProjects[prevIdx]);
  };

  const handleOpenNext = () => {
    if (!selectedProject) return;
    const idx = filteredProjects.findIndex((p) => p.id === selectedProject.id);
    const nextIdx = (idx + 1) % filteredProjects.length;
    setSelectedProject(filteredProjects[nextIdx]);
  };

  const handleRequestSimilar = (projectName: string) => {
    setSelectedProject(null);
    onSelectProjectConcept?.(projectName);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="portfolio" className="hairline-t py-20 md:py-32">
      <Container size="wide">
        <Reveal>
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow mb-4">/// Selected Restaurant Work</p>
              <h2 className="section-title text-ink">
                Culinary flagships built to fill tables.
              </h2>
            </div>
            <div className="md:col-span-5">
              <p className="intro">
                Every website in this archive is engineered exclusively for restaurants, hospitality
                groups, and dining rooms — pairing editorial restraint with measurable reservation
                and ordering conversion.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Sharp Architectural Category Filter Bar */}
        <Reveal delay={80}>
          <div
            className="mt-12 flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter restaurant projects by category"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const count =
                category === "All"
                  ? RESTAURANT_PROJECTS.length
                  : RESTAURANT_PROJECTS.filter((p) => p.category === category).length;
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[44px] border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors ${
                    isActive
                      ? "border-silver/50 bg-white/[0.05] text-white"
                      : "border-hairline bg-transparent text-body hover:border-silver/30 hover:text-white"
                  }`}
                >
                  <span>{category}</span>
                  <span className="ml-2 text-silver">
                    {String(count).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Asymmetric 12-Column Restaurant Showcase Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-12">
          {filteredProjects.map((project, idx) => {
            const colSpanClass = getCardColSpan(idx, filteredProjects.length);
            const isFullWidth = colSpanClass === "md:col-span-12";

            return (
              <article
                key={project.id}
                className={`${colSpanClass} group relative overflow-hidden border border-hairline bg-bg transition-colors duration-500 hover:border-silver/30`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.name} website case study`}
                  className={`relative flex w-full flex-col justify-between p-8 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver ${
                    isFullWidth ? "min-h-[380px] md:min-h-[440px]" : "min-h-[340px] md:min-h-[410px]"
                  }`}
                >
                  {/* Background Screenshot + Spec Case Study Scrim */}
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="absolute inset-0 h-full w-full object-cover object-top opacity-45 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105 group-hover:opacity-70"
                    />
                  ) : (
                    <div className="case-card-fallback absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  )}
                  <div className="case-card-scrim absolute inset-0" aria-hidden="true" />

                  {/* Top Metadata Bar */}
                  <div className="relative z-10 flex w-full items-start justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="eyebrow">
                        {project.index} /// {project.category}
                      </span>
                      <span className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-body sm:inline">
                        • {project.location}
                      </span>
                    </div>

                    <span className="icon-chip icon-chip-sm shrink-0">
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  {/* Bottom Content & Impact */}
                  <div className="relative z-10 mt-20 flex flex-col gap-5 md:mt-28">
                    <div className={isFullWidth ? "max-w-3xl" : "max-w-xl"}>
                      <p className="pillar-caption mb-2 text-silver">{project.cuisine}</p>
                      <h3
                        className={`font-display font-bold tracking-[-0.02em] text-white ${
                          isFullWidth ? "text-3xl md:text-4xl" : "text-2xl md:text-3xl"
                        }`}
                      >
                        {project.name}
                      </h3>
                      <p className="mt-3 text-sm font-light leading-relaxed text-body">
                        {project.summary}
                      </p>
                    </div>

                    <div className="hairline-t flex flex-wrap items-center justify-between gap-4 pt-4">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="pillar-caption border border-hairline bg-bg/70 px-3 py-1 text-silver"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {project.metrics[0] && (
                        <div className="flex items-baseline gap-2">
                          <span className="font-display text-base font-bold text-white">
                            {project.metrics[0].value}
                          </span>
                          <span className="stat-caption">{project.metrics[0].label}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </Container>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrev={handleOpenPrev}
        onNext={handleOpenNext}
        onRequestSimilar={handleRequestSimilar}
      />
    </section>
  );
}
