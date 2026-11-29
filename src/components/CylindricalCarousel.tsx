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
        <div className="bg-[#111111] rounded-3xl overflow-hidden py-[clamp(4rem,8vw,7rem)] flex flex-col items-center justify-center">
          <span className="micro-label text-[#9a9aa0] mb-8">
            Technologies & Stack
          </span>

          {/* 3D Cylinder Container */}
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
