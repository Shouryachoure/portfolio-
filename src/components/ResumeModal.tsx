"use client";

import React from "react";
import { X, Download, FileText, CheckCircle2, GraduationCap, Briefcase, Mail, MapPin, Layers } from "lucide-react";
import { personalData } from "@/data/personal";
import { educationData } from "@/data/education";
import { skillCategories } from "@/data/skills";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl p-6 sm:p-8 text-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between pb-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-heading text-white">Curriculum Vitae</h3>
              <p className="text-xs text-slate-400">Shourya Choure • AI/ML &amp; Full-Stack Engineer</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/resume.pdf"
              download="Shourya_Choure_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-medium text-xs transition-colors shadow-lg shadow-sky-500/20"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Content Body */}
        <div className="mt-6 space-y-6 text-sm">
          {/* Quick Header */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h4 className="text-lg font-bold text-white font-heading">{personalData.name}</h4>
              <p className="text-xs text-sky-400 mt-0.5">{personalData.role}</p>
            </div>
            <div className="flex flex-col text-xs text-slate-400 space-y-1">
              <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-slate-500" /> {personalData.location}</span>
              <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-slate-500" /> {personalData.socials.email}</span>
            </div>
          </div>

          {/* Education Summary */}
          <div>
            <h5 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
              <GraduationCap className="w-4 h-4 text-sky-400" /> Education
            </h5>
            <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-800">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-semibold text-white">{educationData.degree}</span>
                <span className="text-xs font-mono text-sky-400">Class of {educationData.expectedGraduation}</span>
              </div>
              <div className="text-xs text-purple-300 mt-1">{educationData.specialization}</div>
              <div className="text-xs text-slate-400 mt-1">{educationData.institution} • {educationData.university}</div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {educationData.coursework.map((course) => (
                  <span key={course} className="px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700/60 text-[11px] text-slate-300">
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Experience Summary */}
          <div>
            <h5 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
              <Briefcase className="w-4 h-4 text-purple-400" /> Experience &amp; Initiatives
            </h5>
            <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-800">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-semibold text-white">Freelance Developer — Midnight Builds</span>
                <span className="text-xs font-mono text-purple-400">2024 — Present</span>
              </div>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                <li>Worked on web application development and product implementation.</li>
                <li>Developed frontend and backend functionality across full-stack applications.</li>
                <li>Integrated APIs and database services for real-time and persistent workloads.</li>
                <li>Translated product requirements into functional, maintainable software.</li>
              </ul>
            </div>
          </div>

          {/* Featured Systems Hierarchy */}
          <div>
            <h5 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
              <Layers className="w-4 h-4 text-sky-400" /> Prioritized Software Systems
            </h5>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-800/40 border border-sky-500/30 flex items-center justify-between">
                <div>
                  <span className="font-bold text-white">1. Cypher OS</span>
                  <span className="text-slate-400 ml-2">— Intelligent AI Assistant &amp; System Operating Environment</span>
                </div>
                <span className="font-mono text-[10px] text-sky-300">Flagship</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-800/40 border border-red-500/30 flex items-center justify-between">
                <div>
                  <span className="font-bold text-white">2. LifeLink</span>
                  <span className="text-slate-400 ml-2">— Emergency Healthcare Coordination Platform (Nagpur Pilot)</span>
                </div>
                <span className="font-mono text-[10px] text-red-300">Priority 2</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-800/30 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="font-bold text-white">3. FitMate</span>
                  <span className="text-slate-400 ml-2">— Fitness &amp; Indian Structured Nutrition Management</span>
                </div>
                <span className="font-mono text-[10px] text-slate-400">HealthTech</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-800/30 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="font-bold text-white">4. Force Fitness / Force HQ</span>
                  <span className="text-slate-400 ml-2">— Gym Owner Operations &amp; Cashflow Control</span>
                </div>
                <span className="font-mono text-[10px] text-slate-400">Operations</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-800/30 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="font-bold text-white">5. MB HQ</span>
                  <span className="text-slate-400 ml-2">— Midnight Builds Lead Parser &amp; WhatsApp Workflows</span>
                </div>
                <span className="font-mono text-[10px] text-slate-400">Venture Tool</span>
              </div>
            </div>
          </div>

          {/* Skills Breakdown */}
          <div>
            <h5 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Technical Competencies
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {skillCategories.map((cat) => (
                <div key={cat.id} className="p-3 rounded-xl bg-slate-800/30 border border-slate-800">
                  <div className="text-xs font-medium text-slate-300 mb-1.5">{cat.title}</div>
                  <div className="flex flex-wrap gap-1">
                    {cat.skills.map((s) => (
                      <span key={s.name} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700/50 text-[11px] text-slate-300">
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-500">
          <span>Official document file: <code className="text-slate-400 font-mono">public/resume.pdf</code></span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
}

