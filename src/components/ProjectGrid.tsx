"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ALL_REPOSITORIES,
  PROJECTS,
  PROFILE,
  type ProjectItem,
} from "@/data/portfolio";
import { WebGLDistortionCanvas } from "./WebGLDistortionCanvas";
import { ProjectArtwork } from "./ProjectArtwork";
import { ProjectModal } from "./ProjectModal";
import { RollingText } from "./RollingText";

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  const isLight = project.theme === "light";

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.65,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(project);
        }
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setHovered(false);
        setMousePos({ x: 0.5, y: 0.5 });
      }}
      tabIndex={0}
      role="button"
      aria-label={`View ${project.title} project`}
      className={`group relative aspect-[4/4.2] overflow-hidden rounded-2xl flex flex-col justify-between cursor-pointer transition-shadow duration-500 hover:shadow-[0_28px_56px_rgba(11,11,12,0.16)] ${
        isLight ? "text-[#0b0b0c]" : "text-white"
      }`}
    >
      {/* WebGL Background + Optional Image + Artwork — scales 1.05 on hover */}
      <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
        {project.backgroundImage && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.backgroundImage}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/85" />
          </>
        )}
        <WebGLDistortionCanvas
          primaryColor={project.shaderColors.primary}
          secondaryColor={project.shaderColors.secondary}
          accentColor={project.shaderColors.accent}
          hovered={hovered}
          mousePos={mousePos}
          className={project.backgroundImage ? "opacity-45 mix-blend-screen" : ""}
        />
        <ProjectArtwork id={project.id} />
      </div>

      {/* Gloss */}
      <div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 50%)",
        }}
      />

      {/* Top Bar — title + ↗ icon */}
      <div className="relative z-10 flex items-start justify-between p-[clamp(1.25rem,2.2vw,1.75rem)]">
        <h2 className="text-[clamp(1rem,1.35vw,1.25rem)] font-semibold tracking-[-0.02em] leading-tight max-w-[70%]">
          {project.title}
        </h2>
        <span
          aria-hidden="true"
          className="w-8 h-8 rounded-full border border-current/50 inline-flex items-center justify-center text-sm shrink-0 opacity-70 transition-all duration-300 group-hover:rotate-45 group-hover:opacity-100"
        >
          ↗
        </span>
      </div>

      {/* Bottom Bar — pill tags */}
      <div className="relative z-10 flex flex-wrap items-end gap-2 p-[clamp(1.25rem,2.2vw,1.75rem)]">
        {project.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className={`font-mono text-[0.6rem] tracking-[0.08em] uppercase px-2.5 py-1 rounded-full border ${
              isLight
                ? "border-[#0b0b0c]/20 bg-[#0b0b0c]/5"
                : "border-white/20 bg-white/10"
            }`}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export function ProjectGrid() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [viewMode, setViewMode] = useState<"pinned" | "all">("pinned");

  return (
    <section
      id="work"
      className="relative z-10 bg-white"
    >
      <div className="w-full max-w-[1440px] mx-auto px-[clamp(1.25rem,3.5vw,3rem)] pt-[clamp(2rem,4vw,3.5rem)] pb-[clamp(3.5rem,6vw,5.5rem)]">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-black/10">
          <span className="micro-label text-[#66666b]">
            {viewMode === "pinned"
              ? "Pinned Repositories"
              : "All Public Repositories"}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode("pinned")}
              className={`font-mono text-[0.6875rem] tracking-[0.08em] uppercase px-3 py-1 rounded-full border transition-colors cursor-pointer ${
                viewMode === "pinned"
                  ? "bg-[#0b0b0c] text-white border-[#0b0b0c]"
                  : "text-[#66666b] border-black/15 hover:text-[#0b0b0c]"
              }`}
            >
              Pinned
            </button>
            <button
              type="button"
              onClick={() => setViewMode("all")}
              className={`font-mono text-[0.6875rem] tracking-[0.08em] uppercase px-3 py-1 rounded-full border transition-colors cursor-pointer ${
                viewMode === "all"
                  ? "bg-[#0b0b0c] text-white border-[#0b0b0c]"
                  : "text-[#66666b] border-black/15 hover:text-[#0b0b0c]"
              }`}
            >
              All ({String(ALL_REPOSITORIES.length).padStart(2, "0")})
            </button>
          </div>
        </div>

        {viewMode === "pinned" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[clamp(0.75rem,1.4vw,1.25rem)]">
            {PROJECTS.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        ) : (
          <div className="divide-y divide-black/10 border-b border-black/10">
            {ALL_REPOSITORIES.map((repo, idx) => (
              <div
                key={repo.name}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-4">
                  <span className="font-mono text-[0.72rem] text-[#66666b] pt-1">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[1.1rem] font-semibold tracking-[-0.015em] text-[#0b0b0c] hover:underline"
                      >
                        {repo.name}
                      </a>
                      {repo.pinned && (
                        <span className="font-mono text-[0.6rem] tracking-[0.08em] uppercase px-2 py-0.5 rounded-full bg-[#0b0b0c] text-white">
                          Pinned
                        </span>
                      )}
                      <span className="font-mono text-[0.65rem] tracking-[0.06em] uppercase text-[#66666b]">
                        {repo.language}
                      </span>
                    </div>
                    <p className="text-[0.9rem] text-[#66666b] mt-1 max-w-[64ch]">
                      {repo.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 pl-8 sm:pl-0 shrink-0">
                  {repo.homepage && (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[0.6875rem] tracking-[0.06em] uppercase px-3 py-1.5 rounded-full border border-black/15 hover:border-[#0b0b0c] transition-colors"
                    >
                      Live ↗
                    </a>
                  )}
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[0.6875rem] tracking-[0.06em] uppercase px-3 py-1.5 rounded-full bg-[#0b0b0c] text-white"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6">
          <RollingText
            as="a"
            href={PROFILE.githubUrl}
            external
            className="font-mono text-[0.6875rem] tracking-[0.08em] uppercase text-[#66666b] hover:text-[#0b0b0c] transition-colors"
          >
            View all repositories on GitHub →
          </RollingText>
        </div>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
}
