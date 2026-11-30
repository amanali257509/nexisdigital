"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  number?: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

/**
 * Editorial service card with thin gold border hover glow.
 */
export default function ServiceCard({
  number,
  title,
  description,
  icon: Icon,
}: ServiceCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col justify-between rounded-2xl border border-[#FFFFFF]/10 bg-[#0F1410]/75 p-6 transition-all duration-300 hover:border-[#C7A34D]/55 hover:shadow-[0_14px_34px_rgba(199,163,77,0.1)]"
    >
      <div>
        <div className="flex items-center justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C7A34D]/30 bg-[#C7A34D]/10 text-[#C7A34D] transition-colors duration-300 group-hover:bg-[#C7A34D] group-hover:text-[#0F1410]">
            <Icon className="h-5 w-5" strokeWidth={1.6} />
          </div>
          {number && (
            <span className="font-heading text-xs font-semibold tracking-widest text-[#FFFFFF]/40">
              {number}
            </span>
          )}
        </div>

        <h3 className="mt-5 font-heading font-semibold text-[#FFFFFF]">
          {title}
        </h3>
        <p className="mt-2.5 text-sm text-[#FFFFFF]/70">{description}</p>
      </div>
    </motion.article>
  );
}
