"use client";

import React from "react";
import { GraduationCap, BookOpen, Award, Building2 } from "lucide-react";
import { educationData } from "@/data/education";

export function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-[#040407]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14 pb-4 border-b border-white/[0.06]">
          <div className="text-xs font-mono tracking-wider text-violet-400 uppercase mb-2">
            05 // ACADEMICS
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight">
            Education<span className="text-violet-400">.</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-xl">
            Formal computer science engineering curriculum specializing in artificial intelligence and machine learning.
          </p>
        </div>

        {/* Education Hero Card */}
        <div className="p-6 sm:p-8 rounded-xl bg-white/[0.02] border border-white/[0.08]">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-white/[0.06]">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-mono">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>UNDERGRADUATE DEGREE</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-heading text-white">
                {educationData.degree}
              </h3>
              <p className="text-sm sm:text-base text-violet-300 font-semibold">
                Specialization: {educationData.specialization}
              </p>
              <div className="flex items-center gap-2 text-xs text-slate-300 pt-1">
                <Building2 className="w-3.5 h-3.5 text-slate-500" />
                <span>{educationData.institution}</span>
              </div>
              <div className="text-xs text-slate-400 pl-5">
                Affiliated with {educationData.university} • {educationData.location}
              </div>
            </div>

            <div className="flex flex-col sm:items-end space-y-2 lg:text-right">
              <div className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-slate-300">
                Expected Graduation: Class of {educationData.expectedGraduation}
              </div>
              <div className="p-2.5 rounded-lg bg-black/40 border border-white/[0.05] text-xs font-mono text-slate-400 max-w-xs">
                <span className="text-slate-500 block text-[10px]">ACADEMIC STANDING:</span>
                <span className="text-slate-200">{educationData.cgpaPlaceholder}</span>
              </div>
            </div>
          </div>

          {/* Coursework Grid */}
          <div className="pt-6">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
              <BookOpen className="w-3.5 h-3.5 text-violet-400" />
              <span>Rigorous Computer Science &amp; AI Coursework</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
              {educationData.coursework.map((course) => (
                <div
                  key={course}
                  className="p-3 rounded-lg bg-black/40 border border-white/[0.04] flex items-center gap-2"
                >
                  <Award className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                  <span className="text-xs font-medium text-slate-200">{course}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
