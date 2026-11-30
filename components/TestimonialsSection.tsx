"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Section from "@/components/ui/Section";
import Heading from "@/components/ui/Heading";
import { placeholderTestimonials } from "@/lib/data";

/**
 * PLACEHOLDER: Testimonials slider — replace placeholderTestimonials in lib/data.ts with real client quotes.
 */
export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((i) =>
      i === 0 ? placeholderTestimonials.length - 1 : i - 1
    );
  const next = () =>
    setIndex((i) =>
      i === placeholderTestimonials.length - 1 ? 0 : i + 1
    );

  const current = placeholderTestimonials[index];

  return (
    <Section ariaLabel="Client testimonials">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Heading
          label="TESTIMONIALS"
          title="What clients say."
          description="// PLACEHOLDER: Replace with verified client feedback when ready."
        />

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FFFFFF]/15 text-[#FFFFFF]/80 transition-colors hover:border-[#C7A34D] hover:text-[#C7A34D]"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FFFFFF]/15 text-[#FFFFFF]/80 transition-colors hover:border-[#C7A34D] hover:text-[#C7A34D]"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>
      </div>

      <div className="mt-10 rounded-2xl border border-[#FFFFFF]/10 bg-[#0F1410]/80 p-8 sm:p-12">
        <Quote className="h-8 w-8 text-[#C7A34D]/60" strokeWidth={1.4} />
        <div className="mt-6 min-h-[120px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-heading text-xl leading-relaxed font-medium text-[#FFFFFF] sm:text-2xl">
                &ldquo;{current.quote}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <span className="h-[1px] w-6 bg-[#C7A34D]" />
                <span className="font-heading text-sm font-semibold text-[#C7A34D]">
                  {current.author}
                </span>
                <span className="text-sm text-[#FFFFFF]/60">
                  — {current.role}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
