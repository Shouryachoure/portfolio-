"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Mic,
  Ambulance,
  ExternalLink,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { projectsData } from "@/data/projects";
import { Project } from "@/types";
import { ProjectModal } from "./ProjectModal";

export function Projects() {
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const cypherProject = projectsData.find((p) => p.id === "cypher-os")!;
  const lifelinkProject = projectsData.find((p) => p.id === "lifelink")!;
  const fitmateProject = projectsData.find((p) => p.id === "fitmate")!;
  const forceFitnessProject = projectsData.find((p) => p.id === "force-fitness")!;
  const mbHqProject = projectsData.find((p) => p.id === "mb-hq")!;

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#040407]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header (matching reference: 01 / PROJECTS in violet, Featured Work heading, View All Projects on right) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4 pb-4 border-b border-white/[0.06]">
          <div>
            <div className="text-xs font-mono tracking-wider text-violet-400 uppercase mb-2">
              01 / PROJECTS
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight">
              Featured Work
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-xl">
              A collection of real-world projects that showcase my work in AI, full-stack development, and product engineering.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
            <button
              onClick={() => {
                const elem = document.getElementById("detailed-showcases");
                if (elem) elem.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
            >
              <span>View All Projects</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>
        </div>

        {/* =========================================================================
            FEATURED WORK: 3-CARD ROW (Pixel-perfect match to reference design)
            ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Card 1: CYPHER OS */}
          <Link
            href="/projects/cypher-os"
            className="group relative rounded-2xl border border-white/[0.08] hover:border-violet-500/40 bg-[#07070b] overflow-hidden p-6 sm:p-7 min-h-[220px] flex flex-col justify-between transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.12)] cursor-pointer"
          >
            {/* Top Row: Tag & Arrow */}
            <div className="flex items-center justify-between relative z-10">
              <span className="text-[11px] font-mono tracking-wider text-slate-400 uppercase">
                01 / FLAGSHIP
              </span>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>

            {/* Bottom Content */}
            <div className="relative z-10 mt-8">
              <h3 className="text-xl sm:text-2xl font-bold font-heading text-white tracking-tight mb-2">
                CYPHER OS
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed max-w-[240px] sm:max-w-[260px]">
                Intelligent AI assistant with voice interaction, multi-model support, and modular agent orchestration.
              </p>
            </div>

            {/* Visual Graphic: Celestial Violet Eclipse & AI Core Horizon (matching reference) */}
            <div className="absolute right-0 bottom-0 top-0 w-3/5 pointer-events-none overflow-hidden select-none">
              {/* Radial violet glow */}
              <div className="absolute right-[-20%] bottom-[-30%] w-64 h-64 rounded-full bg-violet-600/30 blur-[45px] group-hover:bg-violet-600/45 transition-colors" />
              {/* Secondary deep purple aura */}
              <div className="absolute right-[-5%] bottom-[-15%] w-48 h-48 rounded-full bg-indigo-500/20 blur-[25px]" />
              {/* Planetary / Horizon Curvature */}
              <svg
                width="256"
                height="256"
                className="absolute right-[-15%] bottom-[-25%] w-64 h-64 opacity-85 group-hover:opacity-100 transition-opacity"
                viewBox="0 0 200 200"
                fill="none"
              >
                {/* Dark planetary body */}
                <circle cx="100" cy="100" r="76" fill="#040308" />
                {/* Luminous rim highlight */}
                <path
                  d="M 32,80 A 76,76 0 0,1 168,140"
                  stroke="url(#cypherSphereGrad)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {/* Diffused outer rim glow */}
                <path
                  d="M 28,76 A 80,80 0 0,1 172,144"
                  stroke="#c084fc"
                  strokeWidth="1"
                  strokeOpacity="0.4"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="cypherSphereGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="35%" stopColor="#c084fc" />
                    <stop offset="75%" stopColor="#7c3aed" />
                    <stop offset="100%" stopColor="#2e1065" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </Link>

          {/* Card 2: LifeLink */}
          <Link
            href="/projects/lifelink"
            className="group relative rounded-2xl border border-white/[0.08] hover:border-red-500/40 bg-[#07070b] overflow-hidden p-6 sm:p-7 min-h-[220px] flex flex-col justify-between transition-all duration-300 hover:shadow-[0_0_30px_rgba(239,68,68,0.12)] cursor-pointer"
          >
            {/* Top Row: Tag & Arrow */}
            <div className="flex items-center justify-between relative z-10">
              <span className="text-[11px] font-mono tracking-wider text-slate-400 uppercase">
                02 / HEALTHCARE
              </span>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>

            {/* Bottom Content */}
            <div className="relative z-10 mt-8">
              <h3 className="text-xl sm:text-2xl font-bold font-heading text-white tracking-tight mb-2">
                LifeLink
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed max-w-[230px] sm:max-w-[250px]">
                Emergency healthcare coordination platform for patients, hospitals and ambulances.
              </p>
            </div>

            {/* Visual Graphic: Night Emergency Ambulance Red Beacon (matching reference) */}
            <div className="absolute right-0 bottom-0 top-0 w-3/5 pointer-events-none overflow-hidden select-none">
              {/* Emergency red beacon radial glow */}
              <div className="absolute right-[-10%] top-[20%] w-44 h-44 rounded-full bg-red-600/35 blur-[35px] group-hover:bg-red-600/50 transition-colors" />
              {/* Secondary emergency blue beacon flash */}
              <div className="absolute right-[25%] top-[10%] w-24 h-24 rounded-full bg-blue-500/20 blur-[25px]" />
              {/* Stylized Ambulance Silhouette in Dark Mist */}
              <svg
                width="224"
                height="156"
                className="absolute right-[-5%] bottom-[-5%] w-56 h-40 opacity-80 group-hover:opacity-100 transition-opacity"
                viewBox="0 0 200 140"
                fill="none"
              >
                {/* Ambulance Body Outline */}
                <path
                  d="M 20,95 L 45,95 L 60,65 L 140,65 L 175,85 L 180,105 L 20,105 Z"
                  fill="#0b0f19"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1.2"
                />
                {/* Window */}
                <path
                  d="M 138,70 L 168,85 L 145,85 L 138,70 Z"
                  fill="#1e293b"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="0.8"
                />
                {/* Medical Cross */}
                <rect x="88" y="77" width="16" height="5" rx="1" fill="#ef4444" fillOpacity="0.8" />
                <rect x="93.5" y="71.5" width="5" height="16" rx="1" fill="#ef4444" fillOpacity="0.8" />
                {/* Wheels */}
                <circle cx="55" cy="105" r="14" fill="#030712" stroke="#475569" strokeWidth="2" />
                <circle cx="150" cy="105" r="14" fill="#030712" stroke="#475569" strokeWidth="2" />
                {/* Flashing Roof Beacon */}
                <circle cx="100" cy="62" r="5" fill="#f87171" className="animate-pulse" />
                <path
                  d="M 90,62 L 70,45 M 100,58 L 100,40 M 110,62 L 130,45"
                  stroke="#ef4444"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  opacity="0.8"
                />
                {/* Headlight beam */}
                <polygon points="180,95 200,90 200,105 180,102" fill="url(#headlightBeam)" />
                <defs>
                  <linearGradient id="headlightBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#fef08a" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </Link>

          {/* Card 3: FITMATE */}
          <div
            onClick={() => setActiveModalProject(fitmateProject)}
            className="group relative rounded-2xl border border-white/[0.08] hover:border-emerald-500/40 bg-[#07070b] overflow-hidden p-6 sm:p-7 min-h-[220px] flex flex-col justify-between transition-all duration-300 hover:shadow-[0_0_30px_rgba(16,185,129,0.1)] cursor-pointer"
          >
            {/* Top Row: Tag & Arrow */}
            <div className="flex items-center justify-between relative z-10">
              <span className="text-[11px] font-mono tracking-wider text-slate-400 uppercase">
                03 / FITNESS
              </span>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>

            {/* Bottom Content */}
            <div className="relative z-10 mt-8">
              <h3 className="text-xl sm:text-2xl font-bold font-heading text-white tracking-tight mb-2">
                FITMATE
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed max-w-[230px] sm:max-w-[250px]">
                Fitness and nutrition management platform with personalized tracking.
              </p>
            </div>

            {/* Visual Graphic: Dumbbell & Iron Gym Plates with Cool Teal Rim Light (matching reference) */}
            <div className="absolute right-0 bottom-0 top-0 w-3/5 pointer-events-none overflow-hidden select-none">
              {/* Subtle moody cyan/teal radial aura */}
              <div className="absolute right-[-10%] bottom-[-15%] w-48 h-48 rounded-full bg-teal-600/20 blur-[35px] group-hover:bg-teal-500/30 transition-colors" />
              {/* Stylized Heavy Cast-Iron Dumbbell */}
              <svg
                width="224"
                height="192"
                className="absolute right-[-5%] bottom-[-15%] w-56 h-48 opacity-75 group-hover:opacity-95 transition-opacity"
                viewBox="0 0 200 160"
                fill="none"
              >
                {/* Dumbbell Left Outer Plate */}
                <ellipse cx="65" cy="85" rx="10" ry="42" fill="#0d1117" stroke="#334155" strokeWidth="1.5" />
                <ellipse cx="72" cy="85" rx="9" ry="38" fill="#161b22" stroke="#475569" strokeWidth="1.2" />
                {/* Central Knurled Steel Handle */}
                <rect x="74" y="80" width="56" height="10" rx="2" fill="url(#steelBarGrad)" stroke="#64748b" strokeWidth="0.8" />
                {/* Grip knurling pattern */}
                <line x1="88" y1="80" x2="88" y2="90" stroke="#334155" strokeWidth="1" strokeDasharray="1 1" />
                <line x1="96" y1="80" x2="96" y2="90" stroke="#334155" strokeWidth="1" strokeDasharray="1 1" />
                <line x1="104" y1="80" x2="104" y2="90" stroke="#334155" strokeWidth="1" strokeDasharray="1 1" />
                <line x1="112" y1="80" x2="112" y2="90" stroke="#334155" strokeWidth="1" strokeDasharray="1 1" />
                {/* Dumbbell Right Outer Plate */}
                <ellipse cx="132" cy="85" rx="9" ry="38" fill="#161b22" stroke="#475569" strokeWidth="1.2" />
                <ellipse cx="139" cy="85" rx="10" ry="42" fill="#0d1117" stroke="url(#dumbbellRimGrad)" strokeWidth="1.6" />
                {/* Weight Stamp */}
                <text x="137" y="88" fill="#64748b" fontSize="8" fontFamily="monospace" textAnchor="middle">24</text>
                <defs>
                  <linearGradient id="dumbbellRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2dd4bf" />
                    <stop offset="50%" stopColor="#94a3b8" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </linearGradient>
                  <linearGradient id="steelBarGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#94a3b8" />
                    <stop offset="50%" stopColor="#475569" />
                    <stop offset="100%" stopColor="#1e293b" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>

        {/* Detailed Showcases Anchor Header */}
        <div id="detailed-showcases" className="pt-4 mb-8">
          <div className="flex items-center gap-3">
            <span className="h-px bg-white/[0.08] flex-1" />
            <span className="text-[11px] font-mono tracking-widest text-slate-500 uppercase">
              DEEP ARCHITECTURE &amp; DETAILED SPECIFICATIONS
            </span>
            <span className="h-px bg-white/[0.08] flex-1" />
          </div>
        </div>

        {/* =========================================================================
            1. CYPHER OS — FLAGSHIP EDITORIAL SHOWCASE
            ========================================================================= */}
        <div className="mb-14">
          <div className="rounded-2xl border border-white/[0.1] bg-[#08080d] p-6 sm:p-8 lg:p-10 transition-all duration-300 hover:border-violet-500/30">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-white/[0.06]">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                <span className="text-xs font-mono tracking-wider text-violet-300 font-semibold uppercase">
                  01 / FLAGSHIP INITIATIVE
                </span>
                <span className="text-slate-600 hidden sm:inline">•</span>
                <span className="text-xs font-mono text-slate-400 hidden sm:inline">
                  AI System Operating Environment
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-slate-300">
                  Python • FastAPI • Gemini • Groq • LiveKit
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left narrative & specs */}
              <div className="lg:col-span-6 space-y-4">
                <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white">
                  {cypherProject.title}
                </h3>
                <p className="text-sm font-medium text-violet-300">
                  {cypherProject.tagline}
                </p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {cypherProject.fullDescription}
                </p>

                {/* Key Architecture Bullets */}
                <div className="space-y-2 pt-2 text-xs text-slate-300">
                  <div className="flex items-start gap-2">
                    <span className="text-violet-400 shrink-0">▹</span>
                    <span><strong>Voice Pipeline:</strong> LiveKit WebRTC audio streaming, Sarvam AI STT, and OpenAI TTS chunk streaming (&lt;450ms turnaround).</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-violet-400 shrink-0">▹</span>
                    <span><strong>Multi-Model Routing:</strong> Groq LPU for low-latency dialogue (118ms TTFT) paired with Gemini 2.0 for deep multimodal reasoning.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-violet-400 shrink-0">▹</span>
                    <span><strong>System Interop:</strong> Schema-verified command execution and sandboxed system tool runner.</span>
                  </div>
                </div>

                {/* Action CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-4">
                  <Link
                    href="/projects/cypher-os"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-200 text-black text-xs font-semibold transition-all cursor-pointer"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    onClick={() => setActiveModalProject(cypherProject)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-white/[0.12] hover:border-white/[0.25] text-slate-300 text-xs font-medium transition-colors cursor-pointer bg-white/[0.02]"
                  >
                    <span>Inspect Specs</span>
                  </button>

                  <a
                    href={cypherProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-full border border-white/[0.1] hover:border-white/[0.25] text-slate-400 hover:text-white transition-colors"
                    title="GitHub Repository"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Right: High-Fidelity CSS Interface Mockup (Real Terminal & Voice HUD) */}
              <div className="lg:col-span-6">
                <div className="rounded-xl border border-white/[0.08] bg-[#030306] overflow-hidden shadow-2xl">
                  {/* Window Bar */}
                  <div className="px-4 py-2.5 bg-[#0a0a10] border-b border-white/[0.06] flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                      <span className="text-[11px] font-mono text-slate-400 ml-2">cypher-runtime-v2.4 // active</span>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-mono text-violet-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>LIVEKIT STREAM</span>
                    </div>
                  </div>

                  {/* Interface Body */}
                  <div className="p-4 space-y-3 font-mono text-[11px]">
                    {/* Model Selector Bar */}
                    <div className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02] border border-white/[0.05] text-[10px]">
                      <span className="text-slate-400">ACTIVE PROVIDER:</span>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-violet-950/80 text-violet-300 border border-violet-500/30 font-semibold">
                          Groq LPU (118ms)
                        </span>
                        <span className="text-slate-600">/</span>
                        <span className="text-slate-400">Gemini 2.0 Flash</span>
                      </div>
                    </div>

                    {/* Audio Waveform Spectrum Visualization */}
                    <div className="p-3 rounded-lg bg-black/60 border border-white/[0.05] space-y-2">
                      <div className="flex items-center justify-between text-[10px] text-slate-500">
                        <span className="flex items-center gap-1.5 text-violet-300">
                          <Mic className="w-3 h-3 text-violet-400" />
                          <span>VOICE INPUT STREAM (16kHz 24-bit PCM)</span>
                        </span>
                        <span className="text-emerald-400">SARVAM STT: 98.4%</span>
                      </div>

                      {/* Animated Bars */}
                      <div className="flex items-end justify-between h-8 gap-1 pt-1">
                        {[12, 24, 18, 30, 26, 14, 28, 32, 22, 16, 29, 31, 20, 15, 27, 21].map((h, i) => (
                          <div
                            key={i}
                            className="flex-1 bg-violet-400/80 rounded-t-sm transition-all duration-300"
                            style={{ height: `${h}px` }}
                          />
                        ))}
                      </div>

                      <div className="text-[10px] text-slate-300 italic pt-1">
                        &ldquo;Cypher, synthesize the emergency healthcare dispatch queue and verify model latency.&rdquo;
                      </div>
                    </div>

                    {/* Terminal Event Stream */}
                    <div className="p-3 rounded-lg bg-black/80 border border-white/[0.04] space-y-1 text-[10px] text-slate-400 font-mono">
                      <div className="text-violet-400">[19:42:01] INGEST: Audio frame parsed via Sarvam AI STT</div>
                      <div className="text-slate-300">[19:42:01] ROUTER: Intent classified -&gt; [WORKFLOW_DISPATCH]</div>
                      <div className="text-emerald-400">[19:42:02] TOOL_CALL: query_system_state() -&gt; status: 200 OK</div>
                      <div className="text-slate-400">[19:42:02] TTS_STREAM: OpenAI audio chunk streamed (380ms)</div>
                    </div>

                    <div className="text-[9px] font-mono text-slate-600 text-right">
                      [ILLUSTRATIVE INTERFACE SYSTEM DESIGN]
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            2. LIFELINK — SECOND FEATURED PROJECT
            ========================================================================= */}
        <div className="mb-14">
          <div className="rounded-2xl border border-white/[0.08] bg-[#07070b] p-6 sm:p-8 lg:p-9 transition-all duration-300 hover:border-red-500/30">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-3 border-b border-white/[0.05]">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                <span className="text-xs font-mono tracking-wider text-slate-300 font-semibold uppercase">
                  02 / HEALTHCARE &amp; GEOSPATIAL
                </span>
                <span className="text-slate-600 hidden sm:inline">•</span>
                <span className="text-xs font-mono text-red-300 hidden sm:inline">
                  Nagpur, Maharashtra Pilot Testbed
                </span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-slate-300">
                React 19 • Node.js • Prisma • Supabase • OSRM
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left narrative */}
              <div className="lg:col-span-6 space-y-4">
                <h3 className="text-2xl font-bold font-heading text-white">
                  {lifelinkProject.title}
                </h3>
                <p className="text-sm font-medium text-slate-300">
                  {lifelinkProject.tagline}
                </p>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {lifelinkProject.fullDescription}
                </p>

                {/* 3 Ecosystems Preview */}
                <div className="grid grid-cols-3 gap-2 pt-1 text-xs">
                  <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                    <div className="font-semibold text-slate-200">Patient Web</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">One-tap SOS</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                    <div className="font-semibold text-slate-200">Ambulance HUD</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">OSRM Navigation</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                    <div className="font-semibold text-slate-200">Hospital Panel</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">ICU &amp; Bed Capacity</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-3">
                  <Link
                    href="/projects/lifelink"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-slate-200 text-black text-xs font-semibold transition-all cursor-pointer"
                  >
                    <span>Read LifeLink Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    onClick={() => setActiveModalProject(lifelinkProject)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/[0.1] text-slate-300 text-xs transition-colors hover:border-white/[0.2] cursor-pointer"
                  >
                    <span>Specs</span>
                  </button>
                </div>
              </div>

              {/* Right: Realistic CSS Map & Dispatch Interface Mockup */}
              <div className="lg:col-span-6">
                <div className="rounded-xl border border-white/[0.08] bg-[#03060f] overflow-hidden shadow-2xl">
                  {/* Map Header */}
                  <div className="px-4 py-2 bg-[#080d1e] border-b border-white/[0.06] flex items-center justify-between text-[11px] font-mono">
                    <div className="flex items-center gap-2">
                      <Ambulance className="w-3.5 h-3.5 text-red-400" />
                      <span className="text-slate-300">NAGPUR EMERGENCY CORRIDOR // MH-31</span>
                    </div>
                    <span className="text-emerald-400">12 UNITS ACTIVE</span>
                  </div>

                  {/* Map Canvas Mockup */}
                  <div className="p-4 space-y-3 font-mono text-xs">
                    {/* Alert Banner */}
                    <div className="p-2.5 rounded-lg bg-red-950/40 border border-red-500/30 flex items-center justify-between text-[11px]">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-red-400 animate-ping" />
                        <span className="text-red-200 font-semibold">DISTRESS ALERT: CODE RED (TRAUMA)</span>
                      </div>
                      <span className="text-red-400 text-[10px]">Sitabuldi Jn.</span>
                    </div>

                    {/* Dispatch Tracking Card */}
                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                      <div className="p-2 rounded-lg bg-white/[0.02] border border-white/[0.05]">
                        <span className="text-slate-500 block">DISPATCHED UNIT:</span>
                        <span className="text-slate-200 font-semibold">AMBULANCE #04 (MH-31-AZ-0412)</span>
                        <span className="text-emerald-400 block mt-0.5">ETA: 3.2 MIN via OSRM</span>
                      </div>
                      <div className="p-2 rounded-lg bg-white/[0.02] border border-white/[0.05]">
                        <span className="text-slate-500 block">DESTINATION FACILITY:</span>
                        <span className="text-slate-200 font-semibold">GMC Nagpur Trauma Hub</span>
                        <span className="text-violet-400 block mt-0.5">ICU Bed #03 Confirmed Ready</span>
                      </div>
                    </div>

                    <div className="text-[9px] font-mono text-slate-600 text-right">
                      [ILLUSTRATIVE GEOSPATIAL INTERFACE DESIGN]
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            3, 4, 5. FITMATE, FORCE FITNESS, MB HQ (Clean Editorial Tier)
            ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* 3. FITMATE */}
          <div className="rounded-xl border border-white/[0.08] bg-[#07070b] p-6 flex flex-col justify-between hover:border-white/[0.2] transition-colors">
            <div>
              <div className="flex items-center justify-between text-xs font-mono mb-4 text-slate-500">
                <span>03 / FITNESS &amp; NUTRITION</span>
                <span className="text-slate-400">Active</span>
              </div>

              {/* Mini CSS Mockup */}
              <div className="p-3 rounded-lg bg-[#020409] border border-white/[0.05] mb-4 space-y-2 text-[10px] font-mono">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">DAILY TARGET:</span>
                  <span className="text-white font-bold">2,450 kcal</span>
                </div>
                <div className="space-y-1 text-slate-300 text-[10px]">
                  <div className="flex justify-between">
                    <span>Moong Dal (1.5 Katori)</span>
                    <span className="text-violet-300">18g Protein</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Roti (2 Whole Wheat)</span>
                    <span className="text-violet-300">6g Protein</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Paneer Bhurji (150g)</span>
                    <span className="text-violet-300">24g Protein</span>
                  </div>
                </div>
                <div className="text-[9px] text-slate-600 pt-1">Diet A/B Rotation Calibrated</div>
              </div>

              <h4 className="text-lg font-bold font-heading text-white">{fitmateProject.title}</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Structured food database with Indian food &amp; branded food support, serving-size normalization, and Diet A/B cyclic rotation.
              </p>
            </div>

            <div className="pt-4 mt-6 border-t border-white/[0.06] flex items-center justify-between text-xs">
              <button
                onClick={() => setActiveModalProject(fitmateProject)}
                className="text-violet-400 hover:text-violet-300 font-medium cursor-pointer"
              >
                Inspect Specs →
              </button>
              <a
                href={fitmateProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white"
              >
                <GithubIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* 4. FORCE FITNESS */}
          <div className="rounded-xl border border-white/[0.08] bg-[#07070b] p-6 flex flex-col justify-between hover:border-white/[0.2] transition-colors">
            <div>
              <div className="flex items-center justify-between text-xs font-mono mb-4 text-slate-500">
                <span>04 / OPERATIONS &amp; SAAS</span>
                <span className="text-emerald-400">Completed</span>
              </div>

              {/* Mini CSS Mockup */}
              <div className="p-3 rounded-lg bg-[#020409] border border-white/[0.05] mb-4 space-y-2 text-[10px] font-mono">
                <div className="text-slate-400 italic text-[10px]">
                  &ldquo;Mere gym ka paisa aur members ka kya status hai?&rdquo;
                </div>
                <div className="grid grid-cols-2 gap-1.5 pt-1">
                  <div className="p-1.5 rounded bg-white/[0.02]">
                    <span className="text-slate-500 block text-[9px]">TOTAL REVENUE:</span>
                    <span className="text-white font-bold">₹3,42,000</span>
                  </div>
                  <div className="p-1.5 rounded bg-white/[0.02]">
                    <span className="text-slate-500 block text-[9px]">ACTIVE MEMBERS:</span>
                    <span className="text-emerald-400 font-bold">412 Active</span>
                  </div>
                </div>
                <div className="text-[9px] text-slate-500 pt-0.5">38 Expiring Dues Auto-Notified</div>
              </div>

              <h4 className="text-lg font-bold font-heading text-white">{forceFitnessProject.title}</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Gym owner management application tracking cash vs UPI revenue, member lifecycles, and daily facility occupancy.
              </p>
            </div>

            <div className="pt-4 mt-6 border-t border-white/[0.06] flex items-center justify-between text-xs">
              <button
                onClick={() => setActiveModalProject(forceFitnessProject)}
                className="text-violet-400 hover:text-violet-300 font-medium cursor-pointer"
              >
                Inspect Specs →
              </button>
              <a
                href={forceFitnessProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white"
              >
                <GithubIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* 5. MB HQ */}
          <div className="rounded-xl border border-white/[0.08] bg-[#07070b] p-6 flex flex-col justify-between hover:border-white/[0.2] transition-colors">
            <div>
              <div className="flex items-center justify-between text-xs font-mono mb-4 text-slate-500">
                <span>05 / VENTURE TOOL</span>
                <span className="text-violet-400">Internal HQ</span>
              </div>

              {/* Mini CSS Mockup */}
              <div className="p-3 rounded-lg bg-[#020409] border border-white/[0.05] mb-4 space-y-2 text-[10px] font-mono">
                <div className="flex items-center justify-between text-slate-400 text-[10px]">
                  <span>PDF LEAD PARSER:</span>
                  <span className="text-emerald-400">48 EXTRACTED</span>
                </div>
                <div className="flex items-center gap-1 text-[9px] text-slate-300">
                  <span className="px-1.5 py-0.5 rounded bg-white/[0.04]">Qualified (8)</span>
                  <span>→</span>
                  <span className="px-1.5 py-0.5 rounded bg-violet-950 text-violet-300">WhatsApp (12)</span>
                  <span>→</span>
                  <span className="px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300">Won (3)</span>
                </div>
                <div className="text-[9px] text-slate-500 pt-0.5">SLA Follow-up Automation</div>
              </div>

              <h4 className="text-lg font-bold font-heading text-white">{mbHqProject.title}</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Outreach and lead management tool for PDF roster extraction, pipeline tracking, and structured WhatsApp workflows.
              </p>
            </div>

            <div className="pt-4 mt-6 border-t border-white/[0.06] flex items-center justify-between text-xs">
              <button
                onClick={() => setActiveModalProject(mbHqProject)}
                className="text-violet-400 hover:text-violet-300 font-medium cursor-pointer"
              >
                Inspect Specs →
              </button>
              <a
                href={mbHqProject.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
