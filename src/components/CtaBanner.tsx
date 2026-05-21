import { Button } from "@/components/Button";

type CtaBannerProps = {
  title: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function CtaBanner({
  title,
  description,
  primaryLabel = "Book a Consultation",
  primaryHref = "/contact",
  secondaryLabel = "Partner With Us",
  secondaryHref = "/partner-with-us",
}: CtaBannerProps) {
  return (
    <section className="mx-auto mb-16 w-full max-w-6xl px-4 sm:px-6">
      <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[linear-gradient(135deg,rgba(7,208,173,0.22),rgba(48,185,255,0.16)_45%,rgba(3,5,7,0.94))] p-8 sm:p-12">
        {/* Momentum speed-line overlay */}
        <div className="pointer-events-none absolute inset-0 bg-speed-lines opacity-60" />
        {/* Bottom effort bar */}
        <div className="pointer-events-none absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-[#07D0AD] via-[#30B9FF] to-transparent opacity-70" />
        <h2 className="font-heading text-3xl font-bold leading-tight text-[#FBFBFC] sm:text-4xl">
          {title}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[rgba(251,251,252,0.72)]">
          {description}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={primaryHref} label={primaryLabel} />
          <Button href={secondaryHref} label={secondaryLabel} variant="secondary" />
        </div>
      </div>
    </section>
  );
}
