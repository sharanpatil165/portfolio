"use client";

import { motion } from "framer-motion";
import {
  CURRENTLY,
  PROFILE,
  SKILLS,
} from "@/data/portfolio";
import { RolodexCarousel } from "./RolodexCarousel";

const EASE = [0.22, 1, 0.36, 1] as const;

export function DarkEditorialBand() {
  return (
    <section
      id="about"
      className="relative z-10 bg-[#0b0b0c] text-white py-[clamp(4rem,7vw,6.5rem)]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-[clamp(1.25rem,3.5vw,3rem)]">
        {/* About / Skills / Currently */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.55fr_0.75fr_0.75fr] gap-[clamp(2rem,4vw,4rem)] items-start"
        >
          <div className="sm:col-span-2 lg:col-span-1">
            <span className="micro-label text-[#9a9aa0] block mb-4">
              About Me
            </span>
            <p className="text-[clamp(1.15rem,1.9vw,1.55rem)] font-medium leading-[1.42] tracking-[-0.02em] text-white mb-5 max-w-[44ch]">
              I was twelve when I first asked, &ldquo;how does a calculator know
              what 2 + 2 is?&rdquo; Nobody gave me a satisfying answer — so I
              decided to find out for myself.
            </p>
            <p className="text-[0.94rem] leading-[1.75] text-[#9a9aa0] max-w-[54ch] mb-4">
              My name is{" "}
              <strong className="text-white font-medium">
                {PROFILE.fullName}
              </strong>{" "}
              — everyone calls me{" "}
              <strong className="text-white font-medium">Sharan</strong> (or{" "}
              {PROFILE.nickname}). I&apos;m a first-year BTech Computer Science
              student at{" "}
              <strong className="text-white font-medium">
                {PROFILE.college}
              </strong>
              , Kalaburagi. I started with C — raw, close to the metal — and
              loved how it made me think about every byte and every loop.
            </p>
            <p className="text-[0.94rem] leading-[1.75] text-[#9a9aa0] max-w-[54ch]">
              Right now I&apos;m deep in the fundamentals: algorithms, pointers,
              recursion, and building small things that actually run.
            </p>
            <blockquote className="mt-6 pl-4 border-l-2 border-white/25 text-[0.95rem] italic text-white/85 max-w-[46ch]">
              &ldquo;The best programs aren&apos;t just correct — they tell you
              something about the person who wrote them.&rdquo;
            </blockquote>
          </div>

          <div>
            <span className="micro-label text-[#9a9aa0] block mb-4">
              Skills &amp; Focus
            </span>
            <ul className="flex flex-col gap-2.5">
              {SKILLS.map((skill) => (
                <li
                  key={skill.name}
                  className="text-[0.92rem] text-white/90 leading-[1.4]"
                >
                  {skill.name}
                  <span className="block font-mono text-[0.65rem] text-[#9a9aa0] mt-0.5">
                    {skill.note}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="micro-label text-[#9a9aa0] block mb-4">
              Currently
            </span>
            <ul className="flex flex-col gap-2.5">
              {CURRENTLY.map((item) => (
                <li
                  key={item.label}
                  className="text-[0.92rem] text-white/90 leading-[1.4]"
                >
                  {item.label}
                  <span className="block font-mono text-[0.65rem] text-[#9a9aa0] mt-0.5">
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <div id="education" className="h-px bg-white/12 my-[clamp(2.5rem,4vw,3.5rem)]" />

        {/* Education + Rolodex */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="grid grid-cols-1 lg:grid-cols-[1.05fr_1.95fr] gap-[clamp(2rem,4vw,4rem)] items-start"
        >
          <div>
            <span className="micro-label text-[#9a9aa0] block mb-4">
              Education
            </span>
            <div className="bg-[#151517] border border-white/12 p-6 rounded-xl">
              <div className="text-[1.1rem] font-semibold text-white mb-1.5 tracking-[-0.015em]">
                {PROFILE.degree}
              </div>
              <div className="text-[0.875rem] text-[#9a9aa0] mb-3">
                {PROFILE.college} — Kalaburagi, Karnataka
              </div>
              <div className="font-mono text-[0.6875rem] tracking-[0.08em] text-white/60">
                {PROFILE.degreeYears}
              </div>
            </div>
          </div>

          <RolodexCarousel />
        </motion.div>
      </div>
    </section>
  );
}
