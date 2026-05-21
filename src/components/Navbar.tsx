"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/Button";
import { navigationLinks } from "@/lib/siteContent";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[rgba(3,5,7,0.9)] backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" aria-label="ACEMOBILITY Home" className="inline-flex items-center">
          <Image
            src="/ACEMOBILITY_logo.png"
            alt="ACEMOBILITY"
            width={220}
            height={70}
            className="h-10 w-auto sm:h-11"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {navigationLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-[#07D0AD] ${
                  active ? "text-[#07D0AD]" : "text-[rgba(251,251,252,0.72)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Button href="/contact" label="Book a Consultation" />
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/5 text-white md:hidden"
          onClick={() => setIsOpen((v) => !v)}
        >
          {isOpen ? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 2L14 14M14 2L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <nav className="border-t border-white/10 px-4 pb-5 pt-3 md:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col gap-1">
            {navigationLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-white/10 text-[#07D0AD]"
                      : "text-[rgba(251,251,252,0.72)] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3">
              <Button href="/contact" label="Book a Consultation" />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
