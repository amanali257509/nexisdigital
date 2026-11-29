"use client";

import { motion } from "framer-motion";

const techItems = [
  "WordPress",
  "Shopify",
  "Next.js",
  "React",
  "n8n",
  "Zapier",
  "WhatsApp API",
  "Figma",
  "Meta Ads",
];

export default function TechMarquee() {
  return (
    <section aria-label="Technologies and platforms" className="py-20">
      <div className="nexis-container">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mb-6 text-center font-heading text-xs font-medium tracking-[0.2em] text-[#C7A34D] uppercase"
        >
          Platforms &amp; Tools We Build With
        </motion.p>
      </div>

      <div className="relative overflow-hidden border-y border-[#C7A34D]/15 bg-[#0F1410]/60 py-6 backdrop-blur-sm">
        {/* Edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0F1410] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0F1410] to-transparent sm:w-28"
        />

        <div className="animate-marquee items-center">
          {[...techItems, ...techItems].map((tool, index) => (
            <div
              key={`${tool}-${index}`}
              className="mx-6 flex items-center gap-3 sm:mx-10"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#C7A34D]/70"
              />
              <span className="font-heading text-base font-semibold tracking-wide text-[#FFFFFF]/80 transition-colors hover:text-[#C7A34D] sm:text-lg">
                {tool}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
