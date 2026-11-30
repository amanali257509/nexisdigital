import Marquee from "@/components/ui/Marquee";

const tools = [
  "Shopify",
  "WordPress",
  "React",
  "Next.js",
  "n8n",
  "Zapier",
  "Meta Ads",
  "Figma",
];

export default function TechMarquee() {
  return (
    <section aria-label="Platforms and tools" className="py-20">
      <Marquee items={tools} label="STACK & PLATFORMS" />
    </section>
  );
}
