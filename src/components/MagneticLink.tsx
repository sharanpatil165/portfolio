"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface MagneticLinkProps {
  href: string;
  children: string;
  className?: string;
  external?: boolean;
  staggerText?: boolean;
  strength?: number;
}

export function MagneticLink({
  href,
  children,
  className = "",
  external = false,
  staggerText = true,
  strength = 0.28,
}: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 320, damping: 22, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    x.set(0);
    y.set(0);
  };

  const chars = children.split("");

  return (
    <motion.a
      ref={ref}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      style={{ x: springX, y: springY }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex items-center justify-center relative ${className}`}
    >
      {staggerText ? (
        <span className="relative inline-flex overflow-hidden leading-[1.15]">
          <span className="inline-flex">
            {chars.map((char, i) => (
              <motion.span
                key={`top-${i}`}
                animate={{ y: hovered ? "-115%" : "0%" }}
                transition={{
                  duration: 0.32,
                  delay: i * 0.015,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block whitespace-pre"
              >
                {char}
              </motion.span>
            ))}
          </span>
          <span
            aria-hidden="true"
            className="inline-flex absolute inset-0 left-0 top-0"
          >
            {chars.map((char, i) => (
              <motion.span
                key={`bot-${i}`}
                initial={{ y: "115%" }}
                animate={{ y: hovered ? "0%" : "115%" }}
                transition={{
                  duration: 0.32,
                  delay: i * 0.015,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block whitespace-pre"
              >
                {char}
              </motion.span>
            ))}
          </span>
        </span>
      ) : (
        children
      )}
    </motion.a>
  );
}
