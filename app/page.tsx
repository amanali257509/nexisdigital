import type { Metadata } from "next";
import dynamic from "next/dynamic";
import HeroSection from "@/components/HeroSection";
import TechMarquee from "@/components/TechMarquee";

const StudioShowcaseSection = dynamic(
  () => import("@/components/StudioShowcaseSection")
);
const ServicesSection = dynamic(() => import("@/components/ServicesSection"));
const FeaturedWorkSection = dynamic(
  () => import("@/components/FeaturedWorkSection")
);
const WhyNexisSection = dynamic(() => import("@/components/WhyNexisSection"));
const HowWeWorkSection = dynamic(() => import("@/components/HowWeWorkSection"));
const StatsRowSection = dynamic(() => import("@/components/StatsRowSection"));
const TestimonialsSection = dynamic(
  () => import("@/components/TestimonialsSection")
);
const FinalCtaSection = dynamic(() => import("@/components/FinalCtaSection"));
const FaqSection = dynamic(() => import("@/components/FaqSection"));

export const metadata: Metadata = {
  title: "Nexis Digital | Websites, Shopify & AI Automation Agency",
  description:
    "Nexis Digital is a full-service digital agency for websites, Shopify stores, web apps, graphic design, video editing, and AI automation.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TechMarquee />
      <StudioShowcaseSection />
      <ServicesSection />
      <FeaturedWorkSection />
      <WhyNexisSection />
      <HowWeWorkSection />
      <StatsRowSection />
      <TestimonialsSection />
      <FinalCtaSection />
      <FaqSection />
    </>
  );
}
