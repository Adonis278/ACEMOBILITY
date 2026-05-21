type TestimonialCardProps = {
  quote: string;
  name: string;
  role: string;
};

export function TestimonialCard({ quote, name, role }: TestimonialCardProps) {
  return (
    <figure className="flex flex-col rounded-2xl border border-white/12 bg-[rgba(255,255,255,0.04)] p-6">
      <blockquote className="flex-1 text-sm leading-relaxed text-[rgba(251,251,252,0.72)]">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <figcaption className="mt-5 border-t border-white/10 pt-4">
        <p className="font-semibold text-[#FBFBFC]">{name}</p>
        <p className="mt-0.5 text-xs text-[#9FA2A6]">{role}</p>
      </figcaption>
    </figure>
  );
}
