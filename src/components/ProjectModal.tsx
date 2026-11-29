"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ProjectItem } from "@/data/portfolio";
import { MagneticLink } from "./MagneticLink";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-[100] bg-black/65 backdrop-blur-sm flex items-center justify-center p-5"
        >
          <motion.div
            key="modal-panel"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white text-[#0b0b0c] w-full max-w-[620px] rounded-md p-[clamp(1.5rem,3.5vw,2.5rem)] shadow-[0_24px_64px_rgba(0,0,0,0.28)]"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <span className="micro-label text-[#66666b]">
                  {project.modalMeta}
                </span>
                <h3
                  id="modal-project-title"
                  className="text-[1.65rem] font-bold tracking-[-0.025em] mt-1"
                >
                  {project.title}
                </h3>
              </div>
              <button
                onClick={onClose}
                aria-label="Close project details"
                className="w-8 h-8 rounded-full border border-black/15 inline-flex items-center justify-center text-sm hover:bg-[#f5f5f5] transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-[0.96rem] leading-[1.7] text-[#66666b] mb-6">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-7">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[0.6875rem] px-2.5 py-1 bg-[#f5f5f5] rounded-full text-[#0b0b0c]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <MagneticLink
                href={project.url}
                external
                className="px-4 py-2.5 rounded-full font-mono text-[0.6875rem] tracking-[0.06em] uppercase bg-[#0b0b0c] text-white border border-[#0b0b0c]"
              >
                {project.cta}
              </MagneticLink>
              {project.liveUrl && (
                <MagneticLink
                  href={project.liveUrl}
                  external
                  className="px-4 py-2.5 rounded-full font-mono text-[0.6875rem] tracking-[0.06em] uppercase text-[#0b0b0c] border border-black/15 hover:border-[#0b0b0c]"
                >
                  Visit Live Site ↗
                </MagneticLink>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
