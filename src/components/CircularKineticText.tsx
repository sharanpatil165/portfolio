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

interface CircularKineticTextProps {
  text?: string;
  size?: number;
  className?: string;
}

export function CircularKineticText({
  text = "SYSTEMS · C PROGRAMMING · ALGORITHMS · BTECH CSE · ",
  size = 128,
  className = "",
}: CircularKineticTextProps) {
  const rotation = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  });
  const baseSpeedRef = useRef(0.28);

  useAnimationFrame((_, delta) => {
    const vel = smoothVelocity.get();
    const boost = Math.max(-2.5, Math.min(2.5, vel * 0.0022));
    const step = (baseSpeedRef.current + boost) * (delta / 16.67);
    rotation.set((rotation.get() + step) % 360);
  });

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <motion.svg
        style={{ rotate: rotation }}
        viewBox="0 0 200 200"
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <path
            id="kineticCirclePath"
            d="M 100, 100 m -74, 0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0"
          />
        </defs>
        <text
          fill="currentColor"
          className="font-mono text-[11.5px] tracking-[0.22em] uppercase font-medium"
        >
          <textPath href="#kineticCirclePath" startOffset="0%">
            {text}
          </textPath>
        </text>
      </motion.svg>

      <span className="absolute inset-0 flex items-center justify-center font-mono text-[10px] tracking-[0.14em] uppercase opacity-60">
        ↓
      </span>
    </div>
  );
}
