"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="relative z-0">
      {/* Sticky hero name that gets covered by the project cards */}
      <div className="sticky top-16 z-0 w-full max-w-[1440px] mx-auto px-[clamp(1.25rem,3.5vw,3rem)] pt-[clamp(2rem,4vw,3.5rem)] pb-[clamp(6rem,14vw,13rem)]">
        <div className="overflow-hidden mb-[clamp(1.75rem,3.5vw,3rem)]">
          <motion.h1
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.85, ease: EASE }}
            className="text-[clamp(3rem,15.5vw,14rem)] font-extrabold tracking-[-0.05em] leading-[0.86] text-[#0b0b0c] whitespace-nowrap select-none"
          >
            {PROFILE.name}
          </motion.h1>
        </div>

        <motion.div
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.14, ease: EASE }}
          className="grid grid-cols-1 md:grid-cols-2 gap-[clamp(1.5rem,4vw,4rem)] items-start pt-2"
        >
          <p className="text-[clamp(0.95rem,1.3vw,1.125rem)] leading-[1.5] text-[#66666b] max-w-[38ch]">
            <strong className="text-[#0b0b0c] font-semibold">
              {PROFILE.heroLeft.bold}
            </strong>
            {PROFILE.heroLeft.rest}
            <strong className="text-[#0b0b0c] font-semibold">
              {PROFILE.heroLeft.boldEnd}
            </strong>
            .
          </p>

          <p className="text-[clamp(0.95rem,1.3vw,1.125rem)] leading-[1.5] text-[#66666b] max-w-[40ch]">
            {PROFILE.heroRight.prefix}
            <strong className="text-[#0b0b0c] font-semibold">
              {PROFILE.heroRight.bold}
            </strong>
            {PROFILE.heroRight.suffix}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
