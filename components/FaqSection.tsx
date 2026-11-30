"use client";

import { useState } from "react";
import Section from "@/components/ui/Section";
import Heading from "@/components/ui/Heading";
import Reveal from "@/components/ui/Reveal";
import FAQItem from "@/components/ui/FAQItem";
import { homeFaqs } from "@/lib/data";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="faq">
      <Heading
        label="FAQ"
        title="Common questions."
        description="Straight answers before we start."
        align="center"
      />

      <div className="mx-auto mt-12 max-w-3xl space-y-4">
        {homeFaqs.map((faq, idx) => (
          <Reveal key={faq.id} delay={idx * 0.05} y={14}>
            <FAQItem
              id={faq.id}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === idx}
              onToggle={() =>
                setOpenIndex((prev) => (prev === idx ? null : idx))
              }
            />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
