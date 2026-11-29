"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We learn your goals, audience, and requirements on a quick WhatsApp or video call.",
  },
  {
    number: "02",
    title: "Design & Plan",
    description:
      "We map the structure, visual direction, and automation flows before writing code.",
  },
  {
    number: "03",
    title: "Build & Automate",
    description:
      "Our developers, designers, and AI specialists build and test every detail.",
  },
  {
    number: "04",
    title: "Launch & Support",
    description:
      "We deploy your project live, hand over cleanly, and stay available for ongoing support.",
  },
];

export default function HowWeWorkSection() {
  return (
    <section className="py-20">
      <div className="nexis-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <span className="font-heading text-xs font-semibold tracking-[0.2em] text-[#C7A34D] uppercase">
            Our Process
          </span>
          <h2 className="mt-3 font-heading font-bold text-[#FFFFFF]">
            How We Work
          </h2>
          <p className="mt-4 text-[#FFFFFF]/70">
            A clear four-step workflow so you always know what is being built and
            what comes next.
          </p>
        </motion.div>

        <div className="relative mt-12">
          {/* Desktop horizontal connector line */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute top-7 left-0 hidden h-[1px] w-full origin-left bg-gradient-to-r from-[#C7A34D]/60 via-[#C7A34D]/30 to-[#C7A34D]/10 lg:block"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: idx % 2 === 0 ? 22 : -22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="relative rounded-2xl border border-[#C7A34D]/15 bg-[#0F1410]/70 p-6 backdrop-blur-md transition-all duration-300 hover:border-[#C7A34D]/50 hover:shadow-[0_12px_32px_rgba(199,163,77,0.1)]"
              >
                <div className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#C7A34D]/40 bg-[#0F1410] font-heading text-base font-bold text-[#C7A34D] shadow-[0_0_20px_rgba(199,163,77,0.18)]">
                  {step.number}
                </div>
                <h3 className="mt-5 font-heading font-semibold text-[#FFFFFF]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#FFFFFF]/70">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
