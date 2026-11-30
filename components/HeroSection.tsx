"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

// PLACEHOLDER: Replace headline and subheading copy as needed
const headlineWords = [
  "We",
  "build",
  "brands",
  "that",
  "look",
  "sharp",
  "and",
  "sell",
  "hard.",
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20">
      <div className="nexis-container relative z-10 grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
        {/* Left: Editorial Copy */}
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-xs font-semibold tracking-[0.24em] text-[#C7A34D] uppercase"
          >
            DIGITAL AGENCY
          </motion.p>

          {/* Word-by-word masked slide-up reveal */}
          <h1 className="mt-5 font-heading font-bold text-[#FFFFFF]">
            {headlineWords.map((word, idx) => {
              const isAccent = word === "sharp" || word === "hard.";
              return (
                <span
                  key={`${word}-${idx}`}
                  className="mr-[0.26em] inline-block overflow-hidden align-bottom"
                >
                  <motion.span
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.06 * idx,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`inline-block ${
                      isAccent ? "text-[#C7A34D]" : "text-[#FFFFFF]"
                    }`}
                  >
                    {word}
                  </motion.span>
                </span>
              );
            })}
          </h1>

          {/* PLACEHOLDER: One-line subheading */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 max-w-xl text-[#FFFFFF]/70"
          >
            Websites, Shopify stores, creative production, and AI automation —
            crafted by one focused team from idea to launch.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.68,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Button href="/contact" variant="primary" size="md">
              <span>Get a Free Audit</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Button>
            <Button href="/portfolio" variant="outline" size="md">
              View Portfolio
            </Button>
          </motion.div>
        </div>

        {/* Right: Floating Browser & Phone CSS/SVG Mockups */}
        <div className="relative flex min-h-[340px] items-center justify-center sm:min-h-[400px] lg:col-span-5 lg:min-h-[430px]">
          {/* Browser Frame Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: [0, -10, 0] }}
            transition={{
              opacity: { duration: 0.7, delay: 0.25 },
              y: { duration: 7, repeat: Infinity, ease: "easeInOut" },
            }}
            className="relative z-10 w-full max-w-[360px] overflow-hidden rounded-2xl border border-[#FFFFFF]/15 bg-[#0F1410]/90 shadow-[0_24px_60px_rgba(0,0,0,0.6)] backdrop-blur-md"
          >
            {/* Browser Chrome */}
            <div className="flex items-center justify-between border-b border-[#FFFFFF]/10 px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#C7A34D]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FFFFFF]/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FFFFFF]/25" />
              </div>
              <div className="rounded-full border border-[#FFFFFF]/10 px-3 py-0.5 text-[10px] tracking-wider text-[#FFFFFF]/55">
                nexisdigital.agency
              </div>
              <span className="w-6" />
            </div>

            {/* Browser Screen Content */}
            <div className="space-y-4 p-5">
              <div className="flex items-center justify-between">
                <div className="h-2.5 w-20 rounded-full bg-[#C7A34D]/60" />
                <div className="h-6 w-16 rounded-full border border-[#C7A34D]/40 bg-[#C7A34D]/10" />
              </div>
              <div className="space-y-2 pt-2">
                <div className="h-5 w-4/5 rounded bg-[#FFFFFF]/15" />
                <div className="h-5 w-3/5 rounded bg-[#FFFFFF]/10" />
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="h-20 rounded-xl border border-[#C7A34D]/25 bg-[#C7A34D]/10 p-3">
                  <div className="h-2 w-10 rounded-full bg-[#C7A34D]/60" />
                  <div className="mt-3 h-3 w-16 rounded bg-[#FFFFFF]/20" />
                </div>
                <div className="h-20 rounded-xl border border-[#FFFFFF]/10 bg-[#FFFFFF]/5 p-3">
                  <div className="h-2 w-10 rounded-full bg-[#FFFFFF]/30" />
                  <div className="mt-3 h-3 w-16 rounded bg-[#FFFFFF]/15" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Phone Frame Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: [0, 12, 0] }}
            transition={{
              opacity: { duration: 0.7, delay: 0.4 },
              y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute right-0 -bottom-2 z-20 w-[148px] overflow-hidden rounded-[26px] border border-[#C7A34D]/40 bg-[#0F1410]/95 p-3 shadow-[0_20px_50px_rgba(0,0,0,0.75)] backdrop-blur-md sm:right-2"
          >
            {/* Speaker notch */}
            <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-[#FFFFFF]/20" />
            <div className="space-y-2.5">
              <div className="h-2 w-12 rounded-full bg-[#C7A34D]/70" />
              <div className="h-16 rounded-xl border border-[#C7A34D]/25 bg-[#C7A34D]/10 p-2.5">
                <div className="h-2 w-10 rounded bg-[#FFFFFF]/30" />
                <div className="mt-2 h-2 w-14 rounded bg-[#C7A34D]/60" />
              </div>
              <div className="h-10 rounded-xl border border-[#FFFFFF]/10 bg-[#FFFFFF]/5" />
              <div className="h-7 rounded-full bg-[#C7A34D]" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
