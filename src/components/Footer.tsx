"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";
import { MagneticLink } from "./MagneticLink";

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-white text-[#0b0b0c] pt-[clamp(3.5rem,6vw,5.5rem)] pb-[clamp(1.5rem,3vw,2.5rem)]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-[clamp(1.25rem,3.5vw,3rem)]">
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
            <ul className="flex flex-col gap-2 text-[0.92rem] font-medium">
              <li>
                <MagneticLink
                  href={PROFILE.githubUrl}
                  external
                  staggerText={false}
                  strength={0.18}
                  className="hover:opacity-55 transition-opacity"
                >
                  GitHub — sharanpatil165
                </MagneticLink>
              </li>
              <li>
                <MagneticLink
                  href={PROFILE.linkedinUrl}
                  external
                  staggerText={false}
                  strength={0.18}
                  className="hover:opacity-55 transition-opacity"
                >
                  LinkedIn — Sharanabasappa Patil
                </MagneticLink>
              </li>
              <li>
                <MagneticLink
                  href={PROFILE.instagramUrl}
                  external
                  staggerText={false}
                  strength={0.18}
                  className="hover:opacity-55 transition-opacity"
                >
                  Instagram — @sharan_patil65
                </MagneticLink>
              </li>
            </ul>
          </div>

          <div>
            <span className="micro-label text-[#66666b] block mb-3.5">
              Pages
            </span>
            <ul className="flex flex-col gap-2 text-[0.92rem] font-medium">
              <li>
                <MagneticLink
                  href="#top"
                  staggerText={false}
                  strength={0.18}
                  className="hover:opacity-55 transition-opacity"
                >
                  Home
                </MagneticLink>
              </li>
              <li>
                <MagneticLink
                  href="#work"
                  staggerText={false}
                  strength={0.18}
                  className="hover:opacity-55 transition-opacity"
                >
                  Selected Work
                </MagneticLink>
              </li>
              <li>
                <MagneticLink
                  href="#about"
                  staggerText={false}
                  strength={0.18}
                  className="hover:opacity-55 transition-opacity"
                >
                  About &amp; Skills
                </MagneticLink>
              </li>
              <li>
                <MagneticLink
                  href="#education"
                  staggerText={false}
                  strength={0.18}
                  className="hover:opacity-55 transition-opacity"
                >
                  Education
                </MagneticLink>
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
            <ul className="flex flex-col gap-2 text-[0.92rem] font-medium">
              <li>
                <span>{PROFILE.fullLocation}</span>
              </li>
              <li>
                <MagneticLink
                  href={PROFILE.linkedinUrl}
                  external
                  className="hover:opacity-55 transition-opacity"
                >
                  Say hello on LinkedIn →
                </MagneticLink>
              </li>
            </ul>
          </div>
        </motion.div>

        <div className="text-[clamp(2.85rem,15.1vw,13.75rem)] font-extrabold tracking-[-0.05em] leading-[0.86] text-[#0b0b0c] whitespace-nowrap select-none mb-5">
          {PROFILE.name}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-black/10">
          <span className="micro-label text-[#66666b]">
            © 2025 {PROFILE.name} · Rough draft in progress
          </span>
          <MagneticLink
            href="#top"
            className="micro-label text-[#66666b] hover:text-[#0b0b0c] transition-colors"
          >
            Back to top ↑
          </MagneticLink>
        </div>
      </div>
    </footer>
  );
}
