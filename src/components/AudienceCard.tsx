type AudienceCardProps = {
  title: string;
  description: string;
};

export function AudienceCard({ title, description }: AudienceCardProps) {
  return (
    <article className="rounded-2xl border border-white/12 bg-[rgba(255,255,255,0.04)] p-6 transition-all duration-300 hover:border-[#30B9FF]/50 hover:bg-white/[0.07]">
      <h3 className="font-heading text-xl font-bold text-[#FBFBFC]">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-[rgba(251,251,252,0.72)]">{description}</p>
    </article>
  );
}
