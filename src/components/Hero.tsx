"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Mail, Sparkles, FileText, ArrowRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { personalData } from "@/data/personal";
import { ResumeModal } from "./ResumeModal";

// Lazy load 3D Canvas with ssr: false so page paint is instant
const ThreeCanvas = dynamic(() => import("./ThreeCanvas"), {
  ssr: false,
  loading: () => (
    <div className="relative w-full h-[380px] sm:h-[480px] md:h-[560px] lg:h-[620px] flex items-center justify-center">
      <div className="w-48 h-48 rounded-full border border-sky-500/20 animate-pulse" />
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
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Background Ambient Glow Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-b from-sky-600/10 via-purple-600/10 to-transparent rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute -top-24 left-1/4 w-[350px] h-[350px] bg-sky-500/10 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute top-1/2 right-1/4 w-[350px] h-[350px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Subtle Grid Backdrop */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none -z-10"
        style={{
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[calc(100vh-140px)]">
          {/* Left Column: Typography & CTAs (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left z-10">
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-sky-500/30 text-sky-300 text-xs font-mono mb-6 w-fit backdrop-blur-md shadow-sm shadow-sky-500/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400" />
              </span>
              <span>Open for Internships &amp; Collaborations</span>
            </div>

            {/* Intro Greeting */}
            <p className="text-base sm:text-lg font-medium text-slate-300 mb-2">
              {personalData.intro}
            </p>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-bold tracking-tight text-white font-heading leading-[1.08] mb-4">
              Engineering the{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-indigo-300 to-purple-400">
                future
              </span>
              ,<br />
              one idea at a time<span className="text-sky-400">.</span>
            </h1>

            {/* Role Title */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm sm:text-base font-medium text-slate-300 mb-5">
              <span className="text-sky-300">AI &amp; Machine Learning Engineer</span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-200">Full-Stack Developer</span>
              <span className="text-slate-600">•</span>
              <span className="text-purple-300">AI Product Builder</span>
            </div>

            {/* Supporting Text */}
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl mb-8">
              {personalData.supportingText}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <button
                onClick={() => scrollTo("projects")}
                className="group relative inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-slate-950 font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-sky-500/25 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setResumeModalOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-sky-500/40 text-slate-200 hover:text-white font-medium text-sm transition-all duration-300 backdrop-blur-md hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <FileText className="w-4 h-4 text-sky-400" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Social Icons & Location */}
            <div className="flex items-center gap-6 pt-6 border-t border-slate-800/80 text-sm text-slate-400">
              <span className="text-xs uppercase tracking-wider font-mono text-slate-500">Connect:</span>
              <div className="flex items-center gap-3">
                <a
                  href={personalData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-sky-500/50 hover:text-sky-400 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={personalData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-sky-500/50 hover:text-sky-400 transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${personalData.socials.email}`}
                  aria-label="Email Shourya"
                  className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-sky-500/50 hover:text-sky-400 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 ml-auto text-xs text-slate-400 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Nagpur, IN</span>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Interactive Centerpiece (5 cols) */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* 3D Centerpiece Canvas */}
            <div className="w-full relative">
              <ThreeCanvas />

              {/* Centerpiece Floating Label */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-slate-950/80 border border-slate-800 text-[11px] font-mono text-slate-400 backdrop-blur-md pointer-events-none flex items-center gap-2">
                <Sparkles className="w-3 h-3 text-sky-400 animate-spin [animation-duration:8s]" />
                <span>Interactive 3D Core • Drag to Rotate</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => scrollTo("about")}
            className="group flex flex-col items-center gap-2 text-xs font-mono text-slate-500 hover:text-sky-400 transition-colors focus:outline-none cursor-pointer"
            aria-label="Scroll down to About section"
          >
            <span>DISCOVER</span>
            <div className="w-5 h-8 rounded-full border border-slate-700 group-hover:border-sky-400 flex items-start justify-center p-1 transition-colors">
              <div className="w-1 h-2 rounded-full bg-sky-400 animate-bounce" />
            </div>
          </button>
        </div>
      </div>

      {/* Resume Preview Modal */}
      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </section>
  );
}
