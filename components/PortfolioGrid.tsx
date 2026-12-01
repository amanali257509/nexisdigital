"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import Section from "@/components/ui/Section";
import ProjectCard, { type ProjectData } from "@/components/ui/ProjectCard";
import Button from "@/components/ui/Button";
import { portfolioProjects } from "@/lib/data";

const filters = ["All", "Websites", "Shopify", "Web Apps"] as const;
type FilterType = (typeof filters)[number];

export default function PortfolioGrid() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(
    null
  );

  const filteredProjects =
    activeFilter === "All"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === activeFilter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <>
      <Section>
        {/* Hero & Filter Tabs */}
        <div className="max-w-3xl">
          <span className="font-heading text-xs font-semibold tracking-[0.22em] text-[#C7A34D] uppercase">
            PORTFOLIO
          </span>
          <h1 className="mt-4 font-heading font-bold text-[#FFFFFF]">
            Selected work across{" "}
            <span className="text-[#C7A34D]">web, Shopify &amp; apps.</span>
          </h1>
          <p className="mt-5 text-[#FFFFFF]/70">
            {/* PLACEHOLDER: Replace with final portfolio intro */}
            Click any project to inspect the problem, solution, tools used, and
            outcome.
          </p>
        </div>

        {/* Animated Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-10 flex flex-wrap gap-2.5"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                  isActive
                    ? "text-[#0F1410]"
                    : "border border-[#FFFFFF]/15 text-[#FFFFFF]/75 hover:border-[#C7A34D]/50 hover:text-[#FFFFFF]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="portfolioFilterPill"
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-full bg-[#C7A34D]"
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </div>

        {/* Filtered Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard
                  project={project}
                  onSelect={(p) => setSelectedProject(p)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Section>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1410]/85 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#C7A34D]/35 bg-[#0F1410] p-6 shadow-2xl sm:p-10"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study modal"
                className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#FFFFFF]/15 text-[#FFFFFF]/80 transition-colors hover:border-[#C7A34D] hover:text-[#C7A34D]"
              >
                <X className="h-5 w-5" />
              </button>

              <span className="font-heading text-xs font-semibold tracking-[0.2em] text-[#C7A34D] uppercase">
                {selectedProject.categoryLabel}
              </span>
              <h2
                id="modal-project-title"
                className="mt-2 pr-10 font-heading text-2xl font-bold text-[#FFFFFF] sm:text-3xl"
              >
                {selectedProject.title}
              </h2>

              {/* Real Project Preview Frame (native 1:1 resolution, no upscaling/pixelation) */}
              {(selectedProject.modalImage || selectedProject.image) && (
                <div className="relative mt-6 max-h-[380px] w-full overflow-y-auto rounded-2xl border border-[#C7A34D]/25 bg-[#0F1410] p-4">
                  <Image
                    src={selectedProject.modalImage || selectedProject.image!}
                    alt={`${selectedProject.title} full preview`}
                    width={1200}
                    height={900}
                    unoptimized
                    className="mx-auto h-auto w-auto max-w-full rounded-lg object-contain"
                  />
                </div>
              )}

              <div className="mt-6 space-y-5 text-sm sm:text-base">
                <div>
                  <h3 className="font-heading text-sm font-semibold tracking-wider text-[#C7A34D] uppercase">
                    Problem
                  </h3>
                  <p className="mt-1.5 text-[#FFFFFF]/75">
                    {selectedProject.problem}
                  </p>
                </div>

                <div>
                  <h3 className="font-heading text-sm font-semibold tracking-wider text-[#C7A34D] uppercase">
                    Solution
                  </h3>
                  <p className="mt-1.5 text-[#FFFFFF]/75">
                    {selectedProject.solution}
                  </p>
                </div>

                <div>
                  <h3 className="font-heading text-sm font-semibold tracking-wider text-[#C7A34D] uppercase">
                    Result
                  </h3>
                  <p className="mt-1.5 text-[#FFFFFF]/75">
                    {selectedProject.result}
                  </p>
                </div>

                <div>
                  <h3 className="font-heading text-sm font-semibold tracking-wider text-[#C7A34D] uppercase">
                    Tools Used
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selectedProject.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-[#FFFFFF]/15 bg-[#FFFFFF]/5 px-3 py-1 text-xs font-medium text-[#FFFFFF]/85"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-[#FFFFFF]/10 pt-6">
                <Button href="/contact" variant="primary" size="md">
                  <span>Start a Similar Project</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
