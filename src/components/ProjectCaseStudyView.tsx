import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import type { Project } from "@/types";
import { ProjectArtwork } from "@/components/editorial/ProjectArtwork";

interface ProjectCaseStudyViewProps {
  project: Project;
  prevProject?: { title: string; href: string };
  nextProject?: { title: string; href: string };
}

export function ProjectCaseStudyView({
  project,
  prevProject,
  nextProject,
}: ProjectCaseStudyViewProps) {
  const externalSite = project.relatedWebsite || project.demoUrl;
  const rankLabel = String(project.rank).padStart(2, "0");

  return (
    <div className="min-h-screen bg-[#F5F3EF] text-[#111111] selection:bg-[#ED252D] selection:text-[#F5F3EF] pb-24">
      {/* Top Header Bar */}
      <header className="sticky top-[3px] z-40 bg-[#F5F3EF]/90 backdrop-blur-md border-b border-[#111111]/15">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#111111] hover:text-[#ED252D] transition-colors font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex items-center gap-3">
            {project.status && (
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 bg-[#111111] text-[#F5F3EF] text-[10px] font-mono uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ED252D]" />
                <span>{project.status}</span>
              </span>
            )}
            <Link
              href="/projects"
              className="text-xs font-mono text-[#57534E] hover:text-[#ED252D] transition-colors uppercase tracking-wider"
            >
              All Projects
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-14">
        {/* Hero Header */}
        <section className="space-y-5 pb-8 border-b border-[#111111]/15">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#111111]/20 bg-[#ECE8DF] text-xs font-mono text-[#111111]">
            <span className="text-[#ED252D] font-bold">{rankLabel} {"//"}</span>
            <span>{project.wheelCategory ?? project.category}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading tracking-tight text-[#111111] uppercase">
            {project.title}<span className="text-[#ED252D]">.</span>
          </h1>

          <p className="text-lg sm:text-xl text-[#ED252D] font-semibold leading-relaxed">
            {project.tagline}
          </p>

          <p className="text-sm sm:text-base text-[#262523] leading-relaxed max-w-3xl">
            {project.fullDescription}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {project.tags.map((tag) => (
              <span key={tag} className="editorial-pill">
                {tag}
              </span>
            ))}
          </div>

          {(externalSite || project.repoUrl || project.githubUrl) && (
            <div className="flex flex-wrap items-center gap-3 pt-3">
              {externalSite && (
                <a
                  href={externalSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#ED252D] hover:bg-[#111111] text-[#F5F3EF] font-mono uppercase tracking-[0.14em] font-semibold text-xs transition-colors"
                >
                  <span>
                    {project.relatedWebsite ? "Visit Midnight Builds" : "Visit Live Website"}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {(project.repoUrl || project.githubUrl) && (
                <a
                  href={project.repoUrl || project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#111111] hover:bg-[#111111] hover:text-[#F5F3EF] text-[#111111] text-xs font-mono uppercase tracking-[0.12em] font-semibold transition-colors bg-[#F5F3EF]"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          )}
        </section>

        {/* Problem Statement & Vision */}
        {(project.problemStatement || project.vision) && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.problemStatement && (
              <div className="p-6 border border-[#111111] bg-[#ECE8DF] space-y-2.5">
                <div className="text-xs font-mono uppercase tracking-wider text-[#ED252D] font-semibold">
                  Problem Statement
                </div>
                {project.coreProblem && (
                  <div className="text-sm font-medium text-[#111111] italic">
                    {project.coreProblem}
                  </div>
                )}
                <p className="text-sm text-[#262523] leading-relaxed">{project.problemStatement}</p>
              </div>
            )}

            {project.vision && (
              <div className="p-6 border border-[#111111] bg-[#F5F3EF] space-y-2.5">
                <div className="text-xs font-mono uppercase tracking-wider text-[#111111] font-semibold">
                  Product Vision
                </div>
                <p className="text-sm text-[#262523] leading-relaxed">{project.vision}</p>
              </div>
            )}
          </section>
        )}

        {/* Graphic Interface Visual */}
        <section className="space-y-4">
          <div className="space-y-1">
            <div className="text-xs font-mono uppercase tracking-wider text-[#ED252D] font-semibold">
              01 {"//"} SYSTEM SCHEMATIC &amp; WORKFLOW
            </div>
            <h2 className="text-2xl font-bold font-heading uppercase text-[#111111]">
              Visual Overview
            </h2>
          </div>
          <div className="w-full h-64 sm:h-80 border-2 border-[#111111] overflow-hidden shadow-[6px_6px_0px_#ED252D]">
            <ProjectArtwork projectId={project.id} />
          </div>
        </section>

        {/* Key Features */}
        {(project.features?.length || project.highlights.length > 0) && (
          <section className="space-y-4">
            <div className="text-xs font-mono uppercase tracking-wider text-[#ED252D] font-semibold">
              02 {"//"} CORE CAPABILITIES
            </div>
            <h2 className="text-2xl font-bold font-heading uppercase text-[#111111]">
              Key Features &amp; Scope
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {(project.features ?? project.highlights).map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 border border-[#111111]/20 bg-[#ECE8DF]/55 flex items-start gap-3"
                >
                  <span className="text-xs font-mono text-[#ED252D] font-bold mt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="text-xs sm:text-sm text-[#262523] leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Technical Architecture Layers */}
        {project.architectureLayers && project.architectureLayers.length > 0 && (
          <section className="space-y-4">
            <div className="text-xs font-mono uppercase tracking-wider text-[#ED252D] font-semibold">
              03 {"//"} TECHNICAL ARCHITECTURE
            </div>
            <h2 className="text-2xl font-bold font-heading uppercase text-[#111111]">
              Architecture Breakdown
            </h2>
            <div className="space-y-3.5">
              {project.architectureLayers.map((layer, idx) => (
                <div key={idx} className="p-5 border border-[#111111] bg-[#F5F3EF]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2 pb-2 border-b border-[#111111]/12">
                    <h3 className="text-base font-bold font-heading uppercase text-[#111111] flex items-center gap-2">
                      <span className="text-[#ED252D] font-mono text-xs">0{idx + 1}.</span>
                      <span>{layer.layer}</span>
                    </h3>
                    <span className="text-xs font-mono text-[#57534E]">{layer.description}</span>
                  </div>
                  <ul className="space-y-1.5 mt-3 text-xs sm:text-sm text-[#262523]">
                    {layer.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-2">
                        <span className="text-[#ED252D] shrink-0">▹</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Engineering Challenges */}
        {project.challenges && project.challenges.length > 0 && (
          <section className="space-y-4">
            <div className="text-xs font-mono uppercase tracking-wider text-[#ED252D] font-semibold">
              04 {"//"} ENGINEERING DECISIONS
            </div>
            <h2 className="text-2xl font-bold font-heading uppercase text-[#111111]">
              Challenges &amp; Solutions
            </h2>
            <div className="space-y-3.5">
              {project.challenges.map((item, idx) => (
                <div key={idx} className="p-5 border border-[#111111]/20 bg-[#ECE8DF]/60 space-y-2">
                  <div className="text-sm font-bold text-[#111111] flex items-center gap-2">
                    <span className="text-[#ED252D] font-mono text-xs">
                      CHALLENGE {idx + 1}:
                    </span>
                    <span>{item.challenge}</span>
                  </div>
                  <div className="text-xs sm:text-sm text-[#262523] leading-relaxed pl-3 border-l-2 border-[#ED252D]">
                    <strong className="text-[#111111] block mb-0.5">Approach:</strong>
                    {item.solution}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Implementation Status */}
        {project.statusBreakdown && (
          <section className="p-6 border border-[#111111] bg-[#ECE8DF] space-y-4">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#ED252D] font-semibold">
                05 {"//"} IMPLEMENTATION STATUS
              </div>
              <h2 className="text-xl font-bold font-heading uppercase text-[#111111] mt-0.5">
                Current Scope vs. Planned Work
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 border border-[#111111]/20 bg-[#F5F3EF] space-y-2">
                <div className="text-xs font-mono font-bold text-[#111111] uppercase flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#ED252D]" />
                  <span>Implemented Foundation</span>
                </div>
                <ul className="space-y-1.5 text-xs text-[#262523]">
                  {project.statusBreakdown.implemented.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-[#ED252D]">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 border border-[#111111]/20 bg-[#F5F3EF] space-y-2">
                <div className="text-xs font-mono font-bold text-[#57534E] uppercase flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#ED252D]" />
                  <span>Planned / Roadmap</span>
                </div>
                <ul className="space-y-1.5 text-xs text-[#57534E]">
                  {project.statusBreakdown.planned.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-[#111111]">○</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* Bottom Case Study Navigation */}
        <div className="pt-6 border-t border-[#111111]/15 flex flex-wrap items-center justify-between gap-4 text-xs font-mono uppercase tracking-wider">
          <Link
            href={prevProject ? prevProject.href : "/projects"}
            className="inline-flex items-center gap-1.5 text-[#57534E] hover:text-[#111111] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{prevProject ? `Previous: ${prevProject.title}` : "All Projects"}</span>
          </Link>

          <Link
            href={nextProject ? nextProject.href : "/projects"}
            className="inline-flex items-center gap-1.5 text-[#ED252D] hover:text-[#111111] font-semibold transition-colors"
          >
            <span>{nextProject ? `Next: ${nextProject.title}` : "Explore All Projects"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </main>
    </div>
  );
}
