"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ExternalLink,
  Terminal,
  ArrowRight,
  Layers,
  Sparkles,
  Cpu,
  Mic,
  Server,
  Ambulance,
  Building2,
  User,
  Zap,
  MapPin,
  ShieldCheck,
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
    <section id="projects" className="py-28 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-sky-500/5 rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="absolute top-2/3 right-10 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-sky-400 mb-4">
            <Terminal className="w-3.5 h-3.5" />
            <span>03 // FEATURED ENGINEERING SYSTEMS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight">
            Featured Systems &amp; Products<span className="text-sky-400">.</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-2xl">
            A prioritized showcase of multi-modal AI operating environments, emergency healthcare networks, and software applications built from concept to production.
          </p>
        </div>

        {/* =========================================================================
            PRIORITY 1: CYPHER OS — FLAGSHIP FULL-WIDTH SHOWCASE
            ========================================================================= */}
        <div className="relative mb-20">
          <div className="relative rounded-3xl bg-gradient-to-br from-slate-900/90 via-slate-950/90 to-[#020512] border-2 border-sky-500/40 shadow-2xl shadow-sky-950/60 overflow-hidden backdrop-blur-xl">
            {/* Top Flagship Banner Strip */}
            <div className="px-6 sm:px-8 py-3.5 bg-gradient-to-r from-sky-500/20 via-purple-500/20 to-transparent border-b border-sky-500/30 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-400" />
                </span>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-300">
                  FLAGSHIP INITIATIVE // PRIORITY 01
                </span>
              </div>
              <span className="text-[11px] font-mono text-purple-300/90 bg-purple-950/60 border border-purple-500/30 px-3 py-0.5 rounded-full">
                AI Operating Environment
              </span>
            </div>

            <div className="p-6 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                {/* Left Column: Vision, Pitch & Architecture Highlights (7 cols) */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-mono text-sky-400 mb-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>INTELLIGENT SYSTEM OPERATING ENVIRONMENT</span>
                    </div>
                    <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-white tracking-tight">
                      {cypherProject.title}
                    </h3>
                    <p className="text-base sm:text-lg text-sky-300 font-medium mt-1">
                      {cypherProject.tagline}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {cypherProject.fullDescription}
                  </p>

                  {/* Core Architecture Capabilities Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-start gap-3">
                      <Mic className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                      <div>
                        <div className="text-xs font-semibold text-white">Voice Streaming Pipeline</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">LiveKit WebRTC + Sarvam AI STT &amp; OpenAI TTS</div>
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-start gap-3">
                      <Cpu className="w-4 h-4 text-purple-400 shrink-0 mt-1" />
                      <div>
                        <div className="text-xs font-semibold text-white">Multi-LLM Dispatch</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">Gemini 1.5/2.0, Groq LPU, and Ollama edge</div>
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-start gap-3">
                      <Server className="w-4 h-4 text-indigo-400 shrink-0 mt-1" />
                      <div>
                        <div className="text-xs font-semibold text-white">FastAPI Async Core</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">High-concurrency WebSocket event streaming</div>
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-start gap-3">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                      <div>
                        <div className="text-xs font-semibold text-white">Schema-Safe Tool Runner</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">Strict Pydantic JSON verification</div>
                      </div>
                    </div>
                  </div>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cypherProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700/60 text-[11px] font-mono text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action CTAs */}
                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-800/80">
                    <Link
                      href="/projects/cypher-os"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-lg shadow-sky-500/25 hover:scale-[1.02] cursor-pointer"
                    >
                      <span>Explore Dedicated Case Study</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    <button
                      onClick={() => setActiveModalProject(cypherProject)}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-medium text-xs sm:text-sm transition-all cursor-pointer"
                    >
                      <Layers className="w-4 h-4 text-purple-400" />
                      <span>Quick Architecture Modal</span>
                    </button>

                    <a
                      href={cypherProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 transition-colors"
                      title="Inspect Code"
                      aria-label="Cypher OS GitHub"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Right Column: Visual Architecture Preview (5 cols) */}
                <div className="lg:col-span-5 relative">
                  <div
                    onClick={() => setActiveModalProject(cypherProject)}
                    className="relative rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-950 shadow-2xl cursor-pointer group"
                  >
                    <Image
                      src={cypherProject.architectureImage || cypherProject.coverImage || "/projects/cypher-os.svg"}
                      alt="Cypher OS Architecture Matrix"
                      width={600}
                      height={400}
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-slate-300">
                      <span className="flex items-center gap-1.5 text-sky-400">
                        <Zap className="w-3.5 h-3.5" />
                        <span>Real-time Voice &amp; LLM Stream</span>
                      </span>
                      <span className="text-[11px] text-slate-400 underline">Click to inspect</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            PRIORITY 2: LIFELINK — SECOND FEATURED PROJECT
            ========================================================================= */}
        <div className="relative mb-20">
          <div className="relative rounded-3xl bg-slate-900/70 border border-slate-800 hover:border-sky-500/30 transition-all duration-300 p-6 sm:p-10 backdrop-blur-xl">
            {/* Top Priority 02 Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-slate-800/80 mb-8">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                  PRIORITY 02 // INDIA-FOCUSED EMERGENCY DISPATCH
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-red-300 bg-red-950/40 border border-red-500/30 px-3 py-1 rounded-full">
                <MapPin className="w-3.5 h-3.5" />
                <span>Pilot Testbed: Nagpur, Maharashtra</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Visual graphic */}
              <div className="lg:col-span-5 order-2 lg:order-1">
                <div
                  onClick={() => setActiveModalProject(lifelinkProject)}
                  className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 cursor-pointer group shadow-xl"
                >
                  <Image
                    src={lifelinkProject.architectureImage || lifelinkProject.coverImage || "/projects/lifelink.svg"}
                    alt="LifeLink Ecosystem Architecture"
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-70" />
                  <div className="absolute bottom-3 left-4 text-xs font-mono text-slate-300">
                    <span>3 Synchronized User Ecosystems</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Narrative & 3 Ecosystems */}
              <div className="lg:col-span-7 space-y-5 order-1 lg:order-2">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white">
                    {lifelinkProject.title}
                  </h3>
                  <p className="text-sm sm:text-base text-sky-400 font-medium mt-0.5">
                    {lifelinkProject.tagline}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {lifelinkProject.fullDescription}
                </p>

                {/* 3 Ecosystem Badges */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-sky-400 mb-1">
                      <User className="w-3.5 h-3.5" />
                      <span>Patient Portal</span>
                    </div>
                    <div className="text-[11px] text-slate-400">One-tap SOS, ambulance requests &amp; hospital discovery</div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-red-400 mb-1">
                      <Ambulance className="w-3.5 h-3.5" />
                      <span>Ambulance HUD</span>
                    </div>
                    <div className="text-[11px] text-slate-400">OSRM navigation, dispatch queue &amp; live GPS broadcast</div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-purple-400 mb-1">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>Hospital Panel</span>
                    </div>
                    <div className="text-[11px] text-slate-400">Trauma countdown, bed inventory &amp; doctor on-call alerts</div>
                  </div>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {lifelinkProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-md bg-slate-800 border border-slate-700/60 text-[11px] font-mono text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-3">
                  <Link
                    href="/projects/lifelink"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-md shadow-sky-500/20 cursor-pointer"
                  >
                    <span>View LifeLink Case Study</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <button
                    onClick={() => setActiveModalProject(lifelinkProject)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm transition-colors cursor-pointer"
                  >
                    <span>Quick Specs</span>
                  </button>

                  <a
                    href={lifelinkProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                    title="Inspect Code"
                    aria-label="LifeLink GitHub"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            PRIORITIES 3, 4, 5: FITMATE, FORCE FITNESS / FORCE HQ, MB HQ
            ========================================================================= */}
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
              TARGETED APPLICATIONS &amp; VENTURE TOOLS // PRIORITIES 03 — 05
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 3. FITMATE */}
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between backdrop-blur-md">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-sky-500/10 text-sky-300 border border-sky-500/30">
                    PRIORITY 03 // HEALTHTECH
                  </span>
                  <span className="text-xs font-mono text-emerald-400">Active</span>
                </div>

                <div
                  onClick={() => setActiveModalProject(fitmateProject)}
                  className="relative h-40 w-full rounded-xl overflow-hidden bg-slate-950 mb-4 cursor-pointer group"
                >
                  <Image
                    src={fitmateProject.coverImage || "/projects/fitmate.svg"}
                    alt={fitmateProject.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <h3 className="text-xl font-bold font-heading text-white">{fitmateProject.title}</h3>
                <p className="text-xs text-sky-400 font-medium mt-0.5 mb-2">{fitmateProject.tagline}</p>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {fitmateProject.description}
                </p>

                <div className="space-y-1.5 text-xs text-slate-400 mb-4">
                  <div className="flex items-start gap-1.5">
                    <span className="text-sky-400">▹</span>
                    <span>Indian regional foods &amp; branded items support</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="text-sky-400">▹</span>
                    <span>Calorie &amp; protein tracking with serving normalization</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="text-sky-400">▹</span>
                    <span>Custom diet plan builder with Diet A/B cyclic rotation</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {fitmateProject.tags.slice(0, 4).map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-slate-400">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => setActiveModalProject(fitmateProject)}
                  className="text-xs font-semibold text-sky-400 hover:text-sky-300 transition-colors cursor-pointer"
                >
                  View Details
                </button>
                <a
                  href={fitmateProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
                  aria-label="FitMate GitHub"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* 4. FORCE FITNESS / FORCE HQ */}
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between backdrop-blur-md">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
                    PRIORITY 04 // OPERATIONS &amp; SAAS
                  </span>
                  <span className="text-xs font-mono text-emerald-400">Completed</span>
                </div>

                <div
                  onClick={() => setActiveModalProject(forceFitnessProject)}
                  className="relative h-40 w-full rounded-xl overflow-hidden bg-slate-950 mb-4 cursor-pointer group"
                >
                  <Image
                    src={forceFitnessProject.coverImage || "/projects/force-fitness.svg"}
                    alt={forceFitnessProject.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <h3 className="text-xl font-bold font-heading text-white">{forceFitnessProject.title}</h3>
                <p className="text-xs text-indigo-400 font-medium mt-0.5 mb-2">{forceFitnessProject.tagline}</p>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {forceFitnessProject.description}
                </p>

                {/* Core question callout */}
                <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 text-[11px] text-slate-300 italic mb-4">
                  &ldquo;Mere gym ka paisa, members aur daily operations ka kya status hai?&rdquo;
                </div>

                <div className="space-y-1.5 text-xs text-slate-400 mb-4">
                  <div className="flex items-start gap-1.5">
                    <span className="text-indigo-400">▹</span>
                    <span>Member management &amp; lifecycle renewals</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="text-indigo-400">▹</span>
                    <span>Fee tracking &amp; dues status monitoring</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="text-indigo-400">▹</span>
                    <span>Owner control dashboard with business metrics</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {forceFitnessProject.tags.slice(0, 4).map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-slate-400">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => setActiveModalProject(forceFitnessProject)}
                  className="text-xs font-semibold text-sky-400 hover:text-sky-300 transition-colors cursor-pointer"
                >
                  View Details
                </button>
                <a
                  href={forceFitnessProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
                  aria-label="Force Fitness GitHub"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* 5. MB HQ — MIDNIGHT BUILDS HQ */}
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between backdrop-blur-md">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-purple-500/10 text-purple-300 border border-purple-500/30">
                    PRIORITY 05 // VENTURE TOOL
                  </span>
                  <span className="text-xs font-mono text-purple-400">Internal HQ</span>
                </div>

                <div
                  onClick={() => setActiveModalProject(mbHqProject)}
                  className="relative h-40 w-full rounded-xl overflow-hidden bg-slate-950 mb-4 cursor-pointer group"
                >
                  <Image
                    src={mbHqProject.coverImage || "/projects/mb-hq.svg"}
                    alt={mbHqProject.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <h3 className="text-xl font-bold font-heading text-white">{mbHqProject.title}</h3>
                <p className="text-xs text-purple-400 font-medium mt-0.5 mb-2">{mbHqProject.tagline}</p>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {mbHqProject.description}
                </p>

                <div className="space-y-1.5 text-xs text-slate-400 mb-4">
                  <div className="flex items-start gap-1.5">
                    <span className="text-purple-400">▹</span>
                    <span>PDF lead importing &amp; structured data extraction</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="text-purple-400">▹</span>
                    <span>WhatsApp outreach workflows with template deep-links</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="text-purple-400">▹</span>
                    <span>Follow-up management &amp; sales pipeline visibility</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {mbHqProject.tags.slice(0, 4).map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-slate-400">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => setActiveModalProject(mbHqProject)}
                  className="text-xs font-semibold text-sky-400 hover:text-sky-300 transition-colors cursor-pointer"
                >
                  View Details
                </button>
                <a
                  href={mbHqProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
                  aria-label="MB HQ Live Demo"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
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
