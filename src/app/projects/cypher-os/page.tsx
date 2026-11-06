import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ExternalLink,
  Cpu,
  Layers,
  Sparkles,
  Zap,
  Mic,
  Server,
  Terminal,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Radio,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { projectsData } from "@/data/projects";

const cypherProject = projectsData.find((p) => p.id === "cypher-os")!;

export const metadata: Metadata = {
  title: "Cypher OS — Architectural Case Study | Shourya Choure",
  description:
    "In-depth technical architecture case study for Cypher OS: an ambitious intelligent AI assistant, voice streaming pipeline, and system operating environment built with Python, FastAPI, LiveKit, Gemini, and Groq.",
  openGraph: {
    title: "Cypher OS — Flagship AI Operating Environment Case Study",
    description:
      "Explore the multi-layer agent orchestration, voice streaming pipeline, and multi-LLM integration powering Cypher OS.",
    images: ["/projects/cypher-os-architecture.svg"],
  },
};

export default function CypherOsCaseStudy() {
  return (
    <div className="min-h-screen bg-[#02050f] text-slate-100 selection:bg-sky-500/30 selection:text-white">
      {/* Top Ambient Glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-gradient-to-b from-sky-600/15 via-purple-600/10 to-transparent rounded-full blur-[160px] pointer-events-none -z-10" />

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 py-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-sky-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>RETURN TO PORTFOLIO</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-sky-500/15 border border-sky-500/30 text-sky-300 text-xs font-mono flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
              <span>FLAGSHIP CASE STUDY</span>
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-16">
        {/* Project Hero Header */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-purple-400">
            <Radio className="w-3.5 h-3.5 text-sky-400" />
            <span>AI SYSTEM ARCHITECTURE // CASE STUDY</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading text-white tracking-tight leading-[1.08]">
            Cypher OS<span className="text-sky-400">.</span>
          </h1>

          <p className="text-xl sm:text-2xl text-sky-400/90 font-medium max-w-3xl leading-snug">
            {cypherProject.tagline}
          </p>

          <p className="text-base sm:text-lg text-slate-300 max-w-4xl leading-relaxed">
            {cypherProject.fullDescription}
          </p>

          {/* Quick Action Links */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={cypherProject.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-xs sm:text-sm transition-all shadow-lg shadow-sky-500/20"
            >
              <span>Launch Live Interface</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={cypherProject.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-medium text-xs sm:text-sm transition-all"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Inspect Code Repository</span>
            </a>
          </div>
        </div>

        {/* Engineering Vision Dimension */}
        <section className="p-8 sm:p-10 rounded-2xl bg-gradient-to-br from-slate-900/90 via-slate-900/50 to-slate-950/80 border border-slate-800 backdrop-blur-md">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-400 mb-3">
            <Sparkles className="w-4 h-4" />
            <span>01 // Core Engineering Vision</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white mb-4">
            Beyond a Simple Chatbot
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-4xl">
            {cypherProject.vision}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-slate-800">
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
              <Mic className="w-5 h-5 text-sky-400 mb-2" />
              <div className="text-sm font-bold text-white">Continuous Voice Streaming</div>
              <div className="text-xs text-slate-400 mt-1">
                Sub-second audio turn-around via LiveKit WebRTC and streaming speech synthesis.
              </div>
            </div>
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
              <Cpu className="w-5 h-5 text-purple-400 mb-2" />
              <div className="text-sm font-bold text-white">Dynamic Model Routing</div>
              <div className="text-xs text-slate-400 mt-1">
                Dispatches to Gemini for deep reasoning, Groq for conversational speed, and Ollama for offline.
              </div>
            </div>
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
              <Terminal className="w-5 h-5 text-emerald-400 mb-2" />
              <div className="text-sm font-bold text-white">System-Level Interop</div>
              <div className="text-xs text-slate-400 mt-1">
                Verified schema-safe execution of local tools, background workers, and REST services.
              </div>
            </div>
          </div>
        </section>

        {/* System Architecture Diagram */}
        <section className="space-y-6">
          <div className="flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-sky-400 mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>02 // SYSTEM ARCHITECTURE &amp; SERVICE MESH</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white">
              Layered Multi-Modal Reasoning Matrix
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              End-to-end data flow from acoustic client stream to LLM provider inference and system tool execution.
            </p>
          </div>

          <div className="relative w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl p-2 sm:p-4">
            <Image
              src="/projects/cypher-os-architecture.svg"
              alt="Cypher OS System Architecture Diagram"
              width={1000}
              height={640}
              className="w-full h-auto object-contain rounded-xl"
              priority
            />
          </div>
        </section>

        {/* Detailed Architectural Layers Breakdown */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-purple-400">
            <Server className="w-4 h-4" />
            <span>03 // Deep Dive into Technical Layers</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white">
            Modular Service Architecture
          </h2>

          <div className="space-y-4">
            {cypherProject.architectureLayers?.map((layer, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-7 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <h3 className="text-lg font-bold font-heading text-white flex items-center gap-2">
                    <span className="text-sky-400 font-mono text-sm">0{idx + 1}.</span>
                    <span>{layer.layer}</span>
                  </h3>
                  <span className="text-xs font-mono text-slate-400">{layer.description}</span>
                </div>
                <ul className="space-y-2 mt-4 text-xs sm:text-sm text-slate-300">
                  {layer.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-2.5">
                      <span className="text-sky-400 shrink-0 mt-0.5">▹</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Technology Stack Grid */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400">
            <Zap className="w-4 h-4" />
            <span>04 // Verified Technology Stack</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white">
            Core Technologies &amp; Libraries
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {cypherProject.tags.map((tag) => (
              <div
                key={tag}
                className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 text-center flex flex-col items-center justify-center gap-1.5"
              >
                <span className="text-sm font-semibold text-slate-200">{tag}</span>
                <span className="text-[10px] font-mono text-slate-500">Service Component</span>
              </div>
            ))}
          </div>
        </section>

        {/* Engineering Challenges & Solutions */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
            <ShieldCheck className="w-4 h-4" />
            <span>05 // Technical Hurdles &amp; Solutions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white">
            Engineering Challenges Encountered
          </h2>

          <div className="space-y-4">
            {cypherProject.challenges?.map((item, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800/80 space-y-3"
              >
                <div className="text-base font-bold text-sky-300 flex items-center gap-2">
                  <span className="text-amber-400 font-mono text-sm">CHALLENGE {i + 1}:</span>
                  <span>{item.challenge}</span>
                </div>
                <div className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-4 border-l-2 border-sky-500/40">
                  <strong className="text-white block mb-1">Architectural Solution:</strong>
                  {item.solution}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Implementation Status Breakdown (Honest Distinction) */}
        <section className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                06 // Implementation Authenticity
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-white mt-1">
                Implemented vs. Planned Architecture
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-mono text-slate-300">
              Verified Pipeline Status
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {/* Implemented */}
            <div className="p-5 rounded-xl bg-slate-950/70 border border-emerald-500/30 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-emerald-400 uppercase">
                <CheckCircle2 className="w-4 h-4" />
                <span>Verified &amp; Implemented</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {cypherProject.statusBreakdown?.implemented.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* In-Progress / Planned */}
            <div className="p-5 rounded-xl bg-slate-950/70 border border-purple-500/30 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-purple-400 uppercase">
                <Clock className="w-4 h-4" />
                <span>Planned / In Development</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {cypherProject.statusBreakdown?.planned.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-purple-400 mt-0.5">○</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Bottom CTA & Return */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Projects</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/projects/lifelink"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-sky-400 border border-slate-800 text-xs sm:text-sm font-medium transition-colors"
            >
              <span>Next: LifeLink Case Study</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
