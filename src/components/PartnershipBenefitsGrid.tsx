type PartnershipBenefitsGridProps = {
  benefits: string[];
};

export function PartnershipBenefitsGrid({ benefits }: PartnershipBenefitsGridProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {benefits.map((benefit) => (
        <div
          key={benefit}
          className="flex items-start gap-3 rounded-xl border border-white/10 bg-[rgba(255,255,255,0.04)] px-4 py-3 text-sm text-[rgba(251,251,252,0.72)]"
        >
          <span className="mt-0.5 shrink-0 text-[#07D0AD]">✓</span>
          {benefit}
        </div>
      ))}
    </div>
  );
}
