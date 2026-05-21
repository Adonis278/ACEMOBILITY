import Image from "next/image";
import { Button } from "@/components/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,rgba(7,208,173,0.18),transparent_40%),radial-gradient(ellipse_at_80%_5%,rgba(48,185,255,0.22),transparent_40%)]" />
      {/* Athletic speed-line texture */}
      <div className="pointer-events-none absolute inset-0 bg-speed-lines opacity-100" />

      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:items-center lg:gap-14">
        {/* Left column */}
        <div className="relative z-10">
          <Image
            src="/ACEMOBILITY_logo.png"
            alt="ACEMOBILITY"
            width={360}
            height={116}
            className="mb-6 h-16 w-auto sm:h-20"
            priority
          />
          {/* Live training badge */}
          <div className="badge-live mb-5 inline-flex items-center gap-2 rounded-full border border-[#07D0AD]/40 bg-[#07D0AD]/10 px-3.5 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#07D0AD]" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#07D0AD]">Elite Athlete Development</span>
          </div>
          <h1 className="font-heading text-4xl font-extrabold leading-tight text-[#FBFBFC] sm:text-5xl lg:text-6xl">
            Build stronger athletes.{" "}
            <span className="bg-gradient-to-r from-[#07D0AD] to-[#30B9FF] bg-clip-text text-transparent">
              Train the body. Sharpen the mind.
            </span>
          </h1>
          <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#9FA2A6]">
            Empowering Athletes&nbsp;|&nbsp;Enhancing Performance
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[rgba(251,251,252,0.74)] sm:text-lg">
            ACEMOBILITY integrates high-level strength &amp; conditioning and mental performance coaching into a comprehensive athlete development system, creating stronger bodies, stronger minds, and athletes prepared to excel under pressure.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact" label="Book a Consultation" />
            <Button href="/services" label="Explore Services" variant="secondary" />
          </div>
        </div>

        {/* Right panel — mock performance card */}
        <aside
          aria-hidden="true"
          className="relative z-10 rounded-3xl border border-white/15 bg-gradient-to-b from-white/10 to-white/5 p-6 shadow-[0_24px_90px_rgba(0,0,0,0.45)] backdrop-blur"
        >
          <div className="rounded-2xl border border-white/10 bg-[rgba(2,10,8,0.75)] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-[#E9FFE6]">Unified Performance System</p>
              <span className="rounded-full bg-[#07D0AD]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#07D0AD]">Active</span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                { label: "Strength", value: "+24%", fill: "72" },
                { label: "Mental Focus", value: "+31%", fill: "85" },
                { label: "Resilience", value: "+18%", fill: "58" },
                { label: "Consistency", value: "+27%", fill: "79" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl border border-white/10 bg-black/25 p-4">
                  <p className="text-xs text-[#9FA2A6]">{stat.label}</p>
                  <p className="mt-1 text-2xl font-bold text-[#FBFBFC]">{stat.value}</p>
                  <div className="effort-track mt-2">
                    <div className="effort-fill" style={{ width: `${stat.fill}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 space-y-2">
            {["Physical Preparation", "Mental Performance Coaching", "Partner Collaboration"].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/15 px-4 py-2 text-sm text-[rgba(251,251,252,0.72)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#07D0AD]" />
                {item}
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
