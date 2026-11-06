"use client";

import React from "react";
import { GraduationCap, Terminal, BookOpen, Award, Building2 } from "lucide-react";
import { educationData } from "@/data/education";

export function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden">
      {/* Ambient Glow */}
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-sky-400 mb-4">
            <Terminal className="w-3.5 h-3.5" />
            <span>05 // ACADEMICS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight">
            Education<span className="text-sky-400">.</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-xl">
            Formal computer science engineering curriculum specializing in artificial intelligence and machine learning.
          </p>
        </div>

        {/* Education Hero Card */}
        <div className="p-7 sm:p-9 rounded-2xl bg-gradient-to-br from-slate-900/90 via-slate-900/60 to-slate-950/80 border border-slate-800 backdrop-blur-md shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-8 border-b border-slate-800">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-mono">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>UNDERGRADUATE DEGREE</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white">
                {educationData.degree}
              </h3>
              <p className="text-base sm:text-lg text-purple-300 font-semibold">
                Specialization: {educationData.specialization}
              </p>
              <div className="flex items-center gap-2 text-sm text-slate-300 pt-1">
                <Building2 className="w-4 h-4 text-slate-500" />
                <span>{educationData.institution}</span>
              </div>
              <div className="text-xs text-slate-400 pl-6">
                Affiliated with {educationData.university} • {educationData.location}
              </div>
            </div>

            <div className="flex flex-col sm:items-end space-y-2 lg:text-right">
              <div className="px-3.5 py-1.5 rounded-xl bg-slate-800/80 border border-slate-700/80 text-xs font-mono text-sky-300">
                Expected Graduation: Class of {educationData.expectedGraduation}
              </div>
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs font-mono text-slate-400 max-w-xs">
                <span className="text-slate-500 block mb-0.5">ACADEMIC STANDING:</span>
                <span className="text-slate-200">{educationData.cgpaPlaceholder}</span>
              </div>
            </div>
          </div>

          {/* Relevant Coursework Grid */}
          <div className="pt-8">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 mb-4">
              <BookOpen className="w-4 h-4 text-sky-400" />
              <span>Rigorous Computer Science &amp; AI Coursework</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {educationData.coursework.map((course) => (
                <div
                  key={course}
                  className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 transition-colors flex items-center gap-2.5"
                >
                  <Award className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  <span className="text-xs sm:text-sm font-medium text-slate-200">{course}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

