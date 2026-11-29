"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HUMAN_CARDS } from "@/data/portfolio";

export function RolodexCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const total = HUMAN_CARDS.length;

  const goTo = (nextIndex: number) => {
    const wrapped = (nextIndex + total) % total;
    setDirection(nextIndex > activeIndex ? 1 : -1);
    setActiveIndex(wrapped);
  };

  const current = HUMAN_CARDS[activeIndex];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="micro-label text-[#9a9aa0]">
          The Human Behind the Screen · Rolodex
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            aria-label="Previous card"
            className="w-8 h-8 rounded-full border border-white/15 inline-flex items-center justify-center text-white/75 hover:text-white hover:border-white/40 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-mono text-[0.6875rem] text-[#9a9aa0] min-w-[3.5rem] text-center">
            {current.index}
          </span>
          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            aria-label="Next card"
            className="w-8 h-8 rounded-full border border-white/15 inline-flex items-center justify-center text-white/75 hover:text-white hover:border-white/40 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3D Rolodex Deck */}
      <div
        className="relative h-[220px] sm:h-[200px]"
        style={{ perspective: 1100 }}
      >
        {/* Background stacked cards for tactile Rolodex depth */}
        <div
          aria-hidden="true"
          className="absolute inset-x-4 top-3 bottom-0 rounded border border-white/[0.06] bg-[#111113] translate-y-2 scale-[0.96] opacity-50 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-2 top-1.5 bottom-0 rounded border border-white/[0.09] bg-[#131315] translate-y-1 scale-[0.98] opacity-75 pointer-events-none"
        />

        <AnimatePresence mode="popLayout" custom={direction}>
          <motion.div
            key={current.id}
            custom={direction}
            initial={{
              rotateX: direction > 0 ? -55 : 55,
              y: direction > 0 ? 28 : -28,
              opacity: 0,
              scale: 0.94,
            }}
            animate={{
              rotateX: 0,
              y: 0,
              opacity: 1,
              scale: 1,
            }}
            exit={{
              rotateX: direction > 0 ? 55 : -55,
              y: direction > 0 ? -24 : 24,
              opacity: 0,
              scale: 0.94,
            }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 24,
            }}
            onClick={() => goTo(activeIndex + 1)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                goTo(activeIndex + 1);
              }
            }}
            aria-label={`${current.title} — click to flip to next card`}
            className="absolute inset-0 bg-[#151517] border border-white/15 hover:border-white/30 rounded p-6 flex flex-col justify-between cursor-pointer select-none shadow-[0_18px_40px_rgba(0,0,0,0.45)] transition-colors"
            style={{ transformOrigin: "50% 100%" }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[1.05rem] font-semibold text-white flex items-center gap-2">
                  <span>{current.emoji}</span>
                  <span>{current.title}</span>
                </div>
                <div className="font-mono text-[0.65rem] tracking-[0.06em] uppercase text-[#9a9aa0] mt-1">
                  {current.subtitle}
                </div>
              </div>
              <span className="font-mono text-[0.65rem] tracking-[0.08em] uppercase text-white/40">
                Flip ↻
              </span>
            </div>

            <p className="text-[0.9rem] leading-[1.6] text-[#c4c4ca] max-w-[54ch]">
              {current.text}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Quick-jump Rolodex tabs */}
      <div className="flex flex-wrap gap-2 pt-1">
        {HUMAN_CARDS.map((card, i) => {
          const isActive = i === activeIndex;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => goTo(i)}
              className={`font-mono text-[0.65rem] tracking-[0.06em] uppercase px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                isActive
                  ? "bg-white text-[#0b0b0c] border-white font-medium"
                  : "bg-transparent text-[#9a9aa0] border-white/15 hover:border-white/40 hover:text-white"
              }`}
            >
              {card.emoji} {card.title}
            </button>
          );
        })}
      </div>
    </div>
  );
}
