import dynamic from "next/dynamic";
import HeroSection from "@/components/HeroSection";
import TechMarquee from "@/components/TechMarquee";

const ServicesSection = dynamic(() => import("@/components/ServicesSection"));
const HowWeWorkSection = dynamic(() => import("@/components/HowWeWorkSection"));
const FeaturedWorkSection = dynamic(
  () => import("@/components/FeaturedWorkSection")
);
const WhyNexisSection = dynamic(() => import("@/components/WhyNexisSection"));
const FaqSection = dynamic(() => import("@/components/FaqSection"));
const FinalCtaSection = dynamic(() => import("@/components/FinalCtaSection"));

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TechMarquee />
      <ServicesSection />
      <HowWeWorkSection />
      <FeaturedWorkSection />
      <WhyNexisSection />
      <FaqSection />

      {/*
      <section id="testimonials" className="py-20">
        <div className="nexis-container">
          <span className="font-heading text-xs font-semibold tracking-[0.2em] text-[#C7A34D] uppercase">
            Client Feedback
          </span>
          <h2 className="mt-3 font-heading font-bold text-[#FFFFFF]">
            Testimonials
          </h2>
          <p className="mt-4 text-[#FFFFFF]/70">
            Verified client reviews will be added here.
          </p>
        </div>
      </section>
      */}

      <FinalCtaSection />
    </>
  );
}
