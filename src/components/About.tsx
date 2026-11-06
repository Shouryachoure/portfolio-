"use client";

import React, { useState, useEffect } from "react";
import { GraduationCap, MapPin, Compass, Lightbulb, Terminal, Cpu, ArrowUpRight } from "lucide-react";
import { personalData } from "@/data/personal";
import { educationData } from "@/data/education";

export function About() {
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Nagpur, India is IST (UTC+5:30)
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      setLocalTime(new Intl.DateTimeFormat("en-US", options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="py-28 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-sky-500/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-sky-400 mb-4">
            <Terminal className="w-3.5 h-3.5" />
            <span>01 // PERSPECTIVE &amp; PHILOSOPHY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight">
            Beyond the Code<span className="text-sky-400">.</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-xl">
            Architecting intelligent systems at the intersection of AI modeling and modern full-stack engineering.
          </p>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Narrative & Philosophy (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Story Paragraphs */}
            <div className="space-y-5 text-slate-300 text-base sm:text-lg leading-relaxed">
              {personalData.aboutText.map((paragraph, idx) => (
                <p key={idx} className="relative pl-4 border-l-2 border-sky-500/30">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Developer Philosophy Card */}
            <div className="relative p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-950/80 border border-slate-800/90 shadow-xl backdrop-blur-md">
              <div className="flex items-center gap-3 text-sky-400 text-xs font-mono uppercase tracking-wider mb-3">
                <Lightbulb className="w-4 h-4 text-amber-400" />
                <span>Developer Philosophy</span>
              </div>
              <blockquote className="text-sm sm:text-base text-slate-200 italic font-medium leading-relaxed">
                &ldquo;{personalData.philosophy}&rdquo;
              </blockquote>
            </div>

            {/* Primary Technical Interests */}
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                <Compass className="w-4 h-4 text-purple-400" />
                <span>Primary Engineering Interests</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {personalData.interests.map((interest) => (
                  <span
                    key={interest}
                    className="px-3.5 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs sm:text-sm font-medium text-slate-300 hover:border-sky-500/40 hover:text-sky-300 transition-colors"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Telemetry & Profile Dashboard (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {/* Location & Time HUD Card */}
            <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 backdrop-blur-md">
              <div className="flex items-center justify-between mb-4">
                <span className="flex items-center gap-2 text-xs font-mono text-slate-400">
                  <MapPin className="w-4 h-4 text-sky-400" />
                  <span>LOCATION TELEMETRY</span>
                </span>
                <span className="flex items-center gap-1.5 text-xs font-mono text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>LIVE IST</span>
                </span>
              </div>
              <div className="text-xl font-bold text-white font-heading">{personalData.location}</div>
              <div className="text-xs text-slate-400 mt-1">21.1458° N, 79.0882° E (Maharashtra)</div>
              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between font-mono text-xs">
                <span className="text-slate-500">Local Time:</span>
                <span className="text-sky-300 font-semibold">{localTime || "IST (UTC+5:30)"}</span>
              </div>
            </div>

            {/* Education Quick Card */}
            <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 backdrop-blur-md">
              <div className="flex items-center gap-2 text-xs font-mono text-purple-400 mb-3">
                <GraduationCap className="w-4 h-4" />
                <span>ACADEMIC FOUNDATION</span>
              </div>
              <h3 className="text-base font-bold text-white font-heading">{educationData.degree}</h3>
              <p className="text-xs text-sky-300 mt-1 font-medium">{educationData.specialization}</p>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                {educationData.institution} • {educationData.university}
              </p>
              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-500">Target Graduation:</span>
                <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                  Class of {educationData.expectedGraduation}
                </span>
              </div>
            </div>

            {/* Stats Highlights Grid */}
            <div className="grid grid-cols-2 gap-3">
              {personalData.stats.map((stat, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/80 hover:border-slate-700 transition-colors"
                >
                  <div className="text-xs font-mono text-slate-500 uppercase">{stat.label}</div>
                  <div className="text-lg font-bold font-heading text-sky-400 mt-1">{stat.value}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{stat.description}</div>
                </div>
              ))}
            </div>

            {/* Independent Initiative Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-purple-950/20 via-slate-900/60 to-slate-900/60 border border-purple-500/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-mono text-purple-400">INDEPENDENT INITIATIVE</div>
                  <div className="text-sm font-bold text-white">Midnight Builds</div>
                </div>
              </div>
              <a
                href="https://midnightbuildsdev.ai.studio/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                aria-label="Visit Midnight Builds"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

