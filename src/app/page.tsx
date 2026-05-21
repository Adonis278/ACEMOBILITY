import type { Metadata } from "next";
import { AudienceCard } from "@/components/AudienceCard";
import { CtaBanner } from "@/components/CtaBanner";
import { FAQSection } from "@/components/FAQSection";
import { Hero } from "@/components/Hero";
import { PartnershipBenefitsGrid } from "@/components/PartnershipBenefitsGrid";
import { SectionWrapper } from "@/components/SectionWrapper";
import { ServiceCard } from "@/components/ServiceCard";
import { StatsStrip } from "@/components/StatsStrip";
import { TestimonialCard } from "@/components/TestimonialCard";
import {
  audienceSegments,
  faqs,
  partnershipBenefits,
  services,
  testimonials,
} from "@/lib/siteContent";

export const metadata: Metadata = {
  title: "Home",
  description:
    "ACEMOBILITY integrates high-level strength & conditioning and mental performance coaching into a comprehensive athlete development system — creating stronger bodies, stronger minds, and athletes prepared to excel under pressure.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <StatsStrip />

      {/* Mission & Vision */}
      <SectionWrapper
        id="mission"
        subtitle="Our Foundation"
        title="One system. Two pillars. Lasting athlete performance."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-white/12 bg-[rgba(255,255,255,0.04)] p-6">
            <h3 className="font-heading text-2xl font-bold text-[#FBFBFC]">Mission</h3>
            <p className="mt-3 text-sm leading-relaxed text-[rgba(251,251,252,0.72)]">
              Develop resilient, high-performing athletes by integrating physical preparation and mental performance into one sports performance system.
            </p>
          </article>
          <article className="rounded-2xl border border-white/12 bg-[rgba(255,255,255,0.04)] p-6">
            <h3 className="font-heading text-2xl font-bold text-[#FBFBFC]">Vision</h3>
            <p className="mt-3 text-sm leading-relaxed text-[rgba(251,251,252,0.72)]">
              Become a trusted leader in youth and athletic sports performance through meaningful partnerships with schools, gyms, and communities.
            </p>
          </article>
        </div>
      </SectionWrapper>

      {/* Services */}
      <SectionWrapper
        id="services"
        subtitle="Services"
        title="Performance programs built for real athletic outcomes"
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </SectionWrapper>

      {/* Who We Work With */}
      <SectionWrapper
        id="audiences"
        subtitle="Who We Work With"
        title="Support for athletes, families, schools, and performance partners"
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {audienceSegments.map((s) => (
            <AudienceCard key={s.title} {...s} />
          ))}
        </div>
      </SectionWrapper>

      {/* Partnerships */}
      <SectionWrapper
        id="partnerships"
        subtitle="Partnerships"
        title="Structured collaboration for schools, gyms, and sports organizations"
      >
        <PartnershipBenefitsGrid benefits={partnershipBenefits} />
      </SectionWrapper>

      {/* Testimonials */}
      <SectionWrapper subtitle="Athlete Results" title="What partners and athletes say about ACEMOBILITY">
        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </SectionWrapper>

      {/* FAQ */}
      <SectionWrapper subtitle="FAQ" title="Common questions from athletes and partners">
        <FAQSection items={faqs} />
      </SectionWrapper>

      <CtaBanner
        title="Ready to elevate athlete performance with a complete development system?"
        description="Book a consultation with ACEMOBILITY to build the right program for your athlete, school, team, or facility."
      />
    </>
  );
}
