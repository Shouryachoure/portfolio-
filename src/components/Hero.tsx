"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { ArrowRight, ArrowDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { personalData } from "@/data/personal";
import { ResumeModal } from "./ResumeModal";

// Lazy load 3D wave canvas with ssr: false
const ThreeCanvas = dynamic(() => import("./ThreeCanvas"), {
  ssr: false,
  loading: () => (
    <div className="relative w-full h-[320px] sm:h-[440px] md:h-[520px] lg:h-[580px] flex items-center justify-center pointer-events-none select-none">
      <div className="w-[260px] h-[260px] rounded-full bg-violet-600/10 blur-[80px]" />
    </div>
  ),
});

export function Hero() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const scrollTo = (id: string) => {
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 overflow-hidden"
    >
      {/* Background subtle atmospheric lighting */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-[160px] pointer-events-none -z-10" />

      {/* Main Hero Container */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-6 sm:py-12">
          {/* Left Column: Typography & CTAs (6-7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left z-10">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-slate-300 text-xs font-mono mb-6 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
              <span>AI/ML ENGINEER</span>
              <span className="text-slate-600">|</span>
              <span>FULL-STACK DEVELOPER</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[4.2rem] font-bold tracking-tight text-white font-heading leading-[1.1] mb-6">
              Engineering the future,<br />
              one <span className="text-violet-400">idea</span> at a time.
            </h1>

            {/* Supporting Personal Narrative */}
            <p className="text-slate-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mb-8">
              Hi, I&apos;m <strong className="text-slate-200 font-semibold">{personalData.name}</strong>. {personalData.supportingText}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <button
                onClick={() => scrollTo("projects")}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-slate-200 text-black font-semibold text-xs sm:text-sm transition-all duration-200 cursor-pointer shadow-sm"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setResumeModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-transparent hover:bg-white/[0.04] border border-white/[0.14] hover:border-white/[0.25] text-slate-200 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer"
              >
                <span>Download Resume</span>
                <ArrowDown className="w-3.5 h-3.5 text-slate-400" />
              </button>
            </div>

            {/* Minimal Social Icons */}
            <div className="flex items-center gap-2.5">
              <a
                href={personalData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2 rounded-lg border border-white/[0.08] hover:border-violet-400/40 text-slate-400 hover:text-white transition-colors bg-white/[0.02]"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={personalData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2 rounded-lg border border-white/[0.08] hover:border-violet-400/40 text-slate-400 hover:text-white transition-colors bg-white/[0.02]"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalData.socials.email}`}
                aria-label="Email Shourya"
                className="p-2 rounded-lg border border-white/[0.08] hover:border-violet-400/40 text-slate-400 hover:text-white transition-colors bg-white/[0.02]"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Dotted 3D Wave & Minimalist Corner Watermark (5 cols) */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* Top Right Editorial Watermark Text (from reference) */}
            <div className="hidden xl:flex absolute -top-8 right-0 flex-col items-end gap-2 text-right select-none pointer-events-none opacity-40">
              <span className="text-sm font-mono text-slate-400 font-light">+</span>
              <div className="flex flex-col text-[10px] font-mono tracking-[0.25em] text-slate-400 leading-tight">
                <span>AI</span>
                <span>PRODUCTS</span>
                <span>SYSTEMS</span>
                <span>SOLUTIONS</span>
              </div>
            </div>

            {/* 3D Particle Wave */}
            <div className="w-full relative">
              <ThreeCanvas />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Horizontal Bar & Metrics Divider (from reference) */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full mt-4">
        <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          {/* Key Metrics / Highlights */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2 text-slate-400">
            <span className="flex items-center gap-2">
              <strong className="text-white font-mono">5+</strong>
              <span>Major Projects</span>
            </span>
            <span className="text-slate-700 hidden sm:inline">|</span>
            <span>Full-Stack Development</span>
            <span className="text-slate-700 hidden sm:inline">|</span>
            <span>AI Integration</span>
            <span className="text-slate-700 hidden sm:inline">|</span>
            <span>Product Engineering</span>
          </div>

          {/* Scroll Down Indicator */}
          <button
            onClick={() => scrollTo("projects")}
            className="flex items-center gap-2.5 text-[11px] text-slate-400 hover:text-violet-300 transition-colors cursor-pointer group"
          >
            <div className="w-4 h-6 rounded-full border border-white/[0.2] group-hover:border-violet-400 flex items-start justify-center p-0.5 transition-colors">
              <div className="w-1 h-1.5 rounded-full bg-violet-400 animate-bounce" />
            </div>
            <div className="flex flex-col text-[10px] leading-tight text-left">
              <span>SCROLL</span>
              <span>DOWN ↓</span>
            </div>
          </button>
        </div>
      </div>

      {/* Resume Modal */}
      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </section>
  );
}
