"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ExternalLink, Eye } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { projectsData } from "@/data/projects";
import type { Project } from "@/types";
import { ProjectModal } from "./ProjectModal";
import { ProjectArtwork } from "@/components/editorial/ProjectArtwork";
import {
  EditorialSectionHeader,
  MagneticWrapper,
  SWISS_EASE,
} from "@/components/editorial/MotionPrimitives";

export function Projects() {
  const prefersReduced = useReducedMotion();
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const [flagship, ...otherProjects] = projectsData;

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 relative bg-[#ECE8DF]/45 text-[#111111] border-b border-[#111111]/15 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <EditorialSectionHeader
          index="02"
          label="SELECTED WORK"
          title="Things I've Built"
          subtitle="Four real-world products and engineering systems across AI voice orchestration, emergency healthtech, fitness nutrition, and gym operations."
          rightSlot={
            <MagneticWrapper strength={0.18}>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#111111] bg-[#F5F3EF] hover:bg-[#111111] hover:text-[#F5F3EF] text-xs font-mono uppercase tracking-[0.14em] font-semibold transition-colors"
              >
                <span>Open 3D Index Wheel</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </MagneticWrapper>
          }
        />

        {/* Flagship Editorial Spotlight Card: 01 / CYPHER OS */}
        {flagship && (
          <motion.article
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: SWISS_EASE }}
            className="group mb-10 border-2 border-[#111111] bg-[#F5F3EF] transition-all duration-300 hover:shadow-[8px_8px_0px_#ED252D]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Custom Visual Artwork Column */}
              <div className="lg:col-span-6 relative min-h-[240px] sm:min-h-[300px] border-b lg:border-b-0 lg:border-r border-[#111111] overflow-hidden bg-[#111111]">
                <ProjectArtwork projectId={flagship.id} />
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 bg-[#ED252D] text-[#F5F3EF] text-[10px] font-mono uppercase tracking-[0.18em] font-semibold">
                  <span>01</span>
                  <span>/</span>
                  <span>Flagship Project</span>
                </div>
              </div>

              {/* Project Details Column */}
              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#ED252D] font-semibold">
                      {flagship.wheelCategory ?? flagship.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveModalProject(flagship)}
                      className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#57534E] hover:text-[#111111] transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick Spec</span>
                    </button>
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-bold font-heading text-[#111111] uppercase tracking-tight">
                    {flagship.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#262523] leading-relaxed">
                    {flagship.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {(flagship.wheelTags ?? flagship.tags).map((tag) => (
                      <span key={tag} className="editorial-pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Verified Actions */}
                <div className="pt-5 border-t border-[#111111]/12 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={flagship.caseStudyUrl}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] hover:bg-[#ED252D] text-[#F5F3EF] text-xs font-mono uppercase tracking-[0.14em] font-semibold transition-colors"
                  >
                    <span>Explore Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <div className="flex items-center gap-2.5">
                    {flagship.githubUrl && (
                      <a
                        href={flagship.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#111111]/25 hover:border-[#111111] text-xs font-mono text-[#111111] transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {flagship.demoUrl && (
                      <a
                        href={flagship.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#111111]/25 hover:border-[#ED252D] hover:text-[#ED252D] text-xs font-mono text-[#111111] transition-colors"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* Balanced 3-Column Row for Projects 02 — 04 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {otherProjects.map((project, idx) => {
            const externalUrl = project.relatedWebsite || project.demoUrl;
            const rankStr = String(project.rank).padStart(2, "0");

            return (
              <motion.article
                key={project.id}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: SWISS_EASE }}
                className="group editorial-card flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Custom Graphic Visual Header */}
                  <div className="relative h-48 sm:h-52 border-b border-[#111111]/15 overflow-hidden bg-[#ECE8DF]">
                    <ProjectArtwork projectId={project.id} />
                    <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#111111] text-[#F5F3EF] text-[10px] font-mono uppercase tracking-[0.16em]">
                      {rankStr} {"//"} {project.wheelCategory ?? project.category}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 sm:p-7 space-y-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-2xl font-bold font-heading text-[#111111] uppercase tracking-tight group-hover:text-[#ED252D] transition-colors">
                        {project.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setActiveModalProject(project)}
                        aria-label={`Quick view specification for ${project.title}`}
                        className="p-1.5 border border-[#111111]/20 hover:border-[#ED252D] hover:text-[#ED252D] text-[#57534E] transition-colors cursor-pointer shrink-0"
                        title="Quick View Spec"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-sm text-[#262523] leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {(project.wheelTags ?? project.tags).slice(0, 8).map((tag) => (
                        <span key={tag} className="editorial-pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="px-6 sm:px-7 py-4 border-t border-[#111111]/12 bg-[#ECE8DF]/40 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={project.caseStudyUrl}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#111111] hover:text-[#ED252D] transition-colors"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} on GitHub`}
                        title="GitHub"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#111111]/20 hover:border-[#111111] text-[11px] font-mono text-[#111111] transition-colors bg-[#F5F3EF]"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {externalUrl && (
                      <a
                        href={externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#ED252D] hover:bg-[#111111] text-[#F5F3EF] text-[11px] font-mono transition-colors"
                      >
                        <span>{project.relatedWebsite ? "Website" : "Demo"}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal project={activeModalProject} onClose={() => setActiveModalProject(null)} />
    </section>
  );
}
