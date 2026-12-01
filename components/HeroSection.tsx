"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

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
    <section className="relative flex min-h-[calc(100svh-76px)] items-center overflow-hidden py-20">
      {/* Full-bleed atmospheric background video (Hello Reel) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <video
          src="/videos/hello-reel.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="h-full w-full object-cover opacity-35"
        />
        {/* Dark green glass vignette for crisp contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(15,20,16,0.55) 0%, rgba(15,20,16,0.92) 75%, #0F1410 100%)",
          }}
        />
      </div>

      {/* Centered Editorial Copy (matching reference hero composition) */}
      <div className="nexis-container relative z-10 flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-full border border-[#C7A34D]/30 bg-[#0F1410]/60 px-4 py-1.5 font-heading text-xs font-semibold tracking-[0.24em] text-[#C7A34D] uppercase backdrop-blur-md"
        >
          DIGITAL AGENCY
        </motion.p>

        {/* Word-by-word masked slide-up reveal */}
        <h1 className="mt-6 max-w-4xl font-heading font-bold text-[#FFFFFF]">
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

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-6 max-w-2xl text-[#FFFFFF]/75"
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
          className="mt-9 flex flex-col items-center gap-4 sm:flex-row"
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
    </section>
  );
}
