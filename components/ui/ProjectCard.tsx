"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export interface ProjectData {
  id: string;
  title: string;
  category: "Websites" | "Shopify" | "Web Apps";
  categoryLabel: string;
  summary: string;
  problem: string;
  solution: string;
  tools: string[];
  result: string;
  // PLACEHOLDER: Add real screenshot path later, e.g. "/projects/snug.jpg"
  image?: string;
}

interface ProjectCardProps {
  project: ProjectData;
  onSelect?: (project: ProjectData) => void;
  tall?: boolean;
}

/**
 * Editorial project card with subtle browser-frame mockup, hover zoom, and "View Case Study" label.
 */
export default function ProjectCard({
  project,
  onSelect,
  tall = false,
}: ProjectCardProps) {
  return (
    <motion.article
      layout
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onSelect?.(project)}
      role={onSelect ? "button" : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onKeyDown={(e) => {
        if (onSelect && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-[#FFFFFF]/10 bg-[#0F1410]/80 transition-all duration-300 hover:border-[#C7A34D]/60 hover:shadow-[0_16px_42px_rgba(199,163,77,0.12)] ${
        onSelect ? "cursor-pointer" : ""
      }`}
    >
      {/* Visual Mockup Frame with Hover Zoom */}
      <div
        className={`relative w-full overflow-hidden border-b border-[#FFFFFF]/10 bg-[#0F1410] ${
          tall ? "aspect-[16/11]" : "aspect-[16/10]"
        }`}
      >
        <div className="flex h-full w-full items-center justify-center p-6 transition-transform duration-500 ease-out group-hover:scale-105">
          {/* Minimal CSS Browser Frame Placeholder */}
          <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#C7A34D]/25 bg-gradient-to-br from-[#C7A34D]/15 via-[#0F1410] to-[#0F1410]">
            <div className="flex items-center justify-between border-b border-[#FFFFFF]/10 px-3.5 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#C7A34D]/60" />
                <span className="h-2 w-2 rounded-full bg-[#FFFFFF]/25" />
                <span className="h-2 w-2 rounded-full bg-[#FFFFFF]/25" />
              </div>
              <span className="text-[10px] tracking-wider text-[#FFFFFF]/45 uppercase">
                {project.category}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-4">
              <div className="space-y-2">
                <div className="h-2.5 w-20 rounded-full bg-[#C7A34D]/45" />
                <div className="h-4 w-3/4 rounded bg-[#FFFFFF]/15" />
                <div className="h-2.5 w-1/2 rounded bg-[#FFFFFF]/10" />
              </div>
              <div className="grid grid-cols-3 gap-2 pt-3">
                <div className="h-10 rounded-lg border border-[#FFFFFF]/10 bg-[#FFFFFF]/5" />
                <div className="h-10 rounded-lg border border-[#C7A34D]/20 bg-[#C7A34D]/10" />
                <div className="h-10 rounded-lg border border-[#FFFFFF]/10 bg-[#FFFFFF]/5" />
              </div>
            </div>
          </div>
        </div>

        {/* Hover View Case Study badge */}
        <div className="absolute right-4 bottom-4 flex items-center gap-1.5 rounded-full border border-[#C7A34D]/40 bg-[#0F1410]/90 px-3.5 py-1.5 text-xs font-semibold text-[#C7A34D] opacity-90 backdrop-blur-sm transition-all duration-300 group-hover:bg-[#C7A34D] group-hover:text-[#0F1410] group-hover:opacity-100">
          <span>View Case Study</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <span className="font-heading text-xs font-semibold tracking-[0.16em] text-[#C7A34D] uppercase">
          {project.categoryLabel}
        </span>
        <h3 className="mt-2.5 font-heading font-semibold text-[#FFFFFF] transition-colors group-hover:text-[#C7A34D]">
          {project.title}
        </h3>
        <p className="mt-2 text-sm text-[#FFFFFF]/70">{project.summary}</p>
      </div>
    </motion.article>
  );
}
