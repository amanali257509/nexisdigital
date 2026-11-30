import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { placeholderStats } from "@/lib/data";

export default function StatsRowSection() {
  return (
    <Section ariaLabel="Agency metrics">
      {/* PLACEHOLDER: Update numbers in lib/data.ts */}
      <div className="grid grid-cols-2 gap-6 rounded-2xl border border-[#FFFFFF]/10 bg-[#0F1410]/75 p-8 md:grid-cols-4 md:p-10">
        {placeholderStats.map((stat, idx) => (
          <Reveal
            key={stat.label}
            delay={idx * 0.08}
            y={16}
            className="flex flex-col border-l border-[#C7A34D]/30 pl-4"
          >
            <div className="font-heading text-3xl font-bold text-[#C7A34D] sm:text-4xl">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            </div>
            <p className="mt-2 text-xs text-[#FFFFFF]/65 sm:text-sm">
              {stat.label}
            </p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
