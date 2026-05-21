import Image from "next/image";
import Link from "next/link";
import { navigationLinks } from "@/lib/siteContent";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[rgba(0,0,0,0.3)]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 lg:flex-row lg:items-start lg:justify-between">
        {/* Brand */}
        <div className="max-w-xs">
          <Image
            src="/ACEMOBILITY_logo.png"
            alt="ACEMOBILITY"
            width={240}
            height={76}
            className="h-14 w-auto"
          />
          <p className="mt-4 text-sm leading-relaxed text-[rgba(251,251,252,0.6)]">
            Developing resilient, high-performing athletes through unified physical preparation and mental performance coaching.
          </p>
        </div>

        {/* Nav links */}
        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer navigation">
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-[#9FA2A6] transition-colors hover:text-[#07D0AD]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Contact info */}
        <div className="space-y-1.5 text-sm text-[rgba(251,251,252,0.6)]">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#9FA2A6]">Contact</p>
          <p>
            <a href="mailto:mlungisibukhosi@gmail.com" className="transition-colors hover:text-[#07D0AD]">
              mlungisibukhosi@gmail.com
            </a>
          </p>
          <p>
            <a href="tel:+16189463898" className="transition-colors hover:text-[#07D0AD]">
              (618) 946-3898
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 sm:px-6">
        <p className="text-center text-xs text-[#9FA2A6]">
          © {new Date().getFullYear()} ACEMOBILITY. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
