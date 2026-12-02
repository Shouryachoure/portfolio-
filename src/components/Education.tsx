"use client";

import React from "react";
import { GraduationCap, BookOpen, Building2 } from "lucide-react";
import { educationData } from "@/data/education";
import { EditorialSectionHeader } from "@/components/editorial/MotionPrimitives";

export function Education() {
  return (
    <section
      id="education"
      className="py-20 sm:py-24 relative bg-[#F5F3EF] text-[#111111] border-b border-[#111111]/15 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <EditorialSectionHeader
          index="05"
          label="ACADEMICS"
          title="Education"
          subtitle="Formal computer science engineering curriculum specializing in artificial intelligence and machine learning."
        />

        <div className="editorial-card p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-[#111111]/12">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#111111] text-[#F5F3EF] text-xs font-mono">
                <GraduationCap className="w-3.5 h-3.5 text-[#ED252D]" />
                <span>UNDERGRADUATE DEGREE</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#111111]">
                {educationData.degree}
              </h3>
              <p className="text-sm sm:text-base text-[#ED252D] font-semibold">
                {educationData.specialization}
              </p>
              <div className="flex items-center gap-2 text-xs text-[#262523] pt-1">
                <Building2 className="w-3.5 h-3.5 text-[#57534E]" />
                <span>{educationData.institution}</span>
              </div>
              <div className="text-xs text-[#57534E] pl-5">
                {educationData.university} • {educationData.location}
              </div>
            </div>

            <div className="px-3 py-1 border border-[#111111]/25 bg-[#ECE8DF] text-xs font-mono text-[#111111] self-start">
              Expected Graduation: {educationData.expectedGraduation}
            </div>
          </div>

          <div className="pt-6">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#57534E] mb-3">
              <BookOpen className="w-3.5 h-3.5 text-[#ED252D]" />
              <span>Coursework</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
              {educationData.coursework.map((course) => (
                <div
                  key={course}
                  className="p-3 border border-[#111111]/12 bg-[#ECE8DF]/50 flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ED252D] shrink-0" />
                  <span className="text-xs font-medium text-[#111111]">{course}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
