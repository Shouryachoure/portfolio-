import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ExternalLink,
  MapPin,
  Ambulance,
  Building2,
  User,
  Layers,
  Zap,
  Route,
  Activity,
  ShieldCheck,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { projectsData } from "@/data/projects";

const lifelinkProject = projectsData.find((p) => p.id === "lifelink")!;

export const metadata: Metadata = {
  title: "LifeLink — Emergency Healthcare Coordination Platform Case Study | Shourya Choure",
  description:
    "Technical case study for LifeLink: an India-focused emergency healthcare coordination platform connecting patients, ambulance operators, and trauma centers with React 19, Node.js, Prisma, Supabase, and OSRM.",
  openGraph: {
    title: "LifeLink — Emergency Healthcare Coordination Case Study",
    description:
      "Explore the 3-tier emergency healthcare ecosystem and geospatial dispatch architecture engineered for Indian emergency medicine.",
    images: ["/projects/lifelink-architecture.svg"],
  },
};

export default function LifeLinkCaseStudy() {
  return (
    <div className="min-h-screen bg-[#020614] text-slate-100 selection:bg-sky-500/30 selection:text-white">
      {/* Top Ambient Glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-gradient-to-b from-sky-600/15 via-red-600/10 to-transparent rounded-full blur-[160px] pointer-events-none -z-10" />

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
            <span className="px-2.5 py-1 rounded-full bg-red-500/15 border border-red-500/30 text-red-300 text-xs font-mono flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
              <span>PILOT: NAGPUR, MAHARASHTRA</span>
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-16">
        {/* Project Hero Header */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-sky-400">
            <Activity className="w-3.5 h-3.5 text-red-400" />
            <span>EMERGENCY MEDICINE // GEOSPATIAL PLATFORM</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading text-white tracking-tight leading-[1.08]">
            LifeLink<span className="text-red-400">.</span>
          </h1>

          <p className="text-xl sm:text-2xl text-sky-400/90 font-medium max-w-3xl leading-snug">
            {lifelinkProject.tagline}
          </p>

          <p className="text-base sm:text-lg text-slate-300 max-w-4xl leading-relaxed">
            {lifelinkProject.fullDescription}
          </p>

          {/* Pilot Location Tag */}
          <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs font-mono text-slate-300 w-fit">
            <MapPin className="w-4 h-4 text-red-400" />
            <span>Pilot Testbed: Nagpur, Maharashtra (RTMNU Regional Hospitals &amp; Trauma Corridors)</span>
          </div>

          {/* Quick Action Links */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={lifelinkProject.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-xs sm:text-sm transition-all shadow-lg shadow-sky-500/20"
            >
              <span>Launch Live Interface</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={lifelinkProject.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-medium text-xs sm:text-sm transition-all"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Inspect Code Repository</span>
            </a>
          </div>
        </div>

        {/* 3 Major User Ecosystems */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-400">
            <Layers className="w-4 h-4" />
            <span>01 // Three Major User Ecosystems</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white">
            Role-Based Synchronized Experience
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl">
            Emergency medical dispatch requires tailored UX for three distinct actors operating under severe cognitive and time stress.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Ecosystem 1 */}
            <div className="p-6 rounded-2xl bg-slate-900/70 border border-sky-500/30 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400">
                    <User className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono text-sky-400 uppercase">Actor 01</span>
                </div>
                <h3 className="text-lg font-bold font-heading text-white mb-2">Patient Portal</h3>
                <p className="text-xs text-slate-400 mb-4">
                  Zero cognitive barrier interface for distress callers in critical need of immediate help.
                </p>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="text-sky-400">▹</span>
                    <span>One-tap Emergency SOS with reverse-geocoding</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sky-400">▹</span>
                    <span>Live GPS tracking of inbound ambulance with realistic ETA</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sky-400">▹</span>
                    <span>Nearby hospital discovery and ICU bed availability verification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sky-400">▹</span>
                    <span>Doctor appointment booking for non-emergency healthcare</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-3 border-t border-slate-800 text-[10px] font-mono text-slate-500">
                Optimized for Mobile Web
              </div>
            </div>

            {/* Ecosystem 2 */}
            <div className="p-6 rounded-2xl bg-slate-900/70 border border-red-500/30 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400">
                    <Ambulance className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono text-red-400 uppercase">Actor 02</span>
                </div>
                <h3 className="text-lg font-bold font-heading text-white mb-2">Ambulance Operator HUD</h3>
                <p className="text-xs text-slate-400 mb-4">
                  High-contrast driver console built for fast-moving in-cabin emergency response.
                </p>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">▹</span>
                    <span>Real-time dispatch distress queue with instant accept/reject</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">▹</span>
                    <span>OSRM-calculated shortest path route on Leaflet OpenStreetMap</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">▹</span>
                    <span>Automatic 2-second interval GPS telemetry broadcast</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">▹</span>
                    <span>Pre-arrival patient condition handover to trauma center</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-3 border-t border-slate-800 text-[10px] font-mono text-slate-500">
                Driver Navigation HUD
              </div>
            </div>

            {/* Ecosystem 3 */}
            <div className="p-6 rounded-2xl bg-slate-900/70 border border-purple-500/30 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono text-purple-400 uppercase">Actor 03</span>
                </div>
                <h3 className="text-lg font-bold font-heading text-white mb-2">Hospital Trauma Panel</h3>
                <p className="text-xs text-slate-400 mb-4">
                  Trauma center dashboard displaying inbound ambulances, bed status, and surgical on-call readiness.
                </p>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400">▹</span>
                    <span>Incoming ambulance arrival countdown with preliminary vitals</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400">▹</span>
                    <span>ICU, emergency bed, and ventilator capacity management</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400">▹</span>
                    <span>Doctor on-call alerts and surgical team standby alerts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400">▹</span>
                    <span>Inter-hospital transfer coordination for Nagpur medical centers</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-3 border-t border-slate-800 text-[10px] font-mono text-slate-500">
                Emergency Command Center
              </div>
            </div>
          </div>
        </section>

        {/* System Architecture Diagram */}
        <section className="space-y-6">
          <div className="flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-red-400 mb-3">
              <Route className="w-3.5 h-3.5" />
              <span>02 // ARCHITECTURE &amp; DATA PIPELINE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white">
              End-to-End Emergency Dispatch Architecture
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Geospatial dispatch routing, Node.js + Express backend, Prisma ORM, and Supabase PostgreSQL persistence.
            </p>
          </div>

          <div className="relative w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl p-2 sm:p-4">
            <Image
              src="/projects/lifelink-architecture.svg"
              alt="LifeLink Emergency Healthcare Coordination Architecture"
              width={1000}
              height={640}
              className="w-full h-auto object-contain rounded-xl"
              priority
            />
          </div>
        </section>

        {/* Technical Stack Specifications */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-400">
            <Zap className="w-4 h-4" />
            <span>03 // Technical Stack Composition</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white">
            Modern, Open-Source Infrastructure
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {lifelinkProject.tags.map((tag) => (
              <div
                key={tag}
                className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 text-center flex flex-col items-center justify-center gap-1"
              >
                <span className="text-sm font-semibold text-slate-200">{tag}</span>
                <span className="text-[10px] font-mono text-slate-500">Core Technology</span>
              </div>
            ))}
          </div>
        </section>

        {/* Engineering Challenges & Solutions */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
            <ShieldCheck className="w-4 h-4" />
            <span>04 // Engineering Challenges &amp; Solutions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white">
            Solving Real Indian Healthcare Realities
          </h2>

          <div className="space-y-4">
            {lifelinkProject.challenges?.map((item, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800/80 space-y-3"
              >
                <div className="text-base font-bold text-sky-300 flex items-center gap-2">
                  <span className="text-amber-400 font-mono text-sm">CHALLENGE {i + 1}:</span>
                  <span>{item.challenge}</span>
                </div>
                <div className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-4 border-l-2 border-red-500/40">
                  <strong className="text-white block mb-1">Engineering Solution:</strong>
                  {item.solution}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Implementation Status Breakdown */}
        <section className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                05 // Roadmap &amp; Progress
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-white mt-1">
                Verified Implemented Features vs. Roadmap
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-mono text-slate-300">
              Nagpur Pilot Milestones
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {/* Implemented */}
            <div className="p-5 rounded-xl bg-slate-950/70 border border-emerald-500/30 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-emerald-400 uppercase">
                <CheckCircle2 className="w-4 h-4" />
                <span>Implemented &amp; Verified</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {lifelinkProject.statusBreakdown?.implemented.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* In-Progress */}
            <div className="p-5 rounded-xl bg-slate-950/70 border border-purple-500/30 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-purple-400 uppercase">
                <Clock className="w-4 h-4" />
                <span>Roadmap / In Progress</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {lifelinkProject.statusBreakdown?.planned.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-purple-400 mt-0.5">○</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Bottom Navigation */}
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
              href="/projects/cypher-os"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-sky-400 border border-slate-800 text-xs sm:text-sm font-medium transition-colors"
            >
              <span>Previous: Cypher OS Flagship Case Study</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
