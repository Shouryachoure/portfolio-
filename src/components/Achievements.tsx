"use client";

import React from "react";
import { Trophy, Terminal, Award, GitBranch, BookmarkCheck } from "lucide-react";
import { achievementsData } from "@/data/achievements";

const categoryIconMap: Record<string, React.ReactNode> = {
  Hackathon: <Trophy className="w-4 h-4 text-amber-400" />,
  Academic: <Award className="w-4 h-4 text-sky-400" />,
  Certification: <BookmarkCheck className="w-4 h-4 text-purple-400" />,
  "Open Source": <GitBranch className="w-4 h-4 text-emerald-400" />,
};

export function Achievements() {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-slate-950/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-sky-400 mb-4">
            <Terminal className="w-3.5 h-3.5" />
            <span>06 // RECOGNITIONS &amp; MILESTONES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight">
            Achievements &amp; Honors<span className="text-sky-400">.</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-xl">
            Verified milestones across engineering competitions, academic standing, and open-source contributions.
          </p>
        </div>

        {/* Compact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievementsData.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all backdrop-blur-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-slate-800 border border-slate-700/60">
                      {categoryIconMap[item.category] || <Trophy className="w-4 h-4 text-sky-400" />}
                    </div>
                    <span className="text-xs font-mono text-slate-400">{item.category}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-slate-500">{item.year}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-mono ${
                        item.status === "Verified"
                          ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/30"
                          : item.status === "In Progress"
                          ? "bg-purple-500/10 text-purple-300 border border-purple-500/30"
                          : "bg-sky-500/10 text-sky-300 border border-sky-500/30"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>

                <h3 className="text-base sm:text-lg font-bold font-heading text-white mb-1">
                  {item.title}
                </h3>
                <div className="text-xs text-sky-400 mb-3">{item.organization}</div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/80 text-[11px] font-mono text-slate-500 flex items-center justify-between">
                <span>Record: {item.id}</span>
                <span className="text-slate-600">Editable in data/achievements.ts</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

