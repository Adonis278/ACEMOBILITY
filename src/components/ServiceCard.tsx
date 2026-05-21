import { Button } from "@/components/Button";

type ServiceCardProps = {
  title: string;
  description: string;
  audience: string;
  outcome: string;
  icon?: string;
};

const serviceIcons: Record<string, string> = {
  "Strength and Conditioning Coaching": "⚡",
  "Mental Performance Consulting": "🎯",
  "Tennis Performance Development": "🎾",
  "School & Youth Athletic Programs": "🏫",
  "Gym Performance Partnerships": "🤝",
};

export function ServiceCard({ title, description, audience, outcome }: ServiceCardProps) {
  const icon = serviceIcons[title] ?? "🏋️";
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-white/12 bg-[rgba(255,255,255,0.04)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#07D0AD]/60 hover:shadow-[0_18px_42px_rgba(0,0,0,0.4)]">
      {/* Top accent bar — fills left-to-right on hover like an effort meter */}
      <div className="effort-track mb-5">
        <div className="effort-fill w-[28%] transition-[width] duration-700 group-hover:w-full" />
      </div>
      <div className="mb-4 flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#07D0AD]/10 text-lg">{icon}</span>
        <h3 className="font-heading text-xl font-bold text-[#FBFBFC] leading-tight">{title}</h3>
      </div>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-[rgba(251,251,252,0.72)]">{description}</p>
      <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm">
        <p>
          <span className="font-semibold text-[#E9FFE6]">Ideal for: </span>
          <span className="text-[rgba(251,251,252,0.65)]">{audience}</span>
        </p>
        <p>
          <span className="font-semibold text-[#30B9FF]">Outcome: </span>
          <span className="text-[rgba(251,251,252,0.65)]">{outcome}</span>
        </p>
      </div>
      <div className="mt-5">
        <Button href="/contact" label="Book This Service" variant="secondary" />
      </div>
    </article>
  );
}
