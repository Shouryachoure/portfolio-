"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Code2, Layout, Server, Cpu, Database } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { EditorialSectionHeader, SWISS_EASE } from "@/components/editorial/MotionPrimitives";

const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-4 h-4 text-[#ED252D]" />,
  Layout: <Layout className="w-4 h-4 text-[#ED252D]" />,
  Server: <Server className="w-4 h-4 text-[#ED252D]" />,
  Cpu: <Cpu className="w-4 h-4 text-[#ED252D]" />,
  Database: <Database className="w-4 h-4 text-[#ED252D]" />,
};

const TICKER_STACK = [
  "Python",
  "TypeScript",
  "React",
  "Next.js",
  "FastAPI",
  "Node.js",
  "Express",
  "PostgreSQL",
  "Supabase",
  "Prisma",
  "Tailwind CSS",
  "Gemini",
  "Groq",
  "Ollama",
  "LiveKit",
  "Docker",
];

export function Skills() {
  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredCategories =
    selectedCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 relative bg-[#F5F3EF] text-[#111111] border-b border-[#111111]/15 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <EditorialSectionHeader
          index="03"
          label="TECHNOLOGIES"
          title="Skills & Stack"
          subtitle="Core languages, frameworks, AI integrations, and database infrastructure actively used across my engineering projects."
          rightSlot={
            <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#57534E]">
              {skillCategories.reduce((acc, c) => acc + c.skills.length, 0)} Verified Technologies
            </div>
          }
        />

        {/* Animated Swiss Typographic Stack Marquee */}
        <div
          aria-label="Technology stack ticker"
          className="mb-10 border-y border-[#111111] bg-[#ECE8DF] py-3.5 overflow-hidden select-none"
        >
          <div className="flex w-max animate-swiss-marquee">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-6 pr-6 shrink-0">
                {TICKER_STACK.map((tech) => (
                  <span
                    key={`${dup}-${tech}`}
                    className="inline-flex items-center gap-6 font-heading font-bold text-lg sm:text-xl uppercase tracking-tight text-[#111111]"
                  >
                    <span className="hover:text-[#ED252D] transition-colors">{tech}</span>
                    <span className="w-2 h-2 rounded-full bg-[#ED252D]" aria-hidden="true" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Category Filters with Animated Sliding Background */}
        <div
          role="tablist"
          aria-label="Filter technologies by discipline"
          className="flex flex-wrap items-center gap-2 mb-10"
        >
          {[
            { id: "all", label: "All Disciplines" },
            ...skillCategories.map((c) => ({ id: c.id, label: c.title })),
          ].map((tab) => {
            const active = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(tab.id)}
                className={`relative px-4 py-2 text-xs font-mono uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                  active
                    ? "text-[#F5F3EF] border-[#111111]"
                    : "bg-[#F5F3EF] border-[#111111]/20 text-[#57534E] hover:text-[#111111] hover:border-[#111111]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skills-filter-bg"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 360, damping: 30 }
                    }
                    className="absolute inset-0 bg-[#111111]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Categorized Discipline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category, catIdx) => (
            <motion.div
              layout={!prefersReduced}
              key={category.id}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: catIdx * 0.06, ease: SWISS_EASE }}
              className="editorial-card p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#111111]/12 mb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="p-2 border border-[#111111]/15 bg-[#ECE8DF]">
                      {iconMap[category.icon] || <Cpu className="w-4 h-4 text-[#ED252D]" />}
                    </span>
                    <h3 className="text-base font-bold font-heading uppercase text-[#111111]">
                      {category.title}
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-[#ED252D] font-semibold">
                    0{category.skills.length}
                  </span>
                </div>

                <p className="text-xs text-[#57534E] mb-5 leading-relaxed">
                  {category.description}
                </p>

                <div className="space-y-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-3 bg-[#ECE8DF]/55 border border-[#111111]/12 hover:border-[#ED252D] transition-colors group/skill"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold font-heading uppercase tracking-wide text-[#111111] group-hover/skill:text-[#ED252D] transition-colors">
                          {skill.name}
                        </span>
                        {skill.highlight && (
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#ED252D]"
                            title="Core project stack"
                          />
                        )}
                      </div>
                      <p className="text-[11px] text-[#57534E] mt-1 leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
