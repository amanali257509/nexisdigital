import type { Metadata } from "next";
import { ArrowRight, User } from "lucide-react";
import Section from "@/components/ui/Section";
import Heading from "@/components/ui/Heading";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import StatsRowSection from "@/components/StatsRowSection";
import { teamMembers } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the Nexis Digital team — developers, designers, video editors, and AI automation specialists building brands from idea to launch.",
};

const values = [
  {
    num: "01",
    title: "Clarity over noise",
    text: "// PLACEHOLDER: We keep designs clean, copy direct, and user journeys obvious so visitors know what to do next.",
  },
  {
    num: "02",
    title: "Crafted, not templated",
    text: "// PLACEHOLDER: Every layout is shaped around your brand and audience instead of forcing you into a generic preset.",
  },
  {
    num: "03",
    title: "Speed with standards",
    text: "// PLACEHOLDER: We ship quickly without cutting corners on mobile responsiveness, accessibility, or code quality.",
  },
  {
    num: "04",
    title: "Automation where it counts",
    text: "// PLACEHOLDER: Repetitive customer inquiries and manual data entry should run automatically in the background.",
  },
];

const workingPrinciples = [
  {
    title: "Direct access to the builders",
    detail:
      "You talk directly with the people designing and building your project on WhatsApp — no layers of account managers.",
  },
  {
    title: "Weekly visible progress",
    detail:
      "We share staging links and short walkthroughs as milestones land, so feedback happens early and quickly.",
  },
  {
    title: "Everything connected",
    detail:
      "Because web, creative, and AI live in one team, your ads, landing pages, and WhatsApp follow-ups work together.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <Section>
        <div className="max-w-3xl">
          <Reveal y={16}>
            <span className="font-heading text-xs font-semibold tracking-[0.22em] text-[#C7A34D] uppercase">
              ABOUT US
            </span>
          </Reveal>
          <Reveal delay={0.08} y={20}>
            {/* PLACEHOLDER: Large statement */}
            <h1 className="mt-4 font-heading font-bold text-[#FFFFFF]">
              One focused studio for{" "}
              <span className="text-[#C7A34D]">brands that want to move.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16} y={20}>
            {/* PLACEHOLDER: Short agency story */}
            <p className="mt-6 max-w-2xl text-[#FFFFFF]/70">
              Nexis Digital started with a simple observation: businesses waste
              months coordinating separate freelancers for websites, design,
              video, and automation. We brought those disciplines into one
              tight-knit team.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Mission & Values — Editorial Layout */}
      <Section className="border-t border-[#FFFFFF]/10">
        <Heading
          label="MISSION & VALUES"
          title="How we think about the work."
          description="// PLACEHOLDER: Core principles guiding every project."
        />

        <div className="mt-12 divide-y divide-[#FFFFFF]/10 border-y border-[#FFFFFF]/10">
          {values.map((val, idx) => (
            <Reveal key={val.num} delay={idx * 0.06} y={14}>
              <div className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-center">
                <div className="flex items-center gap-5 md:col-span-5">
                  <span className="font-heading text-sm font-semibold tracking-widest text-[#C7A34D]">
                    {val.num}
                  </span>
                  <h3 className="font-heading font-semibold text-[#FFFFFF]">
                    {val.title}
                  </h3>
                </div>
                <p className="text-sm text-[#FFFFFF]/70 sm:text-base md:col-span-7">
                  {val.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* How We Work — Sticky Left Heading + Scrolling Right Content */}
      <Section className="border-t border-[#FFFFFF]/10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Heading
                label="HOW WE WORK"
                title="Built for momentum."
                description="Practical collaboration from the first message to post-launch support."
              />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            {workingPrinciples.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.08} y={18}>
                <div className="rounded-2xl border border-[#FFFFFF]/10 bg-[#0F1410]/75 p-7 transition-colors hover:border-[#C7A34D]/45">
                  <h3 className="font-heading font-semibold text-[#FFFFFF]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#FFFFFF]/70 sm:text-base">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Team Section */}
      <Section className="border-t border-[#FFFFFF]/10">
        <Heading
          label="THE TEAM"
          title="Small by design. Senior in execution."
          description="// PLACEHOLDER: Replace names and portraits with your team."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {teamMembers.map((member, idx) => (
            <Reveal key={member.role} delay={idx * 0.08} y={20}>
              <div className="group overflow-hidden rounded-2xl border border-[#FFFFFF]/10 bg-[#0F1410]/80 transition-all duration-300 hover:-translate-y-1 hover:border-[#C7A34D]/55">
                {/* Photo Placeholder */}
                <div className="flex aspect-[4/3] items-center justify-center border-b border-[#FFFFFF]/10 bg-gradient-to-br from-[#C7A34D]/12 via-[#0F1410] to-[#0F1410]">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C7A34D]/35 bg-[#C7A34D]/10 text-[#C7A34D] transition-transform duration-300 group-hover:scale-105">
                    <User className="h-7 w-7" strokeWidth={1.5} />
                  </div>
                </div>
                <div className="p-6">
                  <span className="font-heading text-xs font-semibold tracking-[0.18em] text-[#C7A34D] uppercase">
                    {member.role}
                  </span>
                  <h3 className="mt-2 font-heading font-semibold text-[#FFFFFF]">
                    {member.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#FFFFFF]/70">{member.bio}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Stats Strip */}
      <StatsRowSection />

      {/* Contact CTA */}
      <Section>
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#C7A34D]/30 bg-[#0F1410]/85 p-8 sm:flex-row sm:items-center sm:p-12">
          <div>
            <h2 className="font-heading font-bold text-[#FFFFFF]">
              Have a project in mind?
            </h2>
            <p className="mt-2 text-[#FFFFFF]/70">
              Let&apos;s talk through your goals and timeline.
            </p>
          </div>
          <Button href="/contact" variant="primary" size="md">
            <span>Contact Us</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Button>
        </div>
      </Section>
    </>
  );
}
