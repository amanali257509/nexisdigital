"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { portfolioProjects } from "@/lib/data";

const tabs = [
  {
    id: "web",
    label: "Web & Shopify",
    headline: "Built to convert on every screen",
    description:
      "Fast Next.js websites and custom Shopify storefronts engineered for mobile speed, clarity, and higher checkout conversion.",
    calloutTop: { title: "Mobile-First UI", value: "60fps Smooth" },
    calloutBottom: { title: "Core Web Vitals", value: "Optimized" },
    ctaLabel: "Explore Web Services",
    ctaHref: "/services#web-development",
  },
  {
    id: "ai",
    label: "AI Automation",
    headline: "Smart support that never sleeps",
    description:
      "24/7 AI assistants for WhatsApp, Shopify, and email paired with custom n8n workflows that eliminate repetitive manual tasks.",
    calloutTop: { title: "WhatsApp AI", value: "Instant Reply" },
    calloutBottom: { title: "Workflows", value: "n8n & Zapier" },
    ctaLabel: "Explore AI Services",
    ctaHref: "/services#ai-automation",
  },
] as const;

const showcaseSlides = portfolioProjects.filter((p) => p.modalImage || p.image);

export default function StudioShowcaseSection() {
  const [activeId, setActiveId] = useState<"web" | "ai">("web");
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const active = tabs.find((t) => t.id === activeId) ?? tabs[0];
  const currentProject = showcaseSlides[slideIndex] ?? showcaseSlides[0];

  useEffect(() => {
    if (isPaused || showcaseSlides.length === 0) return;

    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % showcaseSlides.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <Section ariaLabel="Interactive studio showcase">
      <div className="nexis-glass relative overflow-hidden rounded-[32px] border-[#C7A34D]/25 bg-gradient-to-br from-[#C7A34D]/15 via-[#0F1410]/90 to-[#0F1410] px-6 py-12 sm:px-12 sm:py-16">
        {/* Top Centered Pill Switcher */}
        <div className="flex justify-center">
          <div className="inline-flex rounded-full border border-[#FFFFFF]/15 bg-[#0F1410]/80 p-1.5 backdrop-blur-xl">
            {tabs.map((tab) => {
              const isActive = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveId(tab.id)}
                  className={`relative rounded-full px-5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? "text-[#0F1410]"
                      : "text-[#FFFFFF]/75 hover:text-[#FFFFFF]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="showcaseTabPill"
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-full bg-[#C7A34D]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Showcase: Headline Left | Phone Project Loop Center | Copy + CTA Right */}
        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left */}
          <div className="text-center lg:col-span-4 lg:text-left">
            <AnimatePresence mode="wait">
              <motion.h2
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="font-heading font-bold text-[#FFFFFF]"
              >
                {active.headline}
              </motion.h2>
            </AnimatePresence>
          </div>

          {/* Center: Phone Frame with Auto-Looping Project Slides */}
          <div
            className="relative flex items-center justify-center lg:col-span-4"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="relative w-[228px] overflow-hidden rounded-[34px] border border-[#C7A34D]/50 bg-[#0F1410] p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
              <div className="mx-auto my-1.5 h-1.5 w-12 rounded-full bg-[#FFFFFF]/20" />

              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[22px] border border-[#FFFFFF]/10 bg-[#0F1410]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentProject.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -18 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={currentProject.modalImage || currentProject.image!}
                      alt={currentProject.title}
                      fill
                      unoptimized
                      className="object-cover object-top"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Bottom glass caption overlay */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F1410] via-[#0F1410]/85 to-transparent p-3 pt-8">
                  <p className="truncate font-heading text-[10px] font-semibold tracking-wider text-[#C7A34D] uppercase">
                    {currentProject.category}
                  </p>
                  <p className="truncate font-heading text-xs font-semibold text-[#FFFFFF]">
                    {currentProject.title}
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Glass Callout Top-Right */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="nexis-glass-dark absolute top-10 -right-2 hidden rounded-2xl px-4 py-3 sm:block lg:-right-6"
            >
              <p className="text-[11px] text-[#FFFFFF]/60">
                {active.calloutTop.title}
              </p>
              <p className="font-heading text-sm font-semibold text-[#C7A34D]">
                {active.calloutTop.value}
              </p>
            </motion.div>

            {/* Floating Glass Callout Bottom-Left */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="nexis-glass-dark absolute bottom-10 -left-2 hidden rounded-2xl px-4 py-3 sm:block lg:-left-6"
            >
              <p className="text-[11px] text-[#FFFFFF]/60">
                {active.calloutBottom.title}
              </p>
              <p className="font-heading text-sm font-semibold text-[#C7A34D]">
                {active.calloutBottom.value}
              </p>
            </motion.div>
          </div>

          {/* Right */}
          <div className="flex flex-col items-center text-center lg:col-span-4 lg:items-start lg:text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-[#FFFFFF]/75">{active.description}</p>
                <div className="mt-7">
                  <Button href={active.ctaHref} variant="primary" size="md">
                    <span>{active.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Section>
  );
}
