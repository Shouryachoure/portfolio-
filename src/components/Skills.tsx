"use client";

import React, { useState } from "react";
import { Code2, Layout, Server, Cpu, Database, Sparkles } from "lucide-react";
import { skillCategories } from "@/data/skills";

const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-4 h-4 text-violet-400" />,
  Layout: <Layout className="w-4 h-4 text-violet-400" />,
  Server: <Server className="w-4 h-4 text-violet-400" />,
  Cpu: <Cpu className="w-4 h-4 text-violet-400" />,
  Database: <Database className="w-4 h-4 text-violet-400" />,
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredCategories =
    selectedCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#040407]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12 pb-4 border-b border-white/[0.06]">
          <div className="text-xs font-mono tracking-wider text-violet-400 uppercase mb-2">
            03 / SKILLS
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight">
            Technical Stack<span className="text-violet-400">.</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-xl">
            A verified inventory of technologies, frameworks, and developer workflows I leverage to architect modern software systems.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
              selectedCategory === "all"
                ? "bg-white text-black font-semibold"
                : "bg-white/[0.02] hover:bg-white/[0.05] text-slate-400 hover:text-white border border-white/[0.08]"
            }`}
          >
            All Disciplines
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? "bg-white text-black font-semibold"
                  : "bg-white/[0.02] hover:bg-white/[0.05] text-slate-400 hover:text-white border border-white/[0.08]"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category) => (
            <div
              key={category.id}
              className="p-6 rounded-xl bg-white/[0.02] border border-white/[0.08] hover:border-violet-500/30 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                    {iconMap[category.icon] || <Cpu className="w-4 h-4 text-violet-400" />}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold font-heading text-white">
                      {category.title}
                    </h3>
                    <span className="text-[10px] font-mono text-slate-500">
                      {category.skills.length} core competencies
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-400 mb-5 leading-relaxed">
                  {category.description}
                </p>

                {/* Skill Badges */}
                <div className="space-y-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-2.5 rounded-lg bg-black/40 border border-white/[0.05] hover:border-white/[0.1] transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-200">
                          {skill.name}
                        </span>
                        {skill.highlight && (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded bg-violet-500/10 border border-violet-500/30 text-[9px] font-mono text-violet-300">
                            <Sparkles className="w-2.5 h-2.5" /> Core
                          </span>
                        )}
                      </div>
                      {skill.description && (
                        <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                          {skill.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-white/[0.06] text-[10px] font-mono text-slate-500 flex items-center justify-between">
                <span>Verified in code</span>
                <span className="text-slate-600">ID: {category.id}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
