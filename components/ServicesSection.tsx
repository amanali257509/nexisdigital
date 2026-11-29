"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Code2,
  Film,
  Globe,
  Mail,
  MessageSquare,
  Palette,
  ShoppingBag,
  Workflow,
  type LucideIcon,
} from "lucide-react";

interface ServiceItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

interface ServiceGroup {
  groupTitle: string;
  items: ServiceItem[];
}

const serviceGroups: ServiceGroup[] = [
  {
    groupTitle: "Design & Development",
    items: [
      {
        title: "Website Development",
        description:
          "Fast, responsive business websites crafted for credibility, SEO, and conversions.",
        icon: Globe,
      },
      {
        title: "Shopify Store Development",
        description:
          "Custom-branded e-commerce stores built for smooth checkout and higher sales.",
        icon: ShoppingBag,
      },
      {
        title: "Web Applications",
        description:
          "Scalable React and Next.js web apps tailored to your product or internal workflow.",
        icon: Code2,
      },
    ],
  },
  {
    groupTitle: "Creative",
    items: [
      {
        title: "Graphic Design",
        description:
          "Clean brand visuals, social media creatives, and marketing assets that stand out.",
        icon: Palette,
      },
      {
        title: "Video Editing",
        description:
          "Engaging reels, product ads, and brand edits paced to capture attention.",
        icon: Film,
      },
    ],
  },
  {
    groupTitle: "AI Automation",
    items: [
      {
        title: "AI Automation",
        description:
          "Custom workflows connecting your CRM, forms, and tools so repetitive tasks run automatically.",
        icon: Workflow,
      },
      {
        title: "AI WhatsApp Support",
        description:
          "Smart WhatsApp assistants that answer FAQs, qualify leads, and book calls 24/7.",
        icon: MessageSquare,
      },
      {
        title: "AI Shopify Support",
        description:
          "Automated order tracking, product recommendations, and instant store customer care.",
        icon: Bot,
      },
      {
        title: "AI Email Support",
        description:
          "Intelligent inbox triage and branded draft replies to keep response times fast.",
        icon: Mail,
      },
    ],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20">
      <div className="nexis-container">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <span className="font-heading text-xs font-semibold tracking-[0.2em] text-[#C7A34D] uppercase">
            What We Do
          </span>
          <h2 className="mt-3 font-heading font-bold text-[#FFFFFF]">
            Full-Service Digital &amp; AI Solutions
          </h2>
          <p className="mt-4 text-[#FFFFFF]/70">
            Everything your brand needs to launch, look sharp, and automate daily
            operations — handled under one roof.
          </p>
        </motion.div>

        {/* Service Groups */}
        <div className="mt-12 space-y-12">
          {serviceGroups.map((group) => (
            <div key={group.groupTitle}>
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45 }}
                className="mb-6 flex items-center gap-3"
              >
                <span className="h-[2px] w-6 bg-[#C7A34D]" />
                <h3 className="font-heading text-lg font-semibold text-[#C7A34D]">
                  {group.groupTitle}
                </h3>
              </motion.div>

              <div
                className={`grid grid-cols-1 gap-6 ${
                  group.items.length === 2
                    ? "md:grid-cols-2"
                    : group.items.length === 4
                    ? "md:grid-cols-2 lg:grid-cols-4"
                    : "md:grid-cols-3"
                }`}
              >
                {group.items.map((service, idx) => {
                  const Icon = service.icon;
                  const fromX = idx % 2 === 0 ? -18 : 18;
                  return (
                    <motion.article
                      key={service.title}
                      initial={{ opacity: 0, x: fromX, y: 16 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.5,
                        delay: idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={{ y: -6, rotate: idx % 2 === 0 ? 0.5 : -0.5 }}
                      className="group relative flex flex-col rounded-2xl border border-[#C7A34D]/15 bg-[#0F1410]/70 p-6 backdrop-blur-md transition-all duration-300 hover:border-[#C7A34D]/60 hover:shadow-[0_12px_36px_rgba(199,163,77,0.12)]"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#C7A34D]/25 bg-[#C7A34D]/10 text-[#C7A34D] transition-colors duration-300 group-hover:bg-[#C7A34D] group-hover:text-[#0F1410]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-5 font-heading font-semibold text-[#FFFFFF]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#FFFFFF]/70">
                        {service.description}
                      </p>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mt-12 flex justify-start sm:justify-center"
        >
          <Link
            href="/services"
            className="btn-shine inline-flex items-center gap-2 rounded-full border border-[#C7A34D]/70 px-7 py-3.5 font-heading text-sm font-semibold text-[#C7A34D] transition-all duration-300 hover:border-[#C7A34D] hover:bg-[#C7A34D]/10"
          >
            <span>View all services</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
