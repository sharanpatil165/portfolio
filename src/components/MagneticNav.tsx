"use client";

import { PROFILE } from "@/data/portfolio";
import { MagneticLink } from "./MagneticLink";

const NAV_ITEMS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export function MagneticNav() {
  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-black/[0.06]">
      <div className="w-full max-w-[1440px] mx-auto px-[clamp(1.25rem,3.5vw,3rem)] h-14 flex items-center justify-between">
        <MagneticLink
          href="#top"
          className="font-mono text-[0.72rem] font-medium tracking-[0.08em] uppercase text-[#0b0b0c]"
          strength={0.2}
        >
          {PROFILE.brandMark}
        </MagneticLink>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-[clamp(1rem,2.5vw,2.25rem)]"
        >
          {NAV_ITEMS.map((item) => (
            <MagneticLink
              key={item.href}
              href={item.href}
              className="font-mono text-[0.6875rem] tracking-[0.08em] uppercase text-[#66666b] hover:text-[#0b0b0c] transition-colors py-1"
            >
              {item.label}
            </MagneticLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.06em] uppercase text-[#66666b]">
          <span
            className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"
            aria-hidden="true"
          />
          <span>{PROFILE.location}</span>
        </div>
      </div>
    </header>
  );
}
