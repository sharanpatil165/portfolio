"use client";

import { PROFILE, PROJECTS } from "@/data/portfolio";
import { RollingText } from "./RollingText";

export function MagneticNav() {
  const workCount = String(PROJECTS.length).padStart(2, "0");

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-black/[0.06]">
      <div className="w-full max-w-[1440px] mx-auto px-[clamp(1.25rem,3.5vw,3rem)] h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"
            aria-hidden="true"
          />
          <RollingText
            as="a"
            href="#top"
            className="font-mono text-[0.75rem] font-medium tracking-[0.08em] uppercase text-[#0b0b0c]"
          >
            {PROFILE.location}
          </RollingText>
        </div>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-[clamp(1.25rem,3vw,2.75rem)]"
        >
          <RollingText
            as="a"
            href="#work"
            className="font-mono text-[0.6875rem] tracking-[0.08em] uppercase text-[#66666b] hover:text-[#0b0b0c] transition-colors py-1"
          >
            {`WORK (${workCount})`}
          </RollingText>
          <RollingText
            as="a"
            href="#about"
            className="font-mono text-[0.6875rem] tracking-[0.08em] uppercase text-[#66666b] hover:text-[#0b0b0c] transition-colors py-1 hidden sm:inline-flex"
          >
            ABOUT
          </RollingText>
          <RollingText
            as="a"
            href="#contact"
            className="font-mono text-[0.6875rem] tracking-[0.08em] uppercase px-3.5 py-1.5 rounded-full bg-[#0b0b0c] text-white hover:bg-[#0b0b0c]/85 transition-colors"
          >
            LET&apos;S TALK
          </RollingText>
        </nav>
      </div>
    </header>
  );
}
