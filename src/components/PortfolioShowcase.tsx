"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { CaseStudyModal } from "./CaseStudyModal";
import { RESTAURANT_PROJECTS, type RestaurantProject } from "@/data/restaurants";

export function PortfolioShowcase({
  onSelectProjectConcept,
}: {
  onSelectProjectConcept?: (projectName: string) => void;
}) {
  const [selectedProject, setSelectedProject] = useState<RestaurantProject | null>(null);

  const handleOpenPrev = () => {
    if (!selectedProject) return;
    const idx = RESTAURANT_PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const prevIdx = (idx - 1 + RESTAURANT_PROJECTS.length) % RESTAURANT_PROJECTS.length;
    setSelectedProject(RESTAURANT_PROJECTS[prevIdx]);
  };

  const handleOpenNext = () => {
    if (!selectedProject) return;
    const idx = RESTAURANT_PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const nextIdx = (idx + 1) % RESTAURANT_PROJECTS.length;
    setSelectedProject(RESTAURANT_PROJECTS[nextIdx]);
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
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow mb-4">/// Selected Work</p>
              <h2 className="section-title text-ink">
                Restaurants we&apos;ve launched.
              </h2>
            </div>
            <div className="md:col-span-5">
              <p className="intro">
                Click any restaurant to inspect the full case study, or jump straight
                to the live website.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {RESTAURANT_PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 60}>
              <article className="group flex flex-col border border-hairline bg-bg transition-colors duration-500 hover:border-silver/30">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.name} case study`}
                  className="relative aspect-[16/10] w-full overflow-hidden border-b border-hairline bg-[#080808] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver"
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.02]"
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between gap-6 p-7 md:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="eyebrow">
                        {project.index} /// {project.location}
                      </span>
                      <span className="pillar-caption text-body">{project.category}</span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] text-white md:text-3xl">
                      {project.name}
                    </h3>
                    <p className="mt-2.5 text-sm font-light leading-relaxed text-body">
                      {project.cuisine} — {project.summary}
                    </p>
                  </div>

                  <div className="hairline-t flex items-center justify-between gap-4 pt-5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="nav-link py-1 text-silver hover:text-white"
                    >
                      Case Study
                    </button>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ink transition-colors hover:text-white"
                    >
                      <span>Visit Live</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-silver transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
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
