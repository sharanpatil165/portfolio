"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useVelocity,
} from "framer-motion";
import { PROFILE } from "@/data/portfolio";
import { RollingText } from "./RollingText";

const LOGOS = [
  "C Lang",
  "Python",
  "Linux",
  "Git",
  "DSA",
  "PDACEK",
  "Next.js",
  "Tailwind",
];

export function CylindricalCarousel() {
  const rotation = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  });
  const baseSpeedRef = useRef(0.18);

  useAnimationFrame((_, delta) => {
    const vel = smoothVelocity.get();
    const boost = Math.max(-3, Math.min(3, vel * 0.003));
    const step = (baseSpeedRef.current + boost) * (delta / 16.67);
    rotation.set((rotation.get() + step) % 360);
  });

  const count = LOGOS.length;
  const angleStep = 360 / count;
  const radius = 220;

  return (
    <section className="relative z-10 bg-white">
      <div className="w-full max-w-[1440px] mx-auto px-[clamp(1.25rem,3.5vw,3rem)] py-[clamp(2rem,4vw,3.5rem)]">
        <div className="bg-[#111111] text-white rounded-3xl overflow-hidden px-[clamp(1.5rem,4vw,4rem)] py-[clamp(3.5rem,7vw,6rem)] flex flex-col items-center">
          {/* Intro Bio + READ BIO button */}
          <div className="w-full max-w-[820px] text-center flex flex-col items-center mb-[clamp(3rem,6vw,5rem)]">
            <span className="micro-label text-[#9a9aa0] mb-4">
              {PROFILE.fullName} · {PROFILE.location}
            </span>
            <p className="text-[clamp(1.15rem,2.1vw,1.65rem)] font-medium leading-[1.45] tracking-[-0.02em] text-white mb-7 max-w-[46ch]">
              First-year BTech CSE student at {PROFILE.college}. Started with C
              close to the metal — exploring systems, algorithms, and building
              programs that actually run.
            </p>
            <RollingText
              as="a"
              href="#about"
              className="font-mono text-[0.72rem] tracking-[0.08em] uppercase px-5 py-2.5 rounded-full border border-white/25 text-white hover:bg-white hover:text-[#111111] transition-colors"
            >
              READ BIO →
            </RollingText>
          </div>

          {/* 3D Tilted Cylindrical Logo Marquee */}
          <div
            className="relative w-full max-w-[520px] h-[180px]"
            style={{ perspective: "1000px" }}
          >
            <motion.div
              className="relative w-full h-full"
              style={{
                transformStyle: "preserve-3d",
                rotateZ: -8,
                rotateY: rotation,
              }}
            >
              {LOGOS.map((logo, i) => {
                const angle = i * angleStep;
                return (
                  <div
                    key={logo}
                    className="absolute inset-0 flex items-center justify-center"
                    style={{
                      transformStyle: "preserve-3d",
                      transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                      backfaceVisibility: "visible",
                    }}
                  >
                    <span className="text-[clamp(1.4rem,2.8vw,2.2rem)] font-extrabold tracking-[-0.03em] uppercase text-white/90 whitespace-nowrap select-none">
                      {logo}
                    </span>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
