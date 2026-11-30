"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Section from "@/components/ui/Section";
import Heading from "@/components/ui/Heading";

const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We audit your current presence, clarify your goals, and map what will actually move the needle.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "We structure the layout, visual system, and customer flow before any code or automation is written.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Our developers, designers, and automation engineers build, connect, and test across devices.",
  },
  {
    number: "04",
    title: "Launch and Grow",
    description:
      "We deploy cleanly, hand over full access, and stay on hand for creative, updates, and scaling.",
  },
];

export default function HowWeWorkSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <Section id="process">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left Sticky Heading */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Heading
              label="PROCESS"
              title="Four clear steps from brief to launch."
              description="No guesswork or endless meetings. You know what is happening at every stage."
            />
          </div>
        </div>

        {/* Right Animated Vertical Timeline */}
        <div ref={containerRef} className="relative pl-10 lg:col-span-7">
          {/* Background static line */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-3.5 w-[1px] bg-[#FFFFFF]/10"
          />
          {/* Animated gold drawing line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute top-3 bottom-3 left-3.5 w-[2px] origin-top bg-[#C7A34D]"
          />

          <div className="space-y-8">
            {steps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative rounded-2xl border border-[#FFFFFF]/10 bg-[#0F1410]/75 p-6 transition-colors duration-300 hover:border-[#C7A34D]/45"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[33px] flex h-4 w-4 items-center justify-center rounded-full border border-[#C7A34D] bg-[#0F1410]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C7A34D]" />
                </span>

                <span className="font-heading text-xs font-semibold tracking-[0.2em] text-[#C7A34D]">
                  STEP {step.number}
                </span>
                <h3 className="mt-2 font-heading font-semibold text-[#FFFFFF]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[#FFFFFF]/70 sm:text-base">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
