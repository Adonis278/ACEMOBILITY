import Link from "next/link";

type ButtonProps = {
  href: string;
  label: string;
  variant?: "primary" | "secondary";
};

export function Button({ href, label, variant = "primary" }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#07D0AD] focus-visible:ring-offset-2 focus-visible:ring-offset-[#030507]";

  const variants = {
    primary:
      "bg-[#07D0AD] text-[#030507] shadow-[0_0_0_1px_rgba(7,208,173,0.35),0_10px_30px_rgba(7,208,173,0.25)] hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgba(7,208,173,0.55),0_16px_40px_rgba(7,208,173,0.3)]",
    secondary:
      "border border-white/20 bg-white/5 text-white hover:border-[#30B9FF] hover:bg-white/10 hover:-translate-y-0.5",
  };

  return (
    <Link href={href} className={`${base} ${variants[variant]}`}>
      {label}
    </Link>
  );
}
