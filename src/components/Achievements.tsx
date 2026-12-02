"use client";

import React, { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { WorksWheel, type WorksWheelItem } from "@/components/ui/works-wheel";
import { achievementsData } from "@/data/achievements";

export function Achievements() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [turnRequest, setTurnRequest] = useState<{ index: number; nonce: number } | undefined>(
    undefined,
  );

  const wheelItems: WorksWheelItem[] = useMemo(
    () =>
      achievementsData.map((item) => ({
        title: item.title,
        image: item.image,
      })),
    [],
  );

  const activeMilestone = achievementsData[activeIndex] ?? achievementsData[0];

  const handleSelectIndex = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(index, achievementsData.length - 1));
    setActiveIndex(clamped);
    setTurnRequest((prev) => ({
      index: clamped,
      nonce: (prev?.nonce ?? 0) + 1,
    }));
  }, []);

  const handleStep = useCallback(
    (delta: number) => {
      const next = (activeIndex + delta + achievementsData.length) % achievementsData.length;
      handleSelectIndex(next);
    },
    [activeIndex, handleSelectIndex],
  );

  return (
    <section id="achievements" className="py-24 relative overflow-x-clip bg-[#040407]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-10">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/[0.06]"
        >
          <div>
            <div className="text-xs font-mono tracking-[0.2em] text-violet-400 uppercase mb-2.5">
              06 / MILESTONES &amp; RECOGNITION
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight">
              Milestones &amp; Recognition<span className="text-violet-400">.</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-3 max-w-xl leading-relaxed">
              A journey of learning, engineering, experimentation and building meaningful technology.
            </p>
          </div>

          <div className="text-[11px] font-mono text-slate-400 flex items-center gap-2 shrink-0">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-violet-400/80" />
            <span>Scroll, drag, or select a milestone</span>
          </div>
        </motion.div>

        {/* Interactive WorksWheel Stage */}
        <div className="relative rounded-2xl border border-white/[0.08] bg-[#06060b] overflow-hidden">
          <WorksWheel
            items={wheelItems}
            label="Milestones"
            onActiveChange={setActiveIndex}
            activeRequest={turnRequest}
            className="h-[23rem] sm:h-[29rem] lg:h-[33rem] bg-[#06060b]"
          />
        </div>

        {/* Synchronized Milestone Detail Panel */}
        <div
          aria-live="polite"
          className="rounded-2xl border border-white/[0.08] bg-[#07070c] p-6 sm:p-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMilestone.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-3 max-w-2xl"
              >
                <div className="flex items-center gap-2.5 text-xs font-mono tracking-[0.16em] uppercase">
                  <span className="text-violet-400 font-medium tabular-nums">
                    {activeMilestone.number}
                  </span>
                  <span className="text-slate-600 select-none">—</span>
                  <span className="text-slate-300">{activeMilestone.category}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-semibold font-heading text-white tracking-tight">
                  {activeMilestone.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                  {activeMilestone.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Controls & Numbered Index */}
            <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-4 shrink-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                {achievementsData.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectIndex(idx)}
                      aria-label={`Select ${item.number} ${item.title}`}
                      aria-current={isActive ? "step" : undefined}
                      className={`px-3 py-1.5 rounded-full text-xs font-mono transition-colors cursor-pointer border ${
                        isActive
                          ? "border-violet-400/60 bg-violet-500/15 text-violet-200"
                          : "border-white/[0.08] bg-white/[0.02] text-slate-400 hover:text-white hover:border-white/[0.2]"
                      }`}
                    >
                      {item.number}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  aria-label="Previous milestone"
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-white/[0.1] hover:border-white/[0.25] text-xs font-mono text-slate-300 hover:text-white transition-colors cursor-pointer bg-white/[0.02]"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <span className="text-xs font-mono text-slate-500 px-1 tabular-nums">
                  {activeMilestone.number} / {String(achievementsData.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  aria-label="Next milestone"
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-white/[0.1] hover:border-white/[0.25] text-xs font-mono text-slate-300 hover:text-white transition-colors cursor-pointer bg-white/[0.02]"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
