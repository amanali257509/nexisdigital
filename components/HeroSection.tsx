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

        {/* Right: Floating Browser & Phone Mockups with Reels */}
        <div className="relative flex min-h-[360px] items-center justify-center sm:min-h-[420px] lg:col-span-5 lg:min-h-[450px]">
          {/* Soft gold glass glow behind mockups */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-full bg-[#C7A34D]/15 blur-3xl"
          />
          {/* Browser Frame Mockup (Hello Reel) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: [0, -10, 0] }}
            transition={{
              opacity: { duration: 0.7, delay: 0.25 },
              y: { duration: 7, repeat: Infinity, ease: "easeInOut" },
            }}
            className="nexis-glass-dark relative z-10 w-full max-w-[400px] overflow-hidden rounded-3xl"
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

            {/* Browser Video Screen */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0F1410]">
              <video
                src="/videos/hello-reel.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-label="Nexis Digital Hello showcase reel"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>

          {/* Phone Frame Mockup (Nexis Reel 2 Pendulum) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: [0, 12, 0] }}
            transition={{
              opacity: { duration: 0.7, delay: 0.4 },
              y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute right-0 -bottom-2 z-20 w-[144px] overflow-hidden rounded-[26px] border border-[#C7A34D]/45 bg-[#0F1410]/95 p-2 shadow-[0_20px_50px_rgba(0,0,0,0.75)] backdrop-blur-md sm:right-2 sm:w-[158px]"
          >
            {/* Speaker notch */}
            <div className="mx-auto my-1.5 h-1.5 w-10 rounded-full bg-[#FFFFFF]/20" />
            <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[18px] border border-[#FFFFFF]/10 bg-[#0F1410]">
              <video
                src="/videos/pendulum-reel.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-label="Nexis Digital Pendulum mobile reel"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
