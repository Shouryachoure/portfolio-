"use client";

import React, { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { WorksWheel, type WorksWheelItem } from "@/components/ui/works-wheel";
import { projectsData } from "@/data/projects";
import { DrawingRule, MagneticWrapper } from "@/components/editorial/MotionPrimitives";

export default function ProjectsArchivePage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [turnRequest, setTurnRequest] = useState<{ index: number; nonce: number } | undefined>(
    undefined,
  );

  const wheelItems: WorksWheelItem[] = useMemo(
    () =>
      projectsData.map((project) => ({
        title: project.title,
        image: project.coverImage ?? "/projects/cypher-os.svg",
        href: project.caseStudyUrl,
      })),
    [],
  );

  const activeProject = projectsData[activeIndex] ?? projectsData[0];

  const handleSelectIndex = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(index, projectsData.length - 1));
    setActiveIndex(clamped);
    setTurnRequest((prev) => ({
      index: clamped,
      nonce: (prev?.nonce ?? 0) + 1,
    }));
  }, []);

  const handleStep = useCallback(
    (delta: number) => {
      const next = (activeIndex + delta + projectsData.length) % projectsData.length;
      handleSelectIndex(next);
    },
    [activeIndex, handleSelectIndex],
  );

  return (
    <div className="min-h-screen bg-[#F5F3EF] text-[#111111] selection:bg-[#ED252D] selection:text-[#F5F3EF] overflow-x-clip">
      {/* Top Bar */}
      <header className="sticky top-[3px] z-40 bg-[#F5F3EF]/90 backdrop-blur-md border-b border-[#111111]/15">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#111111] hover:text-[#ED252D] transition-colors font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Portfolio</span>
          </Link>

          <div className="flex items-center gap-3 text-xs font-mono text-[#57534E]">
            <span className="hidden sm:inline uppercase tracking-wider">ARCHIVE INDEX</span>
            <span className="px-2.5 py-0.5 bg-[#111111] text-[#F5F3EF] font-semibold">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(projectsData.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-20 space-y-8">
        {/* Page Header */}
        <section className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#ED252D] font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#ED252D]" />
                <span>SELECTED WORK / 2026</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading tracking-tight text-[#111111] uppercase">
                Things I&apos;ve Built<span className="text-[#ED252D]">.</span>
              </h1>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                A collection of products, experiments and engineering projects built around solving
                real-world problems.
              </p>
            </div>

            <div className="flex items-center gap-2.5 text-xs font-mono text-[#57534E] shrink-0">
              <span className="inline-block w-2 h-2 rounded-full bg-[#ED252D]" />
              <span>Scroll or drag to explore projects.</span>
            </div>
          </div>

          <DrawingRule color="rgba(237, 37, 45, 0.45)" dotColor="#ED252D" withCenterDot />
        </section>

        {/* Interactive 3D Works Wheel */}
        <section
          aria-label="Interactive projects wheel"
          className="relative border-2 border-[#111111] bg-[#ECE8DF]/45 overflow-hidden shadow-[6px_6px_0px_#111111]"
        >
          <WorksWheel
            items={wheelItems}
            label="Selected Work"
            action="Explore Project"
            onActiveChange={setActiveIndex}
            activeRequest={turnRequest}
            className="h-[26rem] sm:h-[34rem] lg:h-[38rem]"
          />
        </section>

        {/* Synchronized Active Project Strip */}
        <section
          aria-live="polite"
          className="border border-[#111111] bg-[#ECE8DF]/60 p-6 sm:p-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
                <span className="text-[#ED252D] font-semibold">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {activeProject.wheelCategory ?? activeProject.category}
                </span>
                {activeProject.id === "cypher-os" && (
                  <span className="px-2.5 py-0.5 bg-[#ED252D] text-[#F5F3EF] text-[10px] uppercase tracking-wider font-semibold">
                    Flagship
                  </span>
                )}
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold font-heading tracking-tight text-[#111111] uppercase">
                {activeProject.title}
              </h2>

              <p className="text-sm sm:text-base text-[#262523] leading-relaxed">
                {activeProject.description}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {(activeProject.wheelTags ?? activeProject.tags).map((tag) => (
                  <span key={tag} className="editorial-pill">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 lg:items-end shrink-0">
              <div className="flex flex-wrap items-center gap-3">
                <MagneticWrapper strength={0.18}>
                  <Link
                    href={activeProject.caseStudyUrl}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#ED252D] hover:bg-[#111111] text-[#F5F3EF] text-xs font-mono uppercase tracking-[0.14em] font-semibold transition-colors"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </MagneticWrapper>

                {activeProject.relatedWebsite && (
                  <a
                    href={activeProject.relatedWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#111111] bg-[#F5F3EF] hover:bg-[#111111] hover:text-[#F5F3EF] text-[#111111] text-xs font-mono uppercase tracking-[0.12em] font-semibold transition-colors"
                  >
                    <span>Midnight Builds</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              {/* Mobile & Accessibility Prev/Next + Project Stepper */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  aria-label="Previous project"
                  className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#111111]/25 hover:border-[#111111] text-xs font-mono text-[#111111] transition-colors cursor-pointer bg-[#F5F3EF]"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>

                <div className="flex items-center gap-1.5 px-1">
                  {projectsData.map((proj, idx) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => handleSelectIndex(idx)}
                      aria-label={`Select ${proj.title}`}
                      className={`h-2 transition-all cursor-pointer ${
                        idx === activeIndex
                          ? "w-6 bg-[#ED252D]"
                          : "w-2 bg-[#111111]/20 hover:bg-[#111111]/50"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  aria-label="Next project"
                  className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#111111]/25 hover:border-[#111111] text-xs font-mono text-[#111111] transition-colors cursor-pointer bg-[#F5F3EF]"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Direct Case Study Directory List */}
        <section className="pt-4 border-t border-[#111111]/15 space-y-4">
          <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#57534E]">
            DIRECT CASE STUDY INDEX
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {projectsData.map((project, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <Link
                  key={project.id}
                  href={project.caseStudyUrl}
                  onMouseEnter={() => handleSelectIndex(idx)}
                  className={`group p-4 border transition-all flex flex-col justify-between gap-3 ${
                    isSelected
                      ? "border-[#111111] bg-[#ECE8DF] shadow-[4px_4px_0px_#ED252D]"
                      : "border-[#111111]/15 bg-[#F5F3EF] hover:border-[#111111]"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono text-[#ED252D] font-semibold">
                      0{idx + 1} {"//"} {project.wheelCategory ?? project.category}
                    </div>
                    <div className="text-sm font-bold font-heading uppercase text-[#111111] group-hover:text-[#ED252D] transition-colors">
                      {project.title}
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1 text-[11px] font-mono text-[#57534E] group-hover:text-[#111111] transition-colors">
                    <span>Case Study</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
