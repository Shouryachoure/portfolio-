import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ExternalLink,
  Sparkles,
  Mic,
  CheckCircle2,
  Clock,
  AlertTriangle,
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
    <div className="min-h-screen bg-[#040407] text-slate-100 selection:bg-violet-500/30 selection:text-white">
      {/* Top subtle ambient glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-violet-600/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-[#040407]/90 backdrop-blur-md border-b border-white/[0.06] py-3.5">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>&gt; RETURN TO PORTFOLIO</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-mono">
              FLAGSHIP CASE STUDY
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-12 sm:py-16 space-y-16">
        {/* Project Hero Header */}
        <div className="space-y-4">
          <div className="text-xs font-mono tracking-wider text-violet-400 uppercase">
            01 / FLAGSHIP INITIATIVE // ARCHITECTURAL CASE STUDY
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading text-white tracking-tight leading-[1.08]">
            Cypher OS<span className="text-violet-400">.</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 font-medium max-w-2xl">
            {cypherProject.tagline}
          </p>

          <p className="text-sm sm:text-base text-slate-400 max-w-3xl leading-relaxed">
            {cypherProject.fullDescription}
          </p>

          {/* Quick Action Links */}
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <a
              href={cypherProject.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-200 text-black font-semibold text-xs transition-all shadow-sm"
            >
              <span>Launch Live Interface</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={cypherProject.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/[0.12] hover:border-white/[0.25] text-slate-300 text-xs font-medium transition-colors bg-white/[0.02]"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>Inspect Code Repository</span>
            </a>
          </div>
        </div>

        {/* Problem Statement & Product Vision */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-white/[0.06]">
          {/* Problem Statement */}
          <div className="p-6 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>The Problem Statement</span>
            </div>
            <h3 className="text-lg font-bold font-heading text-white">
              The Latency &amp; Context Disconnect
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Standard commercial voice assistants operate with awkward 2 to 4 second roundtrip delays, rigid command grammars, and zero systemic integration. Conversely, raw text chatbots lack acoustic intimacy, interruptibility, and safe local runtime hooks.
            </p>
          </div>

          {/* Product Vision */}
          <div className="p-6 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>The Engineering Vision</span>
            </div>
            <h3 className="text-lg font-bold font-heading text-white">
              A True Operating Environment
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              {cypherProject.vision}
            </p>
          </div>
        </section>

        {/* Real Product Interface & Terminal Mockup */}
        <section className="space-y-4">
          <div className="text-xs font-mono tracking-wider text-slate-400 uppercase">
            LIVE RUNTIME CONTROL PLANE // REALISTIC UI DESIGN
          </div>
          <div className="rounded-2xl border border-white/[0.1] bg-[#030306] overflow-hidden shadow-2xl p-4 sm:p-6 space-y-4 font-mono text-xs">
            {/* Terminal Top Bar */}
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
              <div className="flex items-center gap-2 text-slate-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>cypher-daemon (PID: 81042)</span>
                <span className="text-slate-600">|</span>
                <span className="text-violet-400">WebRTC LiveKit Channel Active</span>
              </div>
              <span className="text-[10px] text-slate-500">FastAPI ASGI Event Loop</span>
            </div>

            {/* Audio Spectrum */}
            <div className="p-3 rounded-lg bg-black/60 border border-white/[0.05] space-y-2">
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span className="flex items-center gap-1.5 text-violet-300">
                  <Mic className="w-3.5 h-3.5 text-violet-400" />
                  <span>VOICE INPUT STREAM (24kHz WebRTC PCM)</span>
                </span>
                <span className="text-emerald-400">Sarvam AI STT Active</span>
              </div>
              <div className="flex items-end justify-between h-9 gap-1 pt-1">
                {[14, 28, 16, 32, 24, 18, 30, 36, 26, 18, 34, 30, 22, 14, 28, 20].map((h, i) => (
                  <div key={i} className="flex-1 bg-violet-400/80 rounded-t-sm" style={{ height: `${h}px` }} />
                ))}
              </div>
              <div className="text-[11px] text-slate-200 italic pt-1">
                &ldquo;Cypher, verify current GPU memory load and fetch today&apos;s LifeLink dispatch metrics.&rdquo;
              </div>
            </div>

            {/* Telemetry Output */}
            <div className="p-3 rounded-lg bg-black/80 border border-white/[0.04] space-y-1 text-[11px] text-slate-400">
              <div className="text-violet-400">[19:42:01] INGEST: Audio frame parsed via Sarvam STT (confidence: 0.982)</div>
              <div className="text-slate-300">[19:42:01] ROUTER: Intent classified -&gt; [SYSTEM_TELEMETRY + WORKFLOW_DISPATCH]</div>
              <div className="text-slate-300">[19:42:01] LLM_DISPATCH: Routing to Groq LPU (llama-3.3-70b-versatile, TTFT: 118ms)</div>
              <div className="text-emerald-400">[19:42:02] TOOL_CALL: query_system_metrics() -&gt; status: 200 OK (VRAM: 4.8GB / 16GB)</div>
              <div className="text-slate-300">[19:42:02] TTS_STREAM: OpenAI audio chunk synthesized (384ms turnaround)</div>
            </div>

            <div className="text-[10px] text-slate-600 text-right">
              [ILLUSTRATIVE REALTIME INTERFACE DESIGN]
            </div>
          </div>
        </section>

        {/* System Architecture Diagram */}
        <section className="space-y-4">
          <div className="flex flex-col items-start">
            <div className="text-xs font-mono tracking-wider text-violet-400 uppercase mb-1">
              02 // SYSTEM ARCHITECTURE &amp; SERVICE MESH
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white">
              Layered Multi-Modal Reasoning Matrix
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Data flow from client acoustic streams to asynchronous FastAPI handlers, multi-provider model routing, and local tool execution.
            </p>
          </div>

          <div className="relative w-full rounded-2xl overflow-hidden border border-white/[0.08] bg-[#02040a] p-2 sm:p-4">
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

        {/* Architectural Layers Breakdown */}
        <section className="space-y-4">
          <div className="text-xs font-mono tracking-wider text-slate-400 uppercase">
            03 // MODULAR SERVICE ARCHITECTURE
          </div>
          <h2 className="text-2xl font-bold font-heading text-white">
            Technical Stack Breakdown
          </h2>

          <div className="space-y-3.5">
            {cypherProject.architectureLayers?.map((layer, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.08]"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                  <h3 className="text-base font-bold font-heading text-white flex items-center gap-2">
                    <span className="text-violet-400 font-mono text-xs">0{idx + 1}.</span>
                    <span>{layer.layer}</span>
                  </h3>
                  <span className="text-xs font-mono text-slate-400">{layer.description}</span>
                </div>
                <ul className="space-y-1.5 mt-3 text-xs text-slate-300">
                  {layer.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-2">
                      <span className="text-violet-400 shrink-0">▹</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Engineering Challenges */}
        <section className="space-y-4">
          <div className="text-xs font-mono tracking-wider text-slate-400 uppercase">
            04 // TECHNICAL HURDLES &amp; SOLUTIONS
          </div>
          <h2 className="text-2xl font-bold font-heading text-white">
            Engineering Challenges Encountered
          </h2>

          <div className="space-y-3.5">
            {cypherProject.challenges?.map((item, i) => (
              <div
                key={i}
                className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-2"
              >
                <div className="text-sm font-bold text-slate-200 flex items-center gap-2">
                  <span className="text-violet-400 font-mono text-xs">CHALLENGE {i + 1}:</span>
                  <span>{item.challenge}</span>
                </div>
                <div className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-3 border-l border-violet-500/40">
                  <strong className="text-white block mb-0.5">Solution:</strong>
                  {item.solution}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Implementation Authenticity */}
        <section className="p-6 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                05 // IMPLEMENTATION AUTHENTICITY
              </div>
              <h2 className="text-xl font-bold font-heading text-white mt-0.5">
                Implemented Features vs. Future Roadmap
              </h2>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-white/[0.04] text-xs font-mono text-slate-300 border border-white/[0.08]">
              Verified Status
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-lg bg-black/40 border border-emerald-500/20 space-y-2">
              <div className="text-xs font-mono font-bold text-emerald-400 uppercase flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified &amp; Implemented</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {cypherProject.statusBreakdown?.implemented.map((item, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-emerald-400">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-lg bg-black/40 border border-violet-500/20 space-y-2">
              <div className="text-xs font-mono font-bold text-violet-400 uppercase flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>Planned / In Development</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {cypherProject.statusBreakdown?.planned.map((item, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-violet-400">○</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Bottom Navigation */}
        <div className="pt-6 border-t border-white/[0.06] flex items-center justify-between text-xs">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Projects</span>
          </Link>
          <Link
            href="/projects/lifelink"
            className="inline-flex items-center gap-1.5 text-violet-300 hover:text-white transition-colors"
          >
            <span>Next: LifeLink Case Study →</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
