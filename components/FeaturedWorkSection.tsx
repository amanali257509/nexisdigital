"use client";

import Link from "next/link";
import Section from "@/components/ui/Section";
import Heading from "@/components/ui/Heading";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import ProjectCard from "@/components/ui/ProjectCard";
import { portfolioProjects } from "@/lib/data";

export default function FeaturedWorkSection() {
  const featured = portfolioProjects.slice(0, 3);

  return (
    <Section id="featured-work">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Heading
          label="WORK"
          title="Selected projects."
          description="Recent websites, Shopify stores, and web platforms built for clarity, speed, and conversion."
        />
        <Button href="/portfolio" variant="outline" size="sm" className="w-fit">
          View All Work
        </Button>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {featured.map((project, idx) => (
          <Reveal key={project.id} delay={idx * 0.08} y={24}>
            <Link href="/portfolio" className="block h-full">
              <ProjectCard project={project} tall />
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
