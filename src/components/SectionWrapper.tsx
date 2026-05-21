type SectionWrapperProps = {
  id?: string;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
};

export function SectionWrapper({
  id,
  title,
  subtitle,
  children,
  className = "",
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:py-20 ${className}`}
    >
      {(title || subtitle) && (
        <header className="mb-10 max-w-3xl">
          {subtitle && (
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#9FA2A6]">
              {subtitle}
            </p>
          )}
          {title && (
            <h2 className="font-heading text-3xl font-bold leading-tight text-[#FBFBFC] sm:text-4xl">
              {title}
            </h2>
          )}
        </header>
      )}
      {children}
    </section>
  );
}
