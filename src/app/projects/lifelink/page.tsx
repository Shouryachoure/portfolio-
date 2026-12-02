import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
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
import { ProjectArtwork } from "@/components/editorial/ProjectArtwork";

const lifelinkProject = projectsData.find((p) => p.id === "lifelink")!;

export const metadata: Metadata = {
  title: "LifeLink — Case Study | Shourya Choure",
  description:
    "Case study for LifeLink: an emergency healthcare coordination platform connecting patients, hospitals, and ambulance operators through location-based services.",
};

export default function LifeLinkCaseStudy() {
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
          <span className="px-2.5 py-0.5 bg-[#111111] text-[#F5F3EF] text-[10px] font-mono uppercase tracking-wider">
            02 // HealthTech
          </span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-14">
        {/* Hero */}
        <section className="space-y-5 pb-8 border-b border-[#111111]/15">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#111111]/20 bg-[#ECE8DF] text-xs font-mono text-[#111111]">
            <span className="text-[#ED252D] font-bold">02 {"//"}</span>
            <span>{lifelinkProject.wheelCategory ?? lifelinkProject.category}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading text-[#111111] tracking-tight uppercase">
            LifeLink<span className="text-[#ED252D]">.</span>
          </h1>

          <p className="text-lg sm:text-xl text-[#ED252D] font-semibold leading-relaxed">
            {lifelinkProject.tagline}
          </p>

          <p className="text-sm sm:text-base text-[#262523] max-w-3xl leading-relaxed">
            {lifelinkProject.fullDescription}
          </p>

          <div className="inline-flex items-center gap-2 px-3 py-2 border border-[#111111]/20 bg-[#ECE8DF] text-xs font-mono text-[#111111]">
            <MapPin className="w-3.5 h-3.5 text-[#ED252D]" />
            <span>Design Focus: {lifelinkProject.pilotLocation}</span>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {lifelinkProject.tags.map((tag) => (
              <span key={tag} className="editorial-pill">
                {tag}
              </span>
            ))}
          </div>

          {(lifelinkProject.demoUrl || lifelinkProject.githubUrl) && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {lifelinkProject.demoUrl && (
                <a
                  href={lifelinkProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#ED252D] hover:bg-[#111111] text-[#F5F3EF] font-mono uppercase tracking-[0.14em] font-semibold text-xs transition-colors"
                >
                  <span>Live Site</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {lifelinkProject.githubUrl && (
                <a
                  href={lifelinkProject.githubUrl}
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

        {/* Schematic */}
        <section className="space-y-4">
          <div className="space-y-1">
            <div className="text-xs font-mono uppercase tracking-wider text-[#ED252D] font-semibold">
              01 {"//"} GEOSPATIAL DISPATCH TOPOLOGY
            </div>
            <h2 className="text-2xl font-bold font-heading uppercase text-[#111111]">
              Visual Routing Flow
            </h2>
          </div>
          <div className="w-full h-64 sm:h-72 border-2 border-[#111111] overflow-hidden shadow-[6px_6px_0px_#ED252D]">
            <ProjectArtwork projectId="lifelink" />
          </div>
        </section>

        {/* Three Ecosystems */}
        <section className="space-y-4">
          <div className="text-xs font-mono tracking-wider text-[#ED252D] uppercase font-semibold">
            02 {"//"} COORDINATED WORKFLOWS
          </div>
          <h2 className="text-2xl font-bold font-heading uppercase text-[#111111]">
            Three Synchronized Roles
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 border border-[#111111] bg-[#F5F3EF]">
              <div className="flex items-center justify-between mb-3">
                <span className="p-2 border border-[#111111]/15 bg-[#ECE8DF]">
                  <User className="w-4 h-4 text-[#ED252D]" />
                </span>
                <span className="text-[10px] font-mono text-[#57534E] uppercase">Role 01</span>
              </div>
              <h3 className="text-base font-bold font-heading uppercase text-[#111111] mb-2">
                Patient Interface
              </h3>
              <ul className="space-y-1.5 text-xs text-[#262523]">
                <li>• Emergency SOS trigger with GPS coordinates</li>
                <li>• Live dispatch map view tracking nearby responders</li>
                <li>• Nearby hospital directory and emergency contact details</li>
              </ul>
            </div>

            <div className="p-5 border border-[#111111] bg-[#ECE8DF]">
              <div className="flex items-center justify-between mb-3">
                <span className="p-2 border border-[#111111]/15 bg-[#F5F3EF]">
                  <Ambulance className="w-4 h-4 text-[#ED252D]" />
                </span>
                <span className="text-[10px] font-mono text-[#57534E] uppercase">Role 02</span>
              </div>
              <h3 className="text-base font-bold font-heading uppercase text-[#111111] mb-2">
                Ambulance Operator View
              </h3>
              <ul className="space-y-1.5 text-xs text-[#262523]">
                <li>• Incoming distress queue with location context</li>
                <li>• OpenStreetMap and OSRM route visualization</li>
                <li>• Live location updates synced to patient &amp; hospital</li>
              </ul>
            </div>

            <div className="p-5 border border-[#111111] bg-[#F5F3EF]">
              <div className="flex items-center justify-between mb-3">
                <span className="p-2 border border-[#111111]/15 bg-[#ECE8DF]">
                  <Building2 className="w-4 h-4 text-[#ED252D]" />
                </span>
                <span className="text-[10px] font-mono text-[#57534E] uppercase">Role 03</span>
              </div>
              <h3 className="text-base font-bold font-heading uppercase text-[#111111] mb-2">
                Hospital Control Panel
              </h3>
              <ul className="space-y-1.5 text-xs text-[#262523]">
                <li>• Incoming dispatch feed with arrival status</li>
                <li>• Ward, ICU, and emergency bed availability updates</li>
                <li>• Pre-arrival case coordination for ER intake</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Challenges */}
        <section className="space-y-4">
          <div className="text-xs font-mono tracking-wider text-[#ED252D] uppercase font-semibold">
            03 {"//"} ENGINEERING CHALLENGES
          </div>
          <h2 className="text-2xl font-bold font-heading uppercase text-[#111111]">
            Technical Hurdles &amp; Approach
          </h2>
          <div className="space-y-3.5">
            {lifelinkProject.challenges?.map((item, i) => (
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

        {/* Implementation Status */}
        <section className="p-6 border border-[#111111] bg-[#ECE8DF] space-y-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#ED252D] font-semibold">
              04 {"//"} IMPLEMENTATION STATUS
            </div>
            <h2 className="text-xl font-bold font-heading uppercase text-[#111111] mt-0.5">
              Current Scope vs. Planned Work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 border border-[#111111]/20 bg-[#F5F3EF] space-y-2">
              <div className="text-xs font-mono font-bold text-[#111111] uppercase flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#ED252D]" />
                <span>Implemented</span>
              </div>
              <ul className="space-y-1.5 text-xs text-[#262523]">
                {lifelinkProject.statusBreakdown?.implemented.map((item, i) => (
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
                <span>Planned</span>
              </div>
              <ul className="space-y-1.5 text-xs text-[#57534E]">
                {lifelinkProject.statusBreakdown?.planned.map((item, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-[#111111]">○</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Bottom Navigation */}
        <div className="pt-6 border-t border-[#111111]/15 flex items-center justify-between text-xs font-mono uppercase tracking-wider">
          <Link
            href="/projects/cypher-os"
            className="inline-flex items-center gap-1.5 text-[#57534E] hover:text-[#111111] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Previous: CYPHER OS</span>
          </Link>
          <Link
            href="/projects/fitmate"
            className="inline-flex items-center gap-1.5 text-[#ED252D] hover:text-[#111111] font-semibold transition-colors"
          >
            <span>Next: FITMATE</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </main>
    </div>
  );
}
