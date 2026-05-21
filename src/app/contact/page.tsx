import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { SectionWrapper } from "@/components/SectionWrapper";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact ACEMOBILITY to book a consultation for sports performance, mental coaching, school programs, or gym partnerships.",
};

export default function ContactPage() {
  return (
    <SectionWrapper
      subtitle="Contact"
      title="Let's build your performance plan"
      className="pt-20"
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.25fr]">
        {/* Info panel */}
        <aside className="space-y-5">
          <div className="rounded-2xl border border-white/12 bg-[rgba(255,255,255,0.04)] p-7">
            <h2 className="font-heading text-2xl font-bold text-[#FBFBFC]">
              Book a consultation
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[rgba(251,251,252,0.72)]">
              Tell us about your athlete, team, or organization. We&apos;ll follow up with next steps and a recommended program pathway tailored to your goals.
            </p>
          </div>

          {/* Contact details */}
          <div className="rounded-2xl border border-white/12 bg-[rgba(255,255,255,0.04)] p-6 text-sm">
            <p className="font-semibold text-[#FBFBFC]">Business Information</p>
            <div className="mt-3 space-y-2 text-[rgba(251,251,252,0.65)]">
              <p>
                <span className="text-[#07D0AD]">Email: </span>
                <a
                  href="mailto:mlungisibukhosi@gmail.com"
                  className="hover:text-[#07D0AD] transition-colors"
                >
                  mlungisibukhosi@gmail.com
                </a>
              </p>
              <p>
                <span className="text-[#07D0AD]">Phone: </span>
                <a
                  href="tel:+16189463898"
                  className="hover:text-[#07D0AD] transition-colors"
                >
                  (618) 946-3898
                </a>
              </p>
              <p>
                <span className="text-[#07D0AD]">Location: </span>Service area available on inquiry
              </p>
            </div>
          </div>

          {/* Response time card — replaces map placeholder */}
          <div className="rounded-2xl border border-white/12 bg-[rgba(255,255,255,0.04)] p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9FA2A6]">
              What to expect
            </p>
            <ul className="mt-4 space-y-3">
              {[
                { icon: "🕐", label: "Response within 24 hours" },
                { icon: "📋", label: "Personalised program pathway" },
                { icon: "🤝", label: "No-pressure consultation" },
                { icon: "📍", label: "On-site or remote sessions available" },
              ].map(({ icon, label }) => (
                <li key={label} className="flex items-center gap-3 text-sm text-[rgba(251,251,252,0.72)]">
                  <span className="text-base leading-none">{icon}</span>
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <ContactForm />
      </div>
    </SectionWrapper>
  );
}
