"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Briefcase, GraduationCap, ExternalLink, CheckCircle2, BookOpen } from "lucide-react";
import { experienceData } from "@/data/experience";
import { educationData } from "@/data/education";
import { EditorialSectionHeader, SWISS_EASE } from "@/components/editorial/MotionPrimitives";

export function Experience() {
  const prefersReduced = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  return (
    <section
      id="experience"
      className="py-20 sm:py-28 relative bg-[#ECE8DF]/45 text-[#111111] border-b border-[#111111]/15 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <EditorialSectionHeader
          index="04"
          label="JOURNEY & EXPERIENCE"
          title="Where I've Built"
          subtitle="Combining independent product development with formal undergraduate engineering training in artificial intelligence and machine learning."
        />

        {/* Animated Vertical Timeline */}
        <div ref={timelineRef} className="relative pl-7 sm:pl-10 space-y-12">
          {/* Static background guide line */}
          <div
            aria-hidden="true"
            className="absolute left-[9px] sm:left-[11px] top-2 bottom-2 w-[2px] bg-[#111111]/15"
          />
          {/* Scroll-driven animated red ink line */}
          <motion.div
            aria-hidden="true"
            className="absolute left-[9px] sm:left-[11px] top-2 bottom-2 w-[2px] bg-[#ED252D] origin-top"
            style={{ scaleY: prefersReduced ? 1 : spineScaleY }}
          />

          {/* 1. Independent Development Experience Entries */}
          {experienceData.map((exp, idx) => (
            <motion.article
              key={`exp-${idx}`}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: SWISS_EASE }}
              className="relative"
            >
              {/* Timeline registration node */}
              <span
                aria-hidden="true"
                className="absolute -left-[26px] sm:-left-[36px] top-6 w-4 h-4 rounded-full bg-[#F5F3EF] border-2 border-[#ED252D] flex items-center justify-center"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#ED252D]" />
              </span>

              <div className="editorial-card p-6 sm:p-8">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-[#111111]/12">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#ED252D] text-[#F5F3EF] text-[10px] font-mono uppercase tracking-[0.16em] font-semibold">
                        <Briefcase className="w-3 h-3" />
                        <span>Development Experience</span>
                      </span>
                      {exp.statusBadge && (
                        <span className="px-2.5 py-0.5 border border-[#111111]/25 bg-[#ECE8DF] text-[#111111] text-[10px] font-mono uppercase tracking-wider">
                          {exp.statusBadge}
                        </span>
                      )}
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold font-heading text-[#111111] uppercase tracking-tight pt-1">
                      {exp.role}
                    </h3>

                    <div className="flex items-center gap-2 text-sm font-medium text-[#262523]">
                      <span>{exp.organization}</span>
                      {exp.link && (
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono text-[#ED252D] hover:underline"
                          title={`Visit ${exp.organization}`}
                        >
                          <span>Website</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="md:text-right font-mono text-xs shrink-0">
                    <div className="font-bold text-[#111111] uppercase tracking-wider">
                      {exp.period}
                    </div>
                    <div className="text-[#57534E] mt-1">{exp.location}</div>
                  </div>
                </div>

                {/* Verified Scope List */}
                <ul className="mt-5 space-y-2.5 text-sm text-[#262523]">
                  {exp.description.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#ED252D] shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-4 border-t border-[#111111]/12 flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="editorial-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}

          {/* 2. Undergraduate Education Milestone */}
          <motion.article
            id="education"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: SWISS_EASE }}
            className="relative"
          >
            {/* Timeline registration node */}
            <span
              aria-hidden="true"
              className="absolute -left-[26px] sm:-left-[36px] top-6 w-4 h-4 rounded-full bg-[#F5F3EF] border-2 border-[#111111] flex items-center justify-center"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
            </span>

            <div className="editorial-card p-6 sm:p-8">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-[#111111]/12">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#111111] text-[#F5F3EF] text-[10px] font-mono uppercase tracking-[0.16em] font-semibold">
                    <GraduationCap className="w-3 h-3 text-[#ED252D]" />
                    <span>Undergraduate Engineering</span>
                  </span>

                  <h3 className="text-2xl sm:text-3xl font-bold font-heading text-[#111111] uppercase tracking-tight pt-1">
                    {educationData.degree} in {educationData.specialization}
                  </h3>

                  <div className="text-sm font-medium text-[#262523]">
                    {educationData.institution}
                  </div>
                  <div className="text-xs font-mono text-[#57534E]">
                    Affiliated with {educationData.university}
                  </div>
                </div>

                <div className="md:text-right font-mono text-xs shrink-0">
                  <div className="font-bold text-[#ED252D] uppercase tracking-wider">
                    Expected Graduation: {educationData.expectedGraduation}
                  </div>
                  <div className="text-[#57534E] mt-1">{educationData.location}</div>
                </div>
              </div>

              {/* Relevant Coursework */}
              <div className="mt-5">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#57534E] mb-3">
                  <BookOpen className="w-3.5 h-3.5 text-[#ED252D]" />
                  <span>Relevant Technical Coursework</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {educationData.coursework.map((course) => (
                    <div
                      key={course}
                      className="p-2.5 border border-[#111111]/15 bg-[#ECE8DF]/55 text-xs font-medium text-[#111111] flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#ED252D] shrink-0" />
                      <span>{course}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
