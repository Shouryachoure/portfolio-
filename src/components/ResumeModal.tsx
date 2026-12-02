"use client";

import React, { useState } from "react";
import { X, Download, FileText, ExternalLink, Eye } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [viewMode, setViewMode] = useState<"pdf" | "summary">("pdf");

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111111]/45 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-[#F5F3EF] border-2 border-[#111111] shadow-[10px_10px_0px_#ED252D] p-5 sm:p-7 text-[#111111]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#111111]/15 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 border border-[#111111] bg-[#ED252D] text-[#F5F3EF]">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-heading text-[#111111] uppercase tracking-tight">
                Curriculum Vitae
              </h3>
              <p className="text-xs font-mono text-[#57534E]">
                Shourya Choure • choureshourya@gmail.com • Nagpur
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Switch between live PDF preview and readable summary */}
            <button
              type="button"
              onClick={() => setViewMode((m) => (m === "pdf" ? "summary" : "pdf"))}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#111111]/25 hover:border-[#111111] bg-[#ECE8DF] text-[#111111] font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-[#ED252D]" />
              <span>{viewMode === "pdf" ? "Text View" : "PDF Preview"}</span>
            </button>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#111111] hover:bg-[#111111] hover:text-[#F5F3EF] bg-[#F5F3EF] text-[#111111] font-mono font-semibold text-xs uppercase tracking-wider transition-colors"
            >
              <span>Open PDF</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <a
              href="/resume.pdf"
              download="Shourya_Choure_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#ED252D] hover:bg-[#111111] text-[#F5F3EF] font-mono font-semibold text-xs uppercase tracking-wider transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="p-2 border border-[#111111]/20 text-[#111111] hover:border-[#ED252D] hover:text-[#ED252D] transition-colors cursor-pointer"
              aria-label="Close resume modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="mt-5 flex-1 min-h-0 overflow-y-auto">
          {viewMode === "pdf" ? (
            <div className="space-y-3">
              <div className="w-full h-[62vh] sm:h-[68vh] border border-[#111111] bg-[#ECE8DF] overflow-hidden">
                <iframe
                  src="/resume.pdf#view=FitH"
                  title="Shourya Choure Resume PDF"
                  className="w-full h-full"
                />
              </div>
              <p className="text-[11px] font-mono text-[#57534E] text-center">
                If the inline PDF preview does not load on your mobile browser, use{" "}
                <a
                  href="/resume.pdf"
                  download="Shourya_Choure_Resume.pdf"
                  className="text-[#ED252D] underline font-semibold"
                >
                  Download PDF
                </a>{" "}
                or switch to <button type="button" onClick={() => setViewMode("summary")} className="text-[#111111] underline cursor-pointer font-semibold">Text View</button>.
              </p>
            </div>
          ) : (
            <div className="space-y-6 text-sm pr-1">
              <div className="p-4 bg-[#ECE8DF] border border-[#111111]/15 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h4 className="text-lg font-bold text-[#111111] font-heading uppercase">
                    Shourya Choure
                  </h4>
                  <p className="text-xs font-mono text-[#ED252D] mt-0.5">
                    choureshourya@gmail.com | +91 8669202393 | Nagpur
                  </p>
                </div>
              </div>

              <div className="p-4 border border-[#111111]/15 bg-[#F5F3EF] space-y-1.5">
                <h5 className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#ED252D]">
                  Career Objective
                </h5>
                <p className="text-xs sm:text-sm text-[#262523] leading-relaxed">
                  To build a career in the technology domain by applying my technical, problem-solving
                  and project development skills while gaining practical industry experience and
                  continuously learning new technologies.
                </p>
              </div>

              <div className="p-4 border border-[#111111]/15 bg-[#F5F3EF] space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-bold text-[#111111] font-heading">
                    B.Tech, Computer Science &amp; Engineering
                  </span>
                  <span className="text-xs font-mono text-[#ED252D]">2023 - 2027</span>
                </div>
                <div className="text-xs text-[#57534E]">
                  S. B. Jain Institute Of Technology, Management &amp; Research, Nagpur
                </div>
              </div>

              <div className="space-y-2.5">
                <h5 className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#ED252D]">
                  Projects
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {[
                    {
                      title: "FITMATE — Fitness & Nutrition App",
                      period: "Aug 2026 - Sep 2026",
                      desc: "Mobile fitness and nutrition application for food logging, calorie & protein tracking, workout management, reminders and personalized planning.",
                    },
                    {
                      title: "Force HQ — Gym Management App",
                      period: "Aug 2026 - Sep 2026",
                      desc: "Gym owner platform for members, membership expiry tracking, payment records, expenses, notifications and automated follow-ups.",
                    },
                    {
                      title: "Real-Time EMG Gesture Recognition & Control",
                      period: "Jul 2026 - Present",
                      desc: "EMG-based prosthetic hand gesture classification using ML/DL models trained on NinaPro DB2 with an interactive monitoring dashboard.",
                    },
                    {
                      title: "CYPHER — AI Personal Assistant",
                      period: "Jun 2026 - Present",
                      desc: "AI personal assistant focused on backend architecture, LLM integration, API development, memory management and modular agent components.",
                    },
                  ].map((proj) => (
                    <div
                      key={proj.title}
                      className="p-3.5 border border-[#111111]/15 bg-[#ECE8DF]/55 space-y-1"
                    >
                      <div className="font-bold text-[#111111]">{proj.title}</div>
                      <div className="text-[11px] font-mono text-[#ED252D]">{proj.period}</div>
                      <p className="text-[#262523] leading-relaxed">{proj.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 border border-[#111111]/15 bg-[#F5F3EF] space-y-2">
                <h5 className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#ED252D]">
                  Skills
                </h5>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "UI & UX Design",
                    "Mobile Application Development",
                    "Machine Learning",
                    "Software Testing",
                    "Python",
                    "Computer Vision",
                    "Database Management System (DBMS)",
                    "SQL",
                    "REST API",
                  ].map((skill) => (
                    <span key={skill} className="editorial-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 border border-[#111111]/15 bg-[#F5F3EF] space-y-2 text-xs text-[#262523]">
                <h5 className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#ED252D]">
                  Extra Curricular &amp; Workshops
                </h5>
                <p>
                  • Organized and coordinated an internal college hackathon, presented PBL projects
                  to junior students, played college-level football, and attended a trading workshop.
                </p>
                <p>• 3-Day Technical Workshop — IIT Delhi</p>
                <p>• Techfest — IIT Bombay</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-5 pt-4 border-t border-[#111111]/15 flex items-center justify-between text-xs font-mono text-[#57534E] shrink-0">
          <span>
            Serving: <code className="text-[#111111]">public/resume.pdf</code>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 border border-[#111111] hover:bg-[#111111] hover:text-[#F5F3EF] text-[#111111] transition-colors cursor-pointer uppercase tracking-wider font-semibold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
