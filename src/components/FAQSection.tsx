type FAQItem = {
  question: string;
  answer: string;
};

type FAQSectionProps = {
  items: FAQItem[];
};

export function FAQSection({ items }: FAQSectionProps) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details
          key={item.question}
          className="group rounded-2xl border border-white/12 bg-[rgba(255,255,255,0.04)] p-5 open:border-[#07D0AD]/40"
        >
          <summary className="cursor-pointer list-none pr-5 font-semibold text-[#FBFBFC] [&::-webkit-details-marker]:hidden">
            {item.question}
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-[rgba(251,251,252,0.72)]">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
