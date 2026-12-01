"use client";

import Image from "next/image";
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
  image?: string;
  modalImage?: string;
  imageFit?: "cover" | "contain";
}

interface ProjectCardProps {
  project: ProjectData;
  onSelect?: (project: ProjectData) => void;
  tall?: boolean;
}

/**
 * Editorial project card with real project screenshot, hover zoom, and "View Case Study" label.
 */
export default function ProjectCard({
  project,
  onSelect,
  tall = false,
}: ProjectCardProps) {
  const isContain = project.imageFit === "contain";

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
      className={`nexis-glass nexis-glass-hover group flex h-full flex-col overflow-hidden rounded-3xl ${
        onSelect ? "cursor-pointer" : ""
      }`}
    >
      {/* Visual Preview Frame with Hover Zoom */}
      <div
        className={`relative w-full overflow-hidden border-b border-[#FFFFFF]/10 bg-[#0F1410] ${
          tall ? "aspect-[16/11]" : "aspect-[16/10]"
        }`}
      >
        {project.image ? (
          isContain ? (
            <div className="flex h-full w-full items-center justify-center p-4">
              <Image
                src={project.image}
                alt={`${project.title} preview`}
                width={382}
                height={348}
                unoptimized
                className="h-auto max-h-full w-auto max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          ) : (
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          )
        ) : (
          <div className="flex h-full w-full items-center justify-center p-6">
            <span className="text-xs tracking-wider text-[#FFFFFF]/40 uppercase">
              {project.category}
            </span>
          </div>
        )}

        {/* Subtle bottom gradient for badge readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0F1410]/85 to-transparent"
        />

        {/* Hover View Case Study badge */}
        <div className="absolute right-4 bottom-4 flex items-center gap-1.5 rounded-full border border-[#C7A34D]/40 bg-[#0F1410]/90 px-3.5 py-1.5 text-xs font-semibold text-[#C7A34D] opacity-95 backdrop-blur-sm transition-all duration-300 group-hover:bg-[#C7A34D] group-hover:text-[#0F1410]">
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
