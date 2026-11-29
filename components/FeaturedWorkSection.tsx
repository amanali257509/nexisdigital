"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

interface ProjectItem {
  title: string;
  category: string;
  description: string;
  gradientClass: string;
  // Swap with image path later, e.g. "/projects/snug-n-play.jpg"
  image?: string;
}

const projects: ProjectItem[] = [
  {
    title: "Snug N' Play",
    category: "E-Commerce • Shopify",
    description:
      "Warm, conversion-focused Shopify storefront designed for effortless browsing and smooth mobile checkout.",
    gradientClass:
      "from-[#C7A34D]/25 via-[#0F1410] to-[#C7A34D]/10",
  },
  {
    title: "Metro Group of Industries",
    category: "Corporate Website • WordPress",
    description:
      "Structured multi-division corporate presence built on WordPress with clear service hierarchy and fast loading.",
    gradientClass:
      "from-[#0F1410] via-[#C7A34D]/20 to-[#0F1410]",
  },
  {
    title: "Urban Arc Properties",
    category: "Real Estate • 3D House Tour",
    description:
      "Modern property showcase featuring interactive 3D house tours and direct buyer inquiry flows.",
    gradientClass:
      "from-[#C7A34D]/20 via-[#0F1410] to-[#FFFFFF]/10",
  },
];

export default function FeaturedWorkSection() {
  return (
    <section id="featured-work" className="py-20">
      <div className="nexis-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="font-heading text-xs font-semibold tracking-[0.2em] text-[#C7A34D] uppercase">
              Selected Projects
            </span>
            <h2 className="mt-3 font-heading font-bold text-[#FFFFFF]">
              Featured Work
            </h2>
            <p className="mt-4 text-[#FFFFFF]/70">
              A look at recent websites and stores crafted for brands across
              e-commerce, industry, and real estate.
            </p>
          </div>

          <Link
            href="/portfolio"
            className="btn-shine inline-flex w-fit items-center gap-2 rounded-full border border-[#C7A34D]/70 px-6 py-3 font-heading text-sm font-semibold text-[#C7A34D] transition-all duration-300 hover:border-[#C7A34D] hover:bg-[#C7A34D]/10"
          >
            <span>View all projects</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {projects.map((project, idx) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 24, x: idx === 0 ? -16 : idx === 2 ? 16 : 0 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#C7A34D]/15 bg-[#0F1410]/75 backdrop-blur-md transition-all duration-300 hover:border-[#C7A34D]/60 hover:shadow-[0_14px_38px_rgba(199,163,77,0.14)]"
            >
              {/* Image Placeholder (easy to swap with next/image later) */}
              <div
                className={`relative aspect-[16/10] w-full overflow-hidden border-b border-[#C7A34D]/15 bg-gradient-to-br ${project.gradientClass}`}
              >
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <div className="rounded-xl border border-[#C7A34D]/25 bg-[#0F1410]/60 px-4 py-2 text-center backdrop-blur-sm">
                    <span className="font-heading text-xs font-medium tracking-wider text-[#C7A34D] uppercase">
                      Project Preview
                    </span>
                  </div>
                </div>
                <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#C7A34D]/30 bg-[#0F1410]/75 text-[#C7A34D] opacity-80 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>

              {/* Project Details */}
              <div className="flex flex-1 flex-col p-6">
                <span className="inline-block w-fit rounded-full border border-[#C7A34D]/25 bg-[#C7A34D]/10 px-3 py-1 font-heading text-xs font-medium text-[#C7A34D]">
                  {project.category}
                </span>
                <h3 className="mt-4 font-heading font-semibold text-[#FFFFFF]">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#FFFFFF]/70">
                  {project.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
