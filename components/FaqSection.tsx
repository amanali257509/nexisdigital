"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How long does a website take?",
    answer:
      "Timelines depend on scope and features. A standard business website or Shopify store typically moves from discovery to launch within a few weeks, while custom web applications or multi-step AI automations take longer based on complexity.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. While our team is based in Karachi, Pakistan, we collaborate with founders and businesses worldwide across different time zones.",
  },
  {
    question: "Which platforms do you build on?",
    answer:
      "We build custom websites and web apps with Next.js and React, business sites on WordPress, e-commerce stores on Shopify, and automations using n8n, Zapier, and the WhatsApp API.",
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "Yes. After launch we provide a clean handover and remain available on WhatsApp for updates, maintenance, and ongoing support as your business grows.",
  },
  {
    question: "How does payment work?",
    answer:
      "Projects are typically structured around clear milestones — an initial deposit to kick off work, followed by milestone or completion payments once you review and approve the deliverables.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="py-20">
      <div className="nexis-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="font-heading text-xs font-semibold tracking-[0.2em] text-[#C7A34D] uppercase">
            Questions &amp; Answers
          </span>
          <h2 className="mt-3 font-heading font-bold text-[#FFFFFF]">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-[#FFFFFF]/70">
            Quick answers to common questions about working with Nexis Digital.
          </p>
        </motion.div>

        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                  isOpen
                    ? "border-[#C7A34D]/55 bg-[#0F1410]/85"
                    : "border-[#C7A34D]/15 bg-[#0F1410]/65 hover:border-[#C7A34D]/35"
                } backdrop-blur-md`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-heading text-base font-semibold text-[#FFFFFF] transition-colors hover:text-[#C7A34D] sm:text-lg"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#C7A34D] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="border-t border-[#C7A34D]/10 px-6 pt-3 pb-5 text-sm text-[#FFFFFF]/75 sm:text-base">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
