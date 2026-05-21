import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PartnershipBenefitsGrid } from "@/components/PartnershipBenefitsGrid";
import { SectionWrapper } from "@/components/SectionWrapper";
import { partnershipBenefits } from "@/lib/siteContent";

export const metadata: Metadata = {
  title: "Partner With Us",
  description:
    "Partner with ACEMOBILITY to deliver integrated physical and mental performance programs for schools, teams, gyms, and sports organizations.",
};

const programTypes = [
  {
    title: "School Performance Programs",
    description:
      "In-season and off-season athlete development aligned with school objectives, coaching staff, and athletic department goals.",
  },
  {
    title: "Gym & Facility Partnerships",
    description:
      "Co-branded performance offerings that expand your facility's value and deliver measurable athlete development outcomes.",
  },
  {
    title: "Team & Organization Intensives",
    description:
      "Focused short and long-format performance blocks for teams and organizations preparing for competitive seasons.",
  },
];

export default function PartnerWithUsPage() {
  return (
    <>
      <SectionWrapper
        subtitle="Partner With Us"
        title="High-impact partnerships for schools, teams, gyms, and organizations"
        className="pt-20"
      >
        <p className="max-w-3xl text-base leading-relaxed text-[rgba(251,251,252,0.72)]">
          ACEMOBILITY partners with organizations that want more than generic training. We build structured programs that unite physical preparation and mental performance — and we do it collaboratively, so your team and athletes see real, lasting results.
        </p>
      </SectionWrapper>

      {/* Partnership Benefits */}
      <SectionWrapper subtitle="Benefits" title="What you get with an ACEMOBILITY partnership">
        <PartnershipBenefitsGrid benefits={partnershipBenefits} />
      </SectionWrapper>

      {/* Program Types */}
      <SectionWrapper subtitle="Flexible Models" title="Partnership program types">
        <div className="grid gap-4 md:grid-cols-3">
          {programTypes.map((program) => (
            <article
              key={program.title}
              className="rounded-2xl border border-white/12 bg-[rgba(255,255,255,0.04)] p-6"
            >
              <h3 className="font-heading text-xl font-bold text-[#FBFBFC]">{program.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[rgba(251,251,252,0.72)]">
                {program.description}
              </p>
            </article>
          ))}
        </div>
      </SectionWrapper>

      {/* Inquiry Form */}
      <SectionWrapper subtitle="Let's Build Together" title="Partnership inquiry">
        <div className="grid gap-5 lg:grid-cols-[1fr_1.25fr]">
          <aside className="rounded-2xl border border-white/12 bg-[rgba(255,255,255,0.04)] p-7">
            <h3 className="font-heading text-2xl font-bold text-[#FBFBFC]">
              Start the conversation
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[rgba(251,251,252,0.72)]">
              Share your goals, athlete profile, and program timeline. We&apos;ll respond with a tailored partnership model that fits your environment and performance objectives.
            </p>
            <div className="mt-6 space-y-3 text-sm text-[rgba(251,251,252,0.65)]">
              {["Schools & Athletic Departments", "Gyms & Training Facilities", "Teams & Sports Organizations"].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="text-[#07D0AD]">→</span>
                  {item}
                </div>
              ))}
            </div>
          </aside>
          <ContactForm />
        </div>
      </SectionWrapper>
    </>
  );
}
