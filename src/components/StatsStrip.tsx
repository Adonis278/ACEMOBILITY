const stats = [
  { label: "Unified Coaching System",  value: "1 System", bar: 100, icon: "⚡" },
  { label: "Core Performance Programs", value: "5 Programs", bar: 83,  icon: "📈" },
  { label: "Performance Pillars",       value: "2 Pillars",  bar: 66,  icon: "🏋️" },
  { label: "Partnership-First Delivery",value: "Always",    bar: 100, icon: "🤝" },
];

export function StatsStrip() {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-white/[0.02] bg-sport-stripes">
      <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="group rounded-xl border border-white/10 bg-black/25 p-5 transition-colors hover:border-[#07D0AD]/40"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-lg">{stat.icon}</span>
              <span className="text-xs font-bold text-[#9FA2A6]">{stat.bar}%</span>
            </div>
            <p className="stat-shimmer font-heading text-2xl font-bold">{stat.value}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.1em] text-[#9FA2A6]">{stat.label}</p>
            <div className="effort-track mt-3">
              <div className="effort-fill bar-fill" style={{ "--bar-fill": `${stat.bar}%` } as React.CSSProperties} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
