"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Section from "@/components/ui/Section";
import Heading from "@/components/ui/Heading";
import Button from "@/components/ui/Button";

const servicesList = [
  {
    num: "01",
    title: "Web Development",
    description:
      "Fast, custom business websites engineered for clarity, SEO, and conversions.",
    href: "/services#web-development",
  },
  {
    num: "02",
    title: "Shopify Stores",
    description:
      "Tailored e-commerce storefronts built for smooth mobile browsing and checkout.",
    href: "/services#shopify-stores",
  },
  {
    num: "03",
    title: "Web Apps",
    description:
      "Scalable Next.js and React applications for dashboards, portals, and SaaS tools.",
    href: "/services#web-applications",
  },
  {
    num: "04",
    title: "Graphic Design",
    description:
      "Clean brand identities, social creatives, and marketing collateral with consistency.",
    href: "/services#graphic-design",
  },
  {
    num: "05",
    title: "Video Editing",
    description:
      "Short-form reels, product ads, and brand edits paced to hold attention.",
    href: "/services#video-editing",
  },
  {
    num: "06",
    title: "AI Automation",
    description:
      "Custom n8n and Zapier workflows connecting your CRM, forms, and internal tools.",
    href: "/services#ai-automation",
  },
  {
    num: "07",
    title: "AI Support",
    description:
      "24/7 AI assistants for WhatsApp, Shopify customer care, and email triage.",
    href: "/services#ai-support",
  },
];

export default function ServicesSection() {
  return (
    <Section id="services">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Heading
          label="SERVICES"
          title="Seven disciplines, one cohesive team."
          description="Every capability needed to launch, present, and automate your business without juggling separate agencies."
        />
        <Button href="/services" variant="outline" size="sm" className="w-fit">
          Explore All Services
        </Button>
      </div>

      {/* Editorial Numbered List Layout */}
      <div className="mt-12 divide-y divide-[#FFFFFF]/10 border-y border-[#FFFFFF]/10">
        {servicesList.map((item, idx) => (
          <motion.div
            key={item.num}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: idx * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Link
              href={item.href}
              className="group grid grid-cols-1 items-center gap-3 py-6 transition-colors duration-300 hover:bg-[#C7A34D]/[0.04] md:grid-cols-12 md:gap-6 md:px-4"
            >
              <div className="flex items-center gap-5 md:col-span-5">
                <span className="font-heading text-sm font-semibold tracking-widest text-[#C7A34D]">
                  {item.num}
                </span>
                <h3 className="font-heading font-semibold text-[#FFFFFF] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-[#C7A34D]">
                  {item.title}
                </h3>
              </div>

              <p className="text-sm text-[#FFFFFF]/65 transition-colors duration-300 group-hover:text-[#FFFFFF]/90 md:col-span-6">
                {item.description}
              </p>

              <div className="flex justify-end md:col-span-1">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFFFFF]/15 text-[#FFFFFF]/70 transition-all duration-300 group-hover:border-[#C7A34D] group-hover:bg-[#C7A34D] group-hover:text-[#0F1410]">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
