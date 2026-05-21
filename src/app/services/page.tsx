import type { Metadata } from "next";
import { CtaBanner } from "@/components/CtaBanner";
import { SectionWrapper } from "@/components/SectionWrapper";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/lib/siteContent";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore ACEMOBILITY services: strength & conditioning coaching, mental performance consulting, tennis performance development, school programs, and gym partnerships.",
};

export default function ServicesPage() {
  return (
    <>
      <SectionWrapper
        subtitle="Services"
        title="Premium programs built for real athletic outcomes"
        className="pt-20"
      >
        <p className="max-w-3xl text-base leading-relaxed text-[rgba(251,251,252,0.72)]">
          Every ACEMOBILITY service is designed to create measurable performance outcomes while reinforcing the discipline, resilience, and consistency that competitive athletes need.
        </p>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </SectionWrapper>

      <CtaBanner
        title="Not sure which program is the right fit?"
        description="Book a consultation and we'll design the right ACEMOBILITY pathway for your athlete, school, or organization."
      />
    </>
  );
}
