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
    <div className="min-h-screen bg-[#040407] text-slate-100 selection:bg-violet-500/30 selection:text-white">
      {/* Top ambient glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-red-600/5 rounded-full blur-[140px] pointer-events-none -z-10" />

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
            <span className="px-2.5 py-0.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-mono">
              PILOT: NAGPUR, MAHARASHTRA
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-12 sm:py-16 space-y-16">
        {/* Project Hero Header */}
        <div className="space-y-4">
          <div className="text-xs font-mono tracking-wider text-red-400 uppercase">
            02 / HEALTHCARE &amp; GEOSPATIAL // CASE STUDY
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading text-white tracking-tight leading-[1.08]">
            LifeLink<span className="text-red-400">.</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 font-medium max-w-2xl">
            {lifelinkProject.tagline}
          </p>

          <p className="text-sm sm:text-base text-slate-400 max-w-3xl leading-relaxed">
            {lifelinkProject.fullDescription}
          </p>

          {/* Pilot Location Tag */}
          <div className="flex items-center gap-2 p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.06] text-xs font-mono text-slate-300 w-fit">
            <MapPin className="w-3.5 h-3.5 text-red-400" />
            <span>Pilot Testbed: Nagpur, Maharashtra (RTMNU Regional Hospitals &amp; Trauma Corridors)</span>
          </div>

          {/* Quick Action Links */}
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <a
              href={lifelinkProject.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-200 text-black font-semibold text-xs transition-all shadow-sm"
            >
              <span>Launch Live Interface</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={lifelinkProject.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/[0.12] hover:border-white/[0.25] text-slate-300 text-xs font-medium transition-colors bg-white/[0.02]"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>Inspect Code Repository</span>
            </a>
          </div>
        </div>

        {/* 3 Major User Ecosystems */}
        <section className="space-y-4">
          <div className="text-xs font-mono tracking-wider text-slate-400 uppercase">
            01 // THREE SYNCHRONIZED USER ECOSYSTEMS
          </div>
          <h2 className="text-2xl font-bold font-heading text-white">
            Role-Based Synchronized Experience
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
            Designed to eliminate the &ldquo;Golden Hour&rdquo; communication bottleneck across patients, ambulance drivers, and trauma coordinators.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
            {/* Ecosystem 1 */}
            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.08] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.06] text-violet-300">
                    <User className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase">Ecosystem 01</span>
                </div>
                <h3 className="text-base font-bold font-heading text-white mb-1.5">Patient Portal</h3>
                <p className="text-xs text-slate-400 mb-3">
                  Zero cognitive load interface for callers in critical distress.
                </p>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  <li className="flex items-start gap-1.5">
                    <span className="text-violet-400">▹</span>
                    <span>One-tap SOS with automated reverse-geocoding</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-violet-400">▹</span>
                    <span>Real-time ambulance tracking with realistic ETA</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-violet-400">▹</span>
                    <span>Nearby verified hospital directory &amp; ICU availability</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-violet-400">▹</span>
                    <span>Doctor appointment booking for non-emergencies</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Ecosystem 2 */}
            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.08] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.06] text-red-400">
                    <Ambulance className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase">Ecosystem 02</span>
                </div>
                <h3 className="text-base font-bold font-heading text-white mb-1.5">Ambulance Driver HUD</h3>
                <p className="text-xs text-slate-400 mb-3">
                  High-contrast in-cabin navigation for fast-moving response.
                </p>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  <li className="flex items-start gap-1.5">
                    <span className="text-red-400">▹</span>
                    <span>Distress queue with accept &amp; re-route dispatch</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-red-400">▹</span>
                    <span>OSRM turn-by-turn routing on OpenStreetMap</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-red-400">▹</span>
                    <span>2-second interval GPS telemetry broadcast</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-red-400">▹</span>
                    <span>Pre-arrival patient condition handover</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Ecosystem 3 */}
            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.08] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.06] text-purple-400">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase">Ecosystem 03</span>
                </div>
                <h3 className="text-base font-bold font-heading text-white mb-1.5">Hospital Trauma Panel</h3>
                <p className="text-xs text-slate-400 mb-3">
                  Trauma center command panel for ER coordinators.
                </p>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  <li className="flex items-start gap-1.5">
                    <span className="text-purple-400">▹</span>
                    <span>Live GPS arrival countdown with preliminary vitals</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-purple-400">▹</span>
                    <span>ICU, emergency bed, and ventilator inventory</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-purple-400">▹</span>
                    <span>Doctor on-call shift management &amp; surgical alerts</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-purple-400">▹</span>
                    <span>Inter-hospital transfer coordination for Nagpur</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* System Architecture Diagram */}
        <section className="space-y-4">
          <div className="flex flex-col items-start">
            <div className="text-xs font-mono tracking-wider text-red-400 uppercase mb-1">
              02 // ARCHITECTURE &amp; GEOSPATIAL ENGINE
            </div>
            <h2 className="text-2xl font-bold font-heading text-white">
              Emergency Dispatch &amp; Routing Topology
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Geospatial routing via Leaflet and OSRM, Node.js + Express backend, Prisma ORM, and Supabase PostgreSQL persistence.
            </p>
          </div>

          <div className="relative w-full rounded-2xl overflow-hidden border border-white/[0.08] bg-[#02040a] p-2 sm:p-4">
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

        {/* Engineering Challenges */}
        <section className="space-y-4">
          <div className="text-xs font-mono tracking-wider text-slate-400 uppercase">
            03 // TECHNICAL HURDLES &amp; SOLUTIONS
          </div>
          <h2 className="text-2xl font-bold font-heading text-white">
            Engineering for Indian Infrastructure
          </h2>

          <div className="space-y-3.5">
            {lifelinkProject.challenges?.map((item, i) => (
              <div
                key={i}
                className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-2"
              >
                <div className="text-sm font-bold text-slate-200 flex items-center gap-2">
                  <span className="text-red-400 font-mono text-xs">CHALLENGE {i + 1}:</span>
                  <span>{item.challenge}</span>
                </div>
                <div className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-3 border-l border-red-500/40">
                  <strong className="text-white block mb-0.5">Solution:</strong>
                  {item.solution}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Implementation Status */}
        <section className="p-6 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                04 // NAGPUR PILOT PROGRESS
              </div>
              <h2 className="text-xl font-bold font-heading text-white mt-0.5">
                Verified Implemented Features vs. Roadmap
              </h2>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-white/[0.04] text-xs font-mono text-slate-300 border border-white/[0.08]">
              MH-31 Corridor
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-lg bg-black/40 border border-emerald-500/20 space-y-2">
              <div className="text-xs font-mono font-bold text-emerald-400 uppercase flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Implemented &amp; Tested</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {lifelinkProject.statusBreakdown?.implemented.map((item, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-emerald-400">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-lg bg-black/40 border border-purple-500/20 space-y-2">
              <div className="text-xs font-mono font-bold text-purple-400 uppercase flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>Roadmap / In Progress</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {lifelinkProject.statusBreakdown?.planned.map((item, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-purple-400">○</span>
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
            href="/projects/cypher-os"
            className="inline-flex items-center gap-1.5 text-violet-300 hover:text-white transition-colors"
          >
            <span>Previous: Cypher OS Flagship Case Study →</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
