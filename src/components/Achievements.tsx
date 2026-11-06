"use client";

import React from "react";
import { Trophy, Award, GitBranch, BookmarkCheck } from "lucide-react";
import { achievementsData } from "@/data/achievements";

const categoryIconMap: Record<string, React.ReactNode> = {
  Hackathon: <Trophy className="w-3.5 h-3.5 text-amber-400" />,
  Academic: <Award className="w-3.5 h-3.5 text-violet-400" />,
  Certification: <BookmarkCheck className="w-3.5 h-3.5 text-purple-400" />,
  "Open Source": <GitBranch className="w-3.5 h-3.5 text-emerald-400" />,
};

export function Achievements() {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-[#040407]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12 pb-4 border-b border-white/[0.06]">
          <div className="text-xs font-mono tracking-wider text-violet-400 uppercase mb-2">
            06 // RECOGNITIONS
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight">
            Milestones &amp; Honors<span className="text-violet-400">.</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-xl">
            Verified milestones across engineering competitions, academic standing, and open-source contributions.
          </p>
        </div>

        {/* Compact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {achievementsData.map((item) => (
            <div
              key={item.id}
              className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.08] hover:border-violet-500/30 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                      {categoryIconMap[item.category] || <Trophy className="w-3.5 h-3.5 text-violet-400" />}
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
                          ? "bg-violet-500/10 text-violet-300 border border-violet-500/30"
                          : "bg-white/[0.04] text-slate-300 border border-white/[0.08]"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>

                <h3 className="text-base font-bold font-heading text-white mb-1">
                  {item.title}
                </h3>
                <div className="text-xs text-violet-300 mb-2">{item.organization}</div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/[0.06] text-[10px] font-mono text-slate-500 flex items-center justify-between">
                <span>Record: {item.id}</span>
                <span className="text-slate-600">Verified in src/data/achievements.ts</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
