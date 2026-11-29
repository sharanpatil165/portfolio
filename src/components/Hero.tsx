"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";
import { CircularKineticText } from "./CircularKineticText";
import { MagneticLink } from "./MagneticLink";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-[clamp(1.25rem,3.5vw,3rem)] pt-[clamp(1.5rem,3vw,2.5rem)] pb-[clamp(2.5rem,5vw,4.5rem)]">
      <div className="overflow-hidden mb-[clamp(1.75rem,3.5vw,3rem)]">
        <motion.h1
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration: 0.85, ease: EASE }}
          className="text-[clamp(2.85rem,15.1vw,13.75rem)] font-extrabold tracking-[-0.05em] leading-[0.88] text-[#0b0b0c] whitespace-nowrap select-none"
        >
          {PROFILE.name}
        </motion.h1>
      </div>

      <motion.div
        initial={{ y: 18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.85, delay: 0.14, ease: EASE }}
        className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-[clamp(1.5rem,4vw,4rem)] items-start pt-2"
      >
        <div>
          <p className="text-[clamp(0.95rem,1.3vw,1.125rem)] leading-[1.45] text-[#66666b] max-w-[34ch]">
            <strong className="text-[#0b0b0c] font-semibold">
              {PROFILE.heroLeft.bold}
            </strong>
            {PROFILE.heroLeft.rest}
            <strong className="text-[#0b0b0c] font-semibold">
              {PROFILE.heroLeft.boldEnd}
            </strong>
            .
          </p>
        </div>

        <div className="flex flex-col items-start gap-4">
          <p className="text-[clamp(0.95rem,1.3vw,1.125rem)] leading-[1.45] text-[#66666b] max-w-[40ch]">
            {PROFILE.heroRight.prefix}
            <strong className="text-[#0b0b0c] font-semibold">
              {PROFILE.heroRight.bold}
            </strong>
            {PROFILE.heroRight.suffix}
          </p>

          <div className="flex flex-wrap gap-3 mt-1">
            <MagneticLink
              href="#work"
              className="px-4 py-2.5 rounded-full font-mono text-[0.6875rem] tracking-[0.06em] uppercase bg-[#0b0b0c] text-white border border-[#0b0b0c] hover:shadow-[0_8px_20px_rgba(11,11,12,0.16)] transition-shadow"
            >
              Selected Work ↓
            </MagneticLink>
            <MagneticLink
              href={PROFILE.githubUrl}
              external
              className="px-4 py-2.5 rounded-full font-mono text-[0.6875rem] tracking-[0.06em] uppercase text-[#0b0b0c] border border-black/15 hover:border-[#0b0b0c] transition-colors"
            >
              GitHub ↗
            </MagneticLink>
          </div>
        </div>

        <div className="hidden lg:flex justify-end items-center text-[#0b0b0c]">
          <a
            href="#work"
            aria-label="Scroll to selected work"
            className="hover:opacity-75 transition-opacity"
          >
            <CircularKineticText size={116} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
