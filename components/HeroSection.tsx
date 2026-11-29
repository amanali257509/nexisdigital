"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bot, Globe, ShoppingBag, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/site";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20">
      {/* Subtle dark readability backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0F1410]/40 via-transparent to-[#0F1410]/60"
      />

      <div className="nexis-container relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Copy & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#C7A34D]/25 bg-[#C7A34D]/10 px-4 py-1.5 text-xs font-medium tracking-wide text-[#C7A34D] sm:text-sm"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>{siteConfig.tagline}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-6 font-heading font-bold text-[#FFFFFF]"
          >
            We Build, Automate &amp;{" "}
            <span className="text-[#C7A34D]">Launch</span> Your Brand Online
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26 }}
            className="mt-6 max-w-2xl text-[#FFFFFF]/75"
          >
            {siteConfig.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <a
              href={siteConfig.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-[#C7A34D] px-7 py-3.5 font-heading text-sm font-semibold text-[#0F1410] transition-all duration-300 hover:bg-[#C7A34D]/90 hover:shadow-[0_0_28px_rgba(199,163,77,0.4)] sm:text-base"
            >
              <span>Start Your Project</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#featured-work"
              className="btn-shine inline-flex items-center justify-center rounded-full border border-[#C7A34D]/70 bg-[#0F1410]/40 px-7 py-3.5 font-heading text-sm font-semibold text-[#C7A34D] transition-all duration-300 hover:border-[#C7A34D] hover:bg-[#C7A34D]/10 sm:text-base"
            >
              View Our Work
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column: Floating Glass Composition */}
        <div className="relative flex min-h-[340px] items-center justify-center sm:min-h-[400px] lg:col-span-5 lg:min-h-[440px]">
          {/* Decorative thin geometric lines */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: [0, 6, 0], scale: [1, 1.03, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute h-64 w-64 rounded-full border border-[#C7A34D]/15 sm:h-80 sm:w-80"
          />
          <motion.div
            aria-hidden="true"
            animate={{ rotate: [0, -8, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute h-48 w-48 rotate-12 rounded-3xl border border-[#C7A34D]/20 sm:h-60 sm:w-60"
          />

          {/* Small glowing gold dots */}
          <motion.span
            aria-hidden="true"
            animate={{ y: [-10, 10, -10], x: [-5, 5, -5] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute top-8 left-10 h-2.5 w-2.5 rounded-full bg-[#C7A34D] shadow-[0_0_14px_rgba(199,163,77,0.85)]"
          />
          <motion.span
            aria-hidden="true"
            animate={{ y: [12, -12, 12], x: [6, -6, 6] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute right-8 bottom-12 h-2 w-2 rounded-full bg-[#C7A34D]/80 shadow-[0_0_12px_rgba(199,163,77,0.7)]"
          />
          <motion.span
            aria-hidden="true"
            animate={{ y: [-8, 12, -8] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute top-1/2 right-4 h-1.5 w-1.5 rounded-full bg-[#FFFFFF]/60"
          />

          {/* Card 1: Website */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: [0, -12, 0], x: [0, 6, 0] }}
            transition={{
              opacity: { duration: 0.6, delay: 0.2 },
              y: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
              x: { duration: 7, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute top-6 left-2 z-20 flex w-48 items-center gap-3.5 rounded-2xl border border-[#C7A34D]/25 bg-[#0F1410]/75 p-4 shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-md sm:left-6 sm:w-56"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#C7A34D]/30 bg-[#C7A34D]/15 text-[#C7A34D]">
              <Globe className="h-5 w-5" />
            </div>
            <div>
              <p className="font-heading text-sm font-semibold text-[#FFFFFF]">
                Website
              </p>
              <p className="text-xs text-[#FFFFFF]/65">Custom &amp; Fast</p>
            </div>
          </motion.div>

          {/* Card 2: Shopify */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: [0, 14, 0], x: [0, -8, 0] }}
            transition={{
              opacity: { duration: 0.6, delay: 0.35 },
              y: { duration: 6.5, repeat: Infinity, ease: "easeInOut" },
              x: { duration: 8, repeat: Infinity, ease: "easeInOut" },
            }}
            className="relative z-30 flex w-52 items-center gap-3.5 rounded-2xl border border-[#C7A34D]/35 bg-[#0F1410]/85 p-4 shadow-[0_16px_42px_rgba(0,0,0,0.55)] backdrop-blur-md sm:w-60"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C7A34D] text-[#0F1410]">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <p className="font-heading text-sm font-semibold text-[#FFFFFF]">
                Shopify
              </p>
              <p className="text-xs text-[#FFFFFF]/70">High-Converting Stores</p>
            </div>
          </motion.div>

          {/* Card 3: AI Automation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: [0, -10, 0], x: [0, -6, 0] }}
            transition={{
              opacity: { duration: 0.6, delay: 0.5 },
              y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
              x: { duration: 7.5, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute right-2 bottom-6 z-20 flex w-52 items-center gap-3.5 rounded-2xl border border-[#C7A34D]/25 bg-[#0F1410]/75 p-4 shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-md sm:right-6 sm:w-60"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#C7A34D]/30 bg-[#C7A34D]/15 text-[#C7A34D]">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <p className="font-heading text-sm font-semibold text-[#FFFFFF]">
                AI Automation
              </p>
              <p className="text-xs text-[#FFFFFF]/65">24/7 Smart Workflows</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
