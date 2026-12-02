import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Sparkles,
  Mic,
  CheckCircle2,
  Clock,
  AlertTriangle,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { projectsData } from "@/data/projects";
import { ProjectArtwork } from "@/components/editorial/ProjectArtwork";

const cypherProject = projectsData.find((p) => p.id === "cypher-os")!;

export const metadata: Metadata = {
  title: "CYPHER OS — Case Study | Shourya Choure",
  description:
    "Architectural case study for CYPHER OS: an intelligent AI assistant and system interface focused on voice interaction, multi-model integration, agent orchestration and intelligent automation.",
};

export default function CypherOsCaseStudy() {
  return (
    <div className="min-h-screen bg-[#F5F3EF] text-[#111111] selection:bg-[#ED252D] selection:text-[#F5F3EF] pb-24">
      {/* Header */}
      <header className="sticky top-[3px] z-40 bg-[#F5F3EF]/90 backdrop-blur-md border-b border-[#111111]/15 py-3.5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#111111] hover:text-[#ED252D] transition-colors font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Portfolio</span>
          </Link>
          <span className="px-2.5 py-0.5 bg-[#ED252D] text-[#F5F3EF] text-[10px] font-mono uppercase tracking-wider font-semibold">
            Flagship Case Study
          </span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-14">
        {/* Hero */}
        <section className="space-y-5 pb-8 border-b border-[#111111]/15">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#111111]/20 bg-[#ECE8DF] text-xs font-mono text-[#111111]">
            <span className="text-[#ED252D] font-bold">01 {"//"}</span>
            <span>{cypherProject.wheelCategory ?? cypherProject.category}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading text-[#111111] tracking-tight uppercase">
            CYPHER OS<span className="text-[#ED252D]">.</span>
          </h1>

          <p className="text-lg sm:text-xl text-[#ED252D] font-semibold leading-relaxed">
            {cypherProject.tagline}
          </p>

          <p className="text-sm sm:text-base text-[#262523] max-w-3xl leading-relaxed">
            {cypherProject.fullDescription}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {cypherProject.tags.map((tag) => (
              <span key={tag} className="editorial-pill">
                {tag}
              </span>
            ))}
          </div>

          {(cypherProject.demoUrl || cypherProject.githubUrl) && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {cypherProject.demoUrl && (
                <a
                  href={cypherProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#ED252D] hover:bg-[#111111] text-[#F5F3EF] font-mono uppercase tracking-[0.14em] font-semibold text-xs transition-colors"
                >
                  <span>Live Interface</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {cypherProject.githubUrl && (
                <a
                  href={cypherProject.githubUrl}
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
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 border border-[#111111] bg-[#ECE8DF] space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#ED252D] font-semibold">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Problem Statement</span>
            </div>
            <h2 className="text-lg font-bold font-heading uppercase text-[#111111]">
              Fragmented Single-Model Assistants
            </h2>
            <p className="text-sm text-[#262523] leading-relaxed">
              {cypherProject.problemStatement}
            </p>
          </div>

          <div className="p-6 border border-[#111111] bg-[#F5F3EF] space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#111111] font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#ED252D]" />
              <span>Engineering Vision</span>
            </div>
            <h2 className="text-lg font-bold font-heading uppercase text-[#111111]">
              Unified Intelligent System Interface
            </h2>
            <p className="text-sm text-[#262523] leading-relaxed">{cypherProject.vision}</p>
          </div>
        </section>

        {/* Visual Schematic + Runtime Pipeline Panel */}
        <section className="space-y-4">
          <div className="space-y-1">
            <div className="text-xs font-mono uppercase tracking-wider text-[#ED252D] font-semibold">
              01 {"//"} SYSTEM SCHEMATIC &amp; VOICE PIPELINE
            </div>
            <h2 className="text-2xl font-bold font-heading uppercase text-[#111111]">
              Interface &amp; Event Flow
            </h2>
          </div>

          <div className="w-full h-64 sm:h-72 border-2 border-[#111111] overflow-hidden shadow-[6px_6px_0px_#ED252D]">
            <ProjectArtwork projectId="cypher-os" />
          </div>

          <div className="border border-[#111111] bg-[#111111] text-[#F5F3EF] p-5 sm:p-6 space-y-4 font-mono text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F5F3EF]/15">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#ED252D]" />
                <span>cypher-orchestrator</span>
                <span className="opacity-40">|</span>
                <span className="text-[#ED252D]">LiveKit Voice Transport + FastAPI ASGI</span>
              </div>
              <span className="text-[10px] opacity-60 uppercase">Illustrative Pipeline Log</span>
            </div>

            <div className="p-3 border border-[#F5F3EF]/15 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-1.5 text-[#F5F3EF]">
                  <Mic className="w-3.5 h-3.5 text-[#ED252D]" />
                  <span>VOICE AUDIO PIPELINE</span>
                </span>
                <span className="text-[#ED252D]">Sarvam AI STT → OpenAI TTS</span>
              </div>
              <div className="flex items-end justify-between h-8 gap-1 pt-1">
                {[14, 28, 16, 30, 22, 18, 28, 32, 24, 18, 30, 26, 20, 14, 24, 18].map((h, i) => (
                  <div
                    key={i}
                    className={`flex-1 ${i % 3 === 0 ? "bg-[#ED252D]" : "bg-[#F5F3EF]/75"}`}
                    style={{ height: `${h}px` }}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-1 text-[11px] opacity-85">
              <div>
                <span className="text-[#ED252D]">[INGEST]</span> Audio transcribed via Sarvam AI STT
              </div>
              <div>
                <span className="text-[#ED252D]">[ROUTER]</span> Multi-model provider selection across
                Gemini / Groq / Ollama
              </div>
              <div>
                <span className="text-[#ED252D]">[TOOL_DISPATCH]</span> Schema-validated execution
                via FastAPI async handlers
              </div>
              <div>
                <span className="text-[#ED252D]">[SYNTHESIS]</span> Spoken audio streamed via OpenAI
                TTS
              </div>
            </div>
          </div>
        </section>

        {/* Architecture Breakdown */}
        <section className="space-y-4">
          <div className="text-xs font-mono tracking-wider text-[#ED252D] uppercase font-semibold">
            02 {"//"} TECHNICAL ARCHITECTURE
          </div>
          <h2 className="text-2xl font-bold font-heading uppercase text-[#111111]">
            Layered Service Matrix
          </h2>
          <div className="space-y-3.5">
            {cypherProject.architectureLayers?.map((layer, idx) => (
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

        {/* Challenges */}
        <section className="space-y-4">
          <div className="text-xs font-mono tracking-wider text-[#ED252D] uppercase font-semibold">
            03 {"//"} ENGINEERING DECISIONS
          </div>
          <h2 className="text-2xl font-bold font-heading uppercase text-[#111111]">
            Challenges &amp; Solutions
          </h2>
          <div className="space-y-3.5">
            {cypherProject.challenges?.map((item, i) => (
              <div key={i} className="p-5 border border-[#111111]/20 bg-[#ECE8DF]/60 space-y-2">
                <div className="text-sm font-bold text-[#111111] flex items-center gap-2">
                  <span className="text-[#ED252D] font-mono text-xs">CHALLENGE {i + 1}:</span>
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

        {/* Status */}
        <section className="p-6 border border-[#111111] bg-[#ECE8DF] space-y-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#ED252D] font-semibold">
              04 {"//"} IMPLEMENTATION STATUS
            </div>
            <h2 className="text-xl font-bold font-heading uppercase text-[#111111] mt-0.5">
              Implemented Foundation vs. Roadmap
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 border border-[#111111]/20 bg-[#F5F3EF] space-y-2">
              <div className="text-xs font-mono font-bold text-[#111111] uppercase flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#ED252D]" />
                <span>Implemented</span>
              </div>
              <ul className="space-y-1.5 text-xs text-[#262523]">
                {cypherProject.statusBreakdown?.implemented.map((item, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-[#ED252D]">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 border border-[#111111]/20 bg-[#F5F3EF] space-y-2">
              <div className="text-xs font-mono font-bold text-[#57534E] uppercase flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#ED252D]" />
                <span>Next Roadmap</span>
              </div>
              <ul className="space-y-1.5 text-xs text-[#57534E]">
                {cypherProject.statusBreakdown?.planned.map((item, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-[#111111]">○</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <div className="pt-6 border-t border-[#111111]/15 flex items-center justify-between text-xs font-mono uppercase tracking-wider">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-[#57534E] hover:text-[#111111] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Projects</span>
          </Link>
          <Link
            href="/projects/lifelink"
            className="inline-flex items-center gap-1.5 text-[#ED252D] hover:text-[#111111] font-semibold transition-colors"
          >
            <span>Next: LifeLink</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </main>
    </div>
  );
}
