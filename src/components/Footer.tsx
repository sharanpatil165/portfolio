"use client";

import { motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { PROFILE } from "@/data/portfolio";
import { RollingText } from "./RollingText";

export function Footer() {
  const lenis = useLenis();

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer
      id="contact"
      className="relative z-10 bg-white text-[#0b0b0c] pt-[clamp(3.5rem,6vw,5.5rem)] pb-[clamp(1.5rem,3vw,2.5rem)]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-[clamp(1.25rem,3.5vw,3rem)]">
        {/* 3-column links row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-[clamp(2rem,4vw,4rem)] mb-[clamp(3rem,6vw,5.5rem)]"
        >
          <div>
            <span className="micro-label text-[#66666b] block mb-3.5">
              Social
            </span>
            <ul className="flex flex-col gap-2.5 text-[0.92rem] font-medium">
              <li>
                <RollingText
                  as="a"
                  href={PROFILE.githubUrl}
                  external
                  className="hover:opacity-55 transition-opacity"
                >
                  GitHub — sharanpatil165
                </RollingText>
              </li>
              <li>
                <RollingText
                  as="a"
                  href={PROFILE.linkedinUrl}
                  external
                  className="hover:opacity-55 transition-opacity"
                >
                  LinkedIn — Sharanabasappa Patil
                </RollingText>
              </li>
              <li>
                <RollingText
                  as="a"
                  href={PROFILE.instagramUrl}
                  external
                  className="hover:opacity-55 transition-opacity"
                >
                  Instagram — @sharan_patil65
                </RollingText>
              </li>
            </ul>
          </div>

          <div>
            <span className="micro-label text-[#66666b] block mb-3.5">
              Pages
            </span>
            <ul className="flex flex-col gap-2.5 text-[0.92rem] font-medium">
              <li>
                <RollingText as="a" href="#top" className="hover:opacity-55 transition-opacity">
                  Home
                </RollingText>
              </li>
              <li>
                <RollingText as="a" href="#work" className="hover:opacity-55 transition-opacity">
                  Selected Work
                </RollingText>
              </li>
              <li>
                <RollingText as="a" href="#about" className="hover:opacity-55 transition-opacity">
                  About &amp; Skills
                </RollingText>
              </li>
              <li>
                <RollingText as="a" href="#education" className="hover:opacity-55 transition-opacity">
                  Education
                </RollingText>
              </li>
            </ul>
          </div>

          <div>
            <span className="micro-label text-[#66666b] block mb-3.5">
              Contact
            </span>
            <p className="text-[0.85rem] text-[#66666b] leading-[1.6] max-w-[30ch] mb-3">
              Code, anime theories, cricket takes, or anything interesting —
              I&apos;m always happy to talk.
            </p>
            <ul className="flex flex-col gap-2.5 text-[0.92rem] font-medium">
              <li>
                <span>{PROFILE.fullLocation}</span>
              </li>
              <li>
                <RollingText
                  as="a"
                  href={PROFILE.linkedinUrl}
                  external
                  className="hover:opacity-55 transition-opacity"
                >
                  Say hello on LinkedIn →
                </RollingText>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Edge-to-edge bold display name */}
        <div
          className="text-[clamp(3rem,15.5vw,14rem)] font-extrabold tracking-[-0.05em] leading-[0.86] text-[#0b0b0c] whitespace-nowrap select-none mb-5 w-full"
        >
          {PROFILE.name}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-black/10">
          <span className="micro-label text-[#66666b]">
            © 2025 {PROFILE.name} · Rough draft in progress
          </span>
          <RollingText
            as="button"
            onClick={scrollToTop}
            className="micro-label text-[#66666b] hover:text-[#0b0b0c] transition-colors cursor-pointer"
          >
            Back to top ↑
          </RollingText>
        </div>
      </div>
    </footer>
  );
}
