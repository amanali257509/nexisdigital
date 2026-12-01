"use client";

import { motion } from "framer-motion";
import { Gauge, MessageSquare, Target, Users } from "lucide-react";
import Section from "@/components/ui/Section";
import Heading from "@/components/ui/Heading";

const bentoTiles = [
  {
    title: "Built for speed",
    description:
      "Clean Next.js and Shopify codebases with fast load times, lean assets, and zero bloated plugins.",
    icon: Gauge,
    span: "lg:col-span-7",
    accentBg: true,
  },
  {
    title: "Conversion focus",
    description:
      "Clear hierarchy, direct copy, and friction-free inquiry paths designed to turn visitors into customers.",
    icon: Target,
    span: "lg:col-span-5",
    accentBg: false,
  },
  {
    title: "One team",
    description:
      "Developer, designer, video editor, and AI specialist working in sync under one roof.",
    icon: Users,
    span: "lg:col-span-5",
    accentBg: false,
  },
  {
    title: "Clear communication",
    description:
      "Direct updates on WhatsApp, realistic timelines, and transparent milestones from kickoff to launch.",
    icon: MessageSquare,
    span: "lg:col-span-7",
    accentBg: true,
  },
];

export default function WhyNexisSection() {
  return (
    <Section>
      <Heading
        label="WHY NEXIS"
        title="Built like a studio, not a factory."
        description="Practical engineering, sharp design, and direct communication — without agency fluff."
      />

      {/* Asymmetric Bento Grid */}
      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {bentoTiles.map((tile, idx) => {
          const Icon = tile.icon;
          return (
            <motion.div
              key={tile.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              className={`${tile.span} nexis-glass nexis-glass-hover group flex flex-col justify-between rounded-3xl p-8 ${
                tile.accentBg
                  ? "bg-gradient-to-br from-[#C7A34D]/[0.12] via-[#0F1410]/70 to-[#0F1410]/80"
                  : ""
              }`}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C7A34D]/35 bg-[#C7A34D]/10 text-[#C7A34D] transition-colors duration-300 group-hover:bg-[#C7A34D] group-hover:text-[#0F1410]">
                <Icon className="h-5 w-5" strokeWidth={1.6} />
              </div>

              <div className="mt-8">
                <h3 className="font-heading font-semibold text-[#FFFFFF]">
                  {tile.title}
                </h3>
                <p className="mt-2.5 max-w-lg text-sm text-[#FFFFFF]/70 sm:text-base">
                  {tile.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
