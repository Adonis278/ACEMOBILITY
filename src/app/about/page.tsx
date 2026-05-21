import type { Metadata } from "next";
import { CtaBanner } from "@/components/CtaBanner";
import { SectionWrapper } from "@/components/SectionWrapper";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn ACEMOBILITY's mission, vision, and the athlete-first philosophy that unifies physical and mental performance into one complete system.",
};

const differentiators = [
  "Unified physical + mental performance coaching model",
  "Structured athlete pathways designed for long-term growth",
  "Partnership-first approach built for schools and organizations",
  "Programs that go beyond sport-specific training to develop complete competitors",
];

export default function AboutPage() {
  return (
    <>
      <SectionWrapper
        subtitle="About ACEMOBILITY"
        title="Built to develop complete athletes for modern competition"
        className="pt-20"
      >
        <p className="max-w-3xl text-base leading-relaxed text-[rgba(251,251,252,0.72)]">
          ACEMOBILITY was founded on a simple belief: true elite performance extends beyond physical ability alone. Peak performance happens when strength, movement quality, mental resilience, confidence, and mindset are trained as one. By integrating strength &amp; conditioning with mental performance coaching, we create a complete system that develops stronger athletes, stronger minds, and competitors prepared to excel in every environment.
        </p>
      </SectionWrapper>

      {/* Brand Story */}
      <SectionWrapper subtitle="Brand Story" title="Where we started — and what drives us">
        <div className="grid gap-5 lg:grid-cols-2">
          <article className="rounded-2xl border border-white/12 bg-[rgba(255,255,255,0.04)] p-7">
            <h3 className="font-heading text-2xl font-bold text-[#FBFBFC]">How ACEMOBILITY began</h3>
            <p className="mt-3 text-sm leading-relaxed text-[rgba(251,251,252,0.72)]">
              ACEMOBILITY was founded to address a fundamental gap in athlete development: many programs build physical ability or mental skills in isolation, but elite performance requires both. Our integrated methodology combines strength &amp; conditioning and mental performance into one system, equipping athletes with the physical preparation, mental resilience, and confidence needed to consistently excel under pressure in any sport.
            </p>
          </article>
          <article className="rounded-2xl border border-white/12 bg-[rgba(255,255,255,0.04)] p-7">
            <h3 className="font-heading text-2xl font-bold text-[#FBFBFC]">What drives every session</h3>
            <p className="mt-3 text-sm leading-relaxed text-[rgba(251,251,252,0.72)]">
              We are driven by discipline, partnership, and measurable athlete growth. Whether working with an individual athlete or an entire school program, every session and system is designed to build stronger competitors and more resilient people.
            </p>
          </article>
        </div>
      </SectionWrapper>

      {/* Mission & Vision */}
      <SectionWrapper subtitle="Direction" title="Mission & Vision">
        <div className="space-y-4">
          <article className="rounded-2xl border border-white/12 bg-[rgba(255,255,255,0.04)] p-7">
            <div className="mb-2 inline-block rounded-full bg-[#07D0AD]/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#07D0AD]">
              Mission
            </div>
            <p className="text-base leading-relaxed text-[rgba(251,251,252,0.8)]">
              Develop resilient, high-performing athletes by integrating physical preparation and mental performance into one sports performance system.
            </p>
          </article>
          <article className="rounded-2xl border border-white/12 bg-[rgba(255,255,255,0.04)] p-7">
            <div className="mb-2 inline-block rounded-full bg-[#30B9FF]/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#30B9FF]">
              Vision
            </div>
            <p className="text-base leading-relaxed text-[rgba(251,251,252,0.8)]">
              Become a trusted leader in youth and athletic sports performance, partnering with schools, gyms, and communities to raise the standard of athlete development.
            </p>
          </article>
        </div>
      </SectionWrapper>

      {/* Why Different */}
      <SectionWrapper subtitle="Our Edge" title="Why ACEMOBILITY is different">
        <div className="grid gap-3 sm:grid-cols-2">
          {differentiators.map((item) => (
            <div
              key={item}
              className="flex items-start gap-3 rounded-xl border border-white/10 bg-[rgba(255,255,255,0.04)] px-5 py-4 text-sm text-[rgba(251,251,252,0.72)]"
            >
              <span className="mt-0.5 shrink-0 text-[#07D0AD]">✓</span>
              {item}
            </div>
          ))}
        </div>
      </SectionWrapper>

      <CtaBanner
        title="Partner with a system built for complete athlete development"
        description="Connect with ACEMOBILITY to create a high-performance pathway for your athletes, teams, or organization."
      />
    </>
  );
}
