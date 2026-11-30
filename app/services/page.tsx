import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import Section from "@/components/ui/Section";
import Heading from "@/components/ui/Heading";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import FinalCtaSection from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web development, Shopify stores, web applications, graphic design, video editing, AI automation, and AI support by Nexis Digital.",
};

interface ServiceDetail {
  id: string;
  num: string;
  title: string;
  description: string;
  deliverables: string[];
  bestFor: string;
  tools: string[];
  visualTag: string;
}

const servicesDetail: ServiceDetail[] = [
  {
    id: "web-development",
    num: "01",
    title: "Web Development",
    description:
      "Fast, responsive websites engineered from scratch or WordPress with clean typography, strong SEO structure, and clear conversion paths.",
    deliverables: [
      "Custom mobile-first responsive layout",
      "Technical SEO setup, metadata, and sitemap",
      "Speed optimization for Core Web Vitals",
      "WhatsApp, form, and analytics integration",
      "Clean handover and editing guide",
    ],
    bestFor: "Service businesses, agencies, real estate, and B2B companies.",
    tools: ["Next.js", "React", "WordPress", "Tailwind CSS", "Figma"],
    visualTag: "WEB ARCHITECTURE",
  },
  {
    id: "shopify-stores",
    num: "02",
    title: "Shopify Store Development",
    description:
      "Conversion-ready Shopify storefronts tailored to your brand identity, built for smooth product discovery and fast mobile checkout.",
    deliverables: [
      "Custom theme setup and branded section styling",
      "Collection architecture and smart filtering",
      "Product page optimization with clear trust cues",
      "Cart drawer upsells and payment gateway setup",
      "Essential apps configured without slowing the store",
    ],
    bestFor: "D2C brands, apparel labels, and growing online retailers.",
    tools: ["Shopify", "Liquid", "Figma", "Meta Ads"],
    visualTag: "E-COMMERCE",
  },
  {
    id: "web-applications",
    num: "03",
    title: "Web Applications",
    description:
      "Custom React and Next.js web applications built for client portals, internal dashboards, booking systems, and SaaS products.",
    deliverables: [
      "Scalable frontend architecture in TypeScript",
      "Role-based dashboards and user flows",
      "API integrations and webhook connections",
      "Responsive data tables and interactive forms",
      "Deployment-ready production build",
    ],
    bestFor: "Startups, SaaS founders, and teams replacing spreadsheets.",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    visualTag: "CUSTOM SOFTWARE",
  },
  {
    id: "graphic-design",
    num: "04",
    title: "Graphic Design",
    description:
      "Consistent visual systems, social media creatives, ad graphics, and brand assets that make your business look unmistakable.",
    deliverables: [
      "Social media post and carousel templates",
      "Ad creatives sized for Meta and display",
      "Brand style guides (type, palette, usage)",
      "Pitch decks and digital brochures",
      "Print-ready and web-optimized exports",
    ],
    bestFor: "Brands launching campaigns or refreshing their visual identity.",
    tools: ["Figma", "Illustrator", "Photoshop"],
    visualTag: "VISUAL IDENTITY",
  },
  {
    id: "video-editing",
    num: "05",
    title: "Video Editing",
    description:
      "Sharp short-form reels, product ads, and brand edits paced to hook viewers in the first three seconds.",
    deliverables: [
      "Reels, TikToks, and YouTube Shorts editing",
      "Direct-response product ad variations",
      "Clean captions, pacing, and sound design",
      "Motion graphics and branded title cards",
      "Multi-aspect exports (9:16, 1:1, 16:9)",
    ],
    bestFor: "E-commerce brands, creators, and paid social campaigns.",
    tools: ["Premiere Pro", "After Effects", "CapCut Pro"],
    visualTag: "MOTION & ADS",
  },
  {
    id: "ai-automation",
    num: "06",
    title: "AI Automation",
    description:
      "Custom automated workflows that connect your website forms, CRM, spreadsheets, and messaging so repetitive manual work disappears.",
    deliverables: [
      "Lead capture to CRM & WhatsApp notifications",
      "Custom n8n and Zapier multi-step workflows",
      "Automated invoice, booking, or onboarding flows",
      "AI-assisted data classification and routing",
      "Error alerts and workflow documentation",
    ],
    bestFor: "Teams spending hours daily on manual copy-paste tasks.",
    tools: ["n8n", "Zapier", "OpenAI API", "Webhooks"],
    visualTag: "WORKFLOWS",
  },
  {
    id: "ai-support",
    num: "07",
    title: "AI Support (WhatsApp, Shopify, Email)",
    description:
      "Round-the-clock AI customer support trained on your catalog, policies, and FAQs — answering customers in seconds across channels.",
    deliverables: [
      "AI WhatsApp assistant for FAQs and lead qualification",
      "AI Shopify support for order status and product help",
      "AI email triage and branded draft responses",
      "Clean human handoff when complex help is needed",
      "Tone and guardrail tuning for your brand voice",
    ],
    bestFor: "Online stores and service teams handling high inquiry volume.",
    tools: ["WhatsApp API", "Shopify", "n8n", "AI Agents"],
    visualTag: "24/7 SUPPORT",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Intro Hero */}
      <Section>
        <div className="max-w-3xl">
          <Reveal y={16}>
            <span className="font-heading text-xs font-semibold tracking-[0.22em] text-[#C7A34D] uppercase">
              SERVICES
            </span>
          </Reveal>
          <Reveal delay={0.08} y={20}>
            <h1 className="mt-4 font-heading font-bold text-[#FFFFFF]">
              Design, code, creative, and{" "}
              <span className="text-[#C7A34D]">AI automation</span> under one
              roof.
            </h1>
          </Reveal>
          <Reveal delay={0.16} y={20}>
            <p className="mt-6 max-w-2xl text-[#FFFFFF]/70">
              Every service is structured around clear deliverables, direct
              communication, and practical business outcomes.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Alternating Left/Right Service Sections */}
      {servicesDetail.map((service, idx) => {
        const isReversed = idx % 2 === 1;
        return (
          <Section
            key={service.id}
            id={service.id}
            className="border-t border-[#FFFFFF]/10"
          >
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              {/* Text Column */}
              <div
                className={`lg:col-span-6 ${
                  isReversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <Reveal x={isReversed ? 20 : -20} y={12}>
                  <span className="font-heading text-xs font-semibold tracking-[0.22em] text-[#C7A34D] uppercase">
                    SERVICE {service.num}
                  </span>
                  <h2 className="mt-3 font-heading font-bold text-[#FFFFFF]">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-[#FFFFFF]/70">
                    {service.description}
                  </p>

                  {/* Deliverables */}
                  <ul className="mt-6 space-y-2.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-[#FFFFFF]/80 sm:text-base"
                      >
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-[#C7A34D]"
                          strokeWidth={2}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Best For & Tools */}
                  <div className="mt-6 border-t border-[#FFFFFF]/10 pt-5 text-sm">
                    <p className="text-[#FFFFFF]/85">
                      <span className="font-semibold text-[#C7A34D]">
                        Best for:{" "}
                      </span>
                      {service.bestFor}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {service.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-[#FFFFFF]/15 bg-[#FFFFFF]/5 px-3 py-1 text-xs font-medium text-[#FFFFFF]/80"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </div>

              {/* Abstract Architectural Mockup Column */}
              <div
                className={`lg:col-span-6 ${
                  isReversed ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <Reveal x={isReversed ? -20 : 20} y={12}>
                  <div className="relative overflow-hidden rounded-2xl border border-[#FFFFFF]/10 bg-[#0F1410]/85 p-6 sm:p-8">
                    <div className="flex items-center justify-between border-b border-[#FFFFFF]/10 pb-4">
                      <span className="font-heading text-xs font-semibold tracking-[0.2em] text-[#C7A34D]">
                        {service.visualTag}
                      </span>
                      <span className="font-heading text-xs text-[#FFFFFF]/40">
                        {service.num} / 07
                      </span>
                    </div>

                    {/* Clean Wireframe / Abstract Visual */}
                    <div className="mt-6 space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl border border-[#C7A34D]/35 bg-[#C7A34D]/15" />
                        <div className="flex-1 space-y-2">
                          <div className="h-3 w-2/3 rounded bg-[#FFFFFF]/15" />
                          <div className="h-2.5 w-1/3 rounded bg-[#C7A34D]/45" />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-3 pt-2">
                        <div className="h-24 rounded-xl border border-[#FFFFFF]/10 bg-[#FFFFFF]/[0.03]" />
                        <div className="h-24 rounded-xl border border-[#C7A34D]/25 bg-[#C7A34D]/[0.08]" />
                        <div className="h-24 rounded-xl border border-[#FFFFFF]/10 bg-[#FFFFFF]/[0.03]" />
                      </div>

                      <div className="flex items-center justify-between rounded-xl border border-[#FFFFFF]/10 bg-[#FFFFFF]/[0.02] px-4 py-3">
                        <div className="h-2.5 w-32 rounded bg-[#FFFFFF]/15" />
                        <div className="h-6 w-20 rounded-full bg-[#C7A34D]/80" />
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </Section>
        );
      })}

      {/* Process Recap */}
      <Section className="border-t border-[#FFFFFF]/10">
        <Heading
          label="HOW IT RUNS"
          title="Simple, predictable delivery."
          description="Every service follows the same four-stage studio workflow."
        />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { step: "01", name: "Discover", note: "Align on goals & scope" },
            { step: "02", name: "Design", note: "Approve layout & flow" },
            { step: "03", name: "Build", note: "Code, edit & automate" },
            { step: "04", name: "Launch", note: "Deploy, test & support" },
          ].map((item, i) => (
            <Reveal key={item.step} delay={i * 0.06}>
              <div className="rounded-2xl border border-[#FFFFFF]/10 bg-[#0F1410]/70 p-6">
                <span className="font-heading text-xs font-semibold tracking-widest text-[#C7A34D]">
                  {item.step}
                </span>
                <h3 className="mt-2 font-heading font-semibold text-[#FFFFFF]">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-sm text-[#FFFFFF]/65">{item.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10">
          <Button href="/portfolio" variant="outline" size="md">
            <span>See Our Work</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Button>
        </div>
      </Section>

      <FinalCtaSection />
    </>
  );
}
