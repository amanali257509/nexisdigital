import type { Metadata } from "next";
import PortfolioGrid from "@/components/PortfolioGrid";
import FinalCtaSection from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore websites, Shopify stores, and web applications built by Nexis Digital.",
};

export default function PortfolioPage() {
  return (
    <>
      <PortfolioGrid />
      <FinalCtaSection />
    </>
  );
}
