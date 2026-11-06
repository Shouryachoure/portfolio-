"use client";

import React from "react";
import { Briefcase, ExternalLink, CheckCircle2 } from "lucide-react";
import { experienceData } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#040407]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14 pb-4 border-b border-white/[0.06]">
          <div className="text-xs font-mono tracking-wider text-violet-400 uppercase mb-2">
            04 / EXPERIENCE
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight">
            Where I&apos;ve Built<span className="text-violet-400">.</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-xl">
            Real-world product engineering, client software implementations, and practical hands-on development.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative pl-6 sm:pl-8 border-l border-white/[0.08] space-y-10">
          {experienceData.map((exp, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline Node Point */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 flex items-center justify-center w-5 h-5 rounded-full bg-[#040407] border border-violet-400">
                <div className="w-1.5 h-1.5 rounded-full bg-violet-400" />
              </div>

              {/* Experience Card */}
              <div className="p-6 sm:p-7 rounded-xl bg-white/[0.02] border border-white/[0.08] hover:border-violet-500/30 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-lg sm:text-xl font-bold font-heading text-white">
                        {exp.role}
                      </h3>
                      {exp.statusBadge && (
                        <span className="px-2.5 py-0.5 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-[10px] font-mono">
                          {exp.statusBadge}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-sm font-medium text-violet-300">
                        {exp.organization}
                      </span>
                      {exp.link && (
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-400 hover:text-white transition-colors"
                          title="Visit Midnight Builds"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end text-xs font-mono text-slate-400">
                    <span className="text-slate-300 font-semibold">{exp.period}</span>
                    <span className="text-slate-500 mt-0.5">{exp.location}</span>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-2 mt-5 text-xs sm:text-sm text-slate-300">
                  {exp.description.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-violet-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="mt-5 pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full bg-white/[0.03] border border-white/[0.06] text-[11px] font-mono text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note on Transparency */}
        <div className="mt-10 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] max-w-xl flex items-center gap-2.5 text-xs text-slate-400">
          <Briefcase className="w-4 h-4 text-violet-400 shrink-0" />
          <span>
            Dates and venture details are kept verified and editable in <code className="text-slate-300 font-mono">src/data/experience.ts</code> without fabricated claims.
          </span>
        </div>
      </div>
    </section>
  );
}
