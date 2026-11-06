"use client";

import React from "react";
import { Briefcase, Terminal, ExternalLink, CheckCircle2 } from "lucide-react";
import { experienceData } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="py-28 relative overflow-hidden bg-slate-950/40">
      {/* Background glow */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-sky-500/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-sky-400 mb-4">
            <Terminal className="w-3.5 h-3.5" />
            <span>04 // WORK HISTORY &amp; VENTURES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight">
            Where I&apos;ve Built<span className="text-sky-400">.</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-xl">
            Real-world product engineering, client software implementations, and practical hands-on development.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative pl-6 sm:pl-8 border-l border-slate-800 space-y-12">
          {experienceData.map((exp, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline Node Point */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 flex items-center justify-center w-5 h-5 rounded-full bg-slate-900 border-2 border-sky-400">
                <div className="w-1.5 h-1.5 rounded-full bg-sky-400" />
              </div>

              {/* Experience Card */}
              <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-sky-500/40 transition-all duration-300 backdrop-blur-md shadow-xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-xl sm:text-2xl font-bold font-heading text-white">
                        {exp.role}
                      </h3>
                      {exp.statusBadge && (
                        <span className="px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-[11px] font-mono">
                          {exp.statusBadge}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-base font-medium text-sky-400">
                        {exp.organization}
                      </span>
                      {exp.link && (
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-400 hover:text-sky-400 transition-colors"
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
                <ul className="space-y-3 mt-6 text-sm text-slate-300">
                  {exp.description.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-slate-800/60 border border-slate-700/50 text-xs font-mono text-slate-300"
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
        <div className="mt-12 p-4 rounded-xl bg-slate-900/40 border border-slate-800/60 max-w-2xl flex items-center gap-3 text-xs text-slate-400">
          <Briefcase className="w-4 h-4 text-sky-400 shrink-0" />
          <span>
            Employment and dates are kept verified and editable in <code className="text-sky-300 font-mono">src/data/experience.ts</code> without fabricated claims.
          </span>
        </div>
      </div>
    </section>
  );
}

