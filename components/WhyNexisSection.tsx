"use client";

import { motion } from "framer-motion";
import { Bot, MessageCircle, Target, Users } from "lucide-react";

const reasons = [
  {
    title: "One team for everything",
    description:
      "Developer, designer, and video editor collaborating seamlessly so you never have to juggle separate freelancers.",
    icon: Users,
  },
  {
    title: "Built to convert",
    description:
      "Every layout, headline, and user flow is structured to turn visitors into inquiries and paying customers.",
    icon: Target,
  },
  {
    title: "AI-powered automation",
    description:
      "Save hours every week with smart WhatsApp, Shopify, and email workflows working around the clock.",
    icon: Bot,
  },
  {
    title: "Clear communication on WhatsApp",
    description:
      "Direct, responsive updates and quick feedback loops right on WhatsApp — no confusing ticket portals.",
    icon: MessageCircle,
  },
];

export default function WhyNexisSection() {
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
            The Nexis Advantage
          </span>
          <h2 className="mt-3 font-heading font-bold text-[#FFFFFF]">
            Why Nexis Digital
          </h2>
          <p className="mt-4 text-[#FFFFFF]/70">
            Focused execution, clean design, and modern automation built around
            how real businesses grow.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="group flex items-start gap-5 rounded-2xl border border-[#C7A34D]/15 bg-[#0F1410]/70 p-6 backdrop-blur-md transition-all duration-300 hover:border-[#C7A34D]/55 hover:shadow-[0_12px_32px_rgba(199,163,77,0.12)]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#C7A34D]/25 bg-[#C7A34D]/10 text-[#C7A34D] transition-colors duration-300 group-hover:bg-[#C7A34D] group-hover:text-[#0F1410]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-[#FFFFFF]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#FFFFFF]/70">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
