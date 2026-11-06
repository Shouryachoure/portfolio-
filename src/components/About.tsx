"use client";

import React, { useState, useEffect } from "react";
import { GraduationCap, MapPin, Compass, Lightbulb, ArrowUpRight } from "lucide-react";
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
    <section id="about" className="py-24 relative overflow-hidden bg-[#040407]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14 pb-4 border-b border-white/[0.06]">
          <div className="text-xs font-mono tracking-wider text-violet-400 uppercase mb-2">
            02 / ABOUT
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight">
            Beyond the Code<span className="text-violet-400">.</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-xl">
            Engineering intelligent systems at the intersection of AI modeling and modern full-stack development.
          </p>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Narrative & Philosophy (7 cols) */}
          <div className="lg:col-span-7 space-y-7">
            {/* Story Paragraphs */}
            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              {personalData.aboutText.map((paragraph, idx) => (
                <p key={idx} className="relative pl-4 border-l border-violet-500/30">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Developer Philosophy Card */}
            <div className="p-6 rounded-xl bg-white/[0.02] border border-white/[0.08] shadow-sm">
              <div className="flex items-center gap-2 text-violet-300 text-xs font-mono uppercase tracking-wider mb-2">
                <Lightbulb className="w-3.5 h-3.5 text-violet-400" />
                <span>Developer Philosophy</span>
              </div>
              <blockquote className="text-xs sm:text-sm text-slate-200 italic font-medium leading-relaxed">
                &ldquo;{personalData.philosophy}&rdquo;
              </blockquote>
            </div>

            {/* Primary Technical Interests */}
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                <Compass className="w-3.5 h-3.5 text-violet-400" />
                <span>Primary Engineering Interests</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {personalData.interests.map((interest) => (
                  <span
                    key={interest}
                    className="px-3 py-1 rounded-full bg-white/[0.02] border border-white/[0.08] text-xs font-medium text-slate-300 hover:border-violet-500/40 hover:text-white transition-colors"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Location & Education HUD (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {/* Location & Time HUD Card */}
            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.08]">
              <div className="flex items-center justify-between mb-3 text-xs font-mono">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-violet-400" />
                  <span>LOCATION</span>
                </span>
                <span className="flex items-center gap-1.5 text-emerald-400 text-[11px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>LIVE IST</span>
                </span>
              </div>
              <div className="text-lg font-bold text-white font-heading">{personalData.location}</div>
              <div className="text-xs text-slate-400 mt-0.5">21.1458° N, 79.0882° E (Maharashtra)</div>
              <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between font-mono text-xs">
                <span className="text-slate-500">Local Time:</span>
                <span className="text-slate-200 font-semibold">{localTime || "IST (UTC+5:30)"}</span>
              </div>
            </div>

            {/* Education Quick Card */}
            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.08]">
              <div className="flex items-center gap-2 text-xs font-mono text-violet-400 mb-2">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>ACADEMIC FOUNDATION</span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white font-heading">{educationData.degree}</h3>
              <p className="text-xs text-violet-300 mt-0.5 font-medium">{educationData.specialization}</p>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                {educationData.institution} • {educationData.university}
              </p>
              <div className="mt-3 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono">
                <span className="text-slate-500">Target Graduation:</span>
                <span className="px-2 py-0.5 rounded bg-white/[0.04] text-slate-300">
                  Class of {educationData.expectedGraduation}
                </span>
              </div>
            </div>

            {/* Independent Initiative Card */}
            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.08] flex items-center justify-between">
              <div>
                <div className="text-[11px] font-mono text-violet-400 uppercase">Independent Initiative</div>
                <div className="text-sm font-bold text-white mt-0.5">Midnight Builds</div>
                <div className="text-xs text-slate-400 mt-0.5">Digital products &amp; client solutions</div>
              </div>
              <a
                href="https://midnightbuildsdev.ai.studio/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-white/[0.08] hover:border-violet-400/40 text-slate-300 hover:text-white transition-colors"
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
