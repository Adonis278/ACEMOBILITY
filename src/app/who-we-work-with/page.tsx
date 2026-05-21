import type { Metadata } from "next";
import { AudienceCard } from "@/components/AudienceCard";
import { CtaBanner } from "@/components/CtaBanner";
import { SectionWrapper } from "@/components/SectionWrapper";
import { audienceSegments } from "@/lib/siteContent";

export const metadata: Metadata = {
  title: "Who We Work With",
  description:
    "ACEMOBILITY supports youth athletes, high school athletes, parents, schools, and local gyms with structured performance programs built for each audience.",
};

export default function WhoWeWorkWithPage() {
  return (
    <>
      <SectionWrapper
        subtitle="Who We Work With"
        title="Built for every stakeholder in athlete development"
        className="pt-20"
      >
        <p className="max-w-3xl text-base leading-relaxed text-[rgba(251,251,252,0.72)]">
          ACEMOBILITY serves the athletes, families, and organizations that shape long-term performance. From individual competitors to schools and facility partners — our system is designed to fit every part of the athlete development ecosystem.
        </p>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {audienceSegments.map((segment) => (
            <AudienceCard key={segment.title} {...segment} />
          ))}
        </div>
      </SectionWrapper>

      <CtaBanner
        title="Looking for the right performance partner?"
        description="Let's build a practical, high-impact plan for your athletes, school, gym, or organization."
        secondaryLabel="Explore Services"
        secondaryHref="/services"
      />
    </>
  );
}
