"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  X,
  ExternalLink,
  CheckCircle2,
  Layers,
  Cpu,
  ShieldCheck,
  MapPin,
  ArrowRight,
  Clock,
  Sparkles,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { Project } from "@/types";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  const hasDedicatedPage =
    project.caseStudyUrl &&
    (project.caseStudyUrl.startsWith("/projects/") || project.caseStudyUrl.startsWith("http"));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl p-6 sm:p-8 text-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors z-10 cursor-pointer"
          aria-label="Close case study"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Project Cover / Architecture Image */}
        {(project.architectureImage || project.coverImage) && (
          <div className="relative w-full h-52 sm:h-72 rounded-xl overflow-hidden border border-slate-800 mb-6 bg-slate-950">
            <Image
              src={project.architectureImage || project.coverImage!}
              alt={project.title}
              fill
              className="object-contain p-2"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-4 left-4 flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-md bg-sky-500/20 text-sky-300 border border-sky-500/40 text-xs font-mono">
                {project.category}
              </span>
              {project.status && (
                <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-mono">
                  {project.status}
                </span>
              )}
              {project.pilotLocation && (
                <span className="px-2.5 py-1 rounded-md bg-red-500/20 text-red-300 border border-red-500/40 text-xs font-mono flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  <span>{project.pilotLocation}</span>
                </span>
              )}
            </div>
          </div>
        )}

        {/* Header Info */}
        <div className="space-y-2">
          <div className="text-xs font-mono text-sky-400 uppercase tracking-wider">
            PRIORITY {project.rank} SPECIFICATION
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white">
            {project.title}
          </h3>
          <p className="text-sm sm:text-base text-sky-400 font-medium">
            {project.tagline}
          </p>

          {project.coreProblem && (
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300 italic">
              <strong>Core Question:</strong> {project.coreProblem}
            </div>
          )}

          <p className="text-sm text-slate-300 leading-relaxed pt-2">
            {project.fullDescription || project.description}
          </p>
        </div>

        {/* Action Links & Dedicated Page CTA */}
        <div className="flex flex-wrap items-center gap-3 pt-4 pb-6 border-b border-slate-800">
          {hasDedicatedPage && (
            <Link
              href={project.caseStudyUrl}
              onClick={onClose}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-lg shadow-sky-500/20"
            >
              <Sparkles className="w-4 h-4" />
              <span>Open Dedicated Full-Page Case Study</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-medium text-xs sm:text-sm transition-all"
            >
              <span>Launch Live Site</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-medium text-xs sm:text-sm transition-all"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Code Repository</span>
            </a>
          )}
        </div>

        {/* Tech Stack Pills */}
        <div className="py-5 border-b border-slate-800">
          <div className="text-xs uppercase tracking-wider font-mono text-slate-400 mb-3 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-purple-400" /> Technologies &amp; Architecture
          </div>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-lg bg-slate-800/80 border border-slate-700/80 text-xs font-mono text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Ecosystems / User Groups (if LifeLink or Cypher) */}
        {project.ecosystems && (
          <div className="py-5 border-b border-slate-800 space-y-3">
            <div className="text-xs uppercase tracking-wider font-mono text-slate-400 mb-2 flex items-center gap-2">
              <Layers className="w-4 h-4 text-sky-400" /> Multi-Tier User Ecosystems
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.ecosystems.map((eco, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="text-xs font-bold text-sky-300 mb-1">{eco.name}</div>
                  <div className="text-[11px] text-slate-400 leading-snug">{eco.description}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Key Highlights */}
        {project.highlights && project.highlights.length > 0 && (
          <div className="py-5 border-b border-slate-800">
            <div className="text-xs uppercase tracking-wider font-mono text-slate-400 mb-3 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Engineering Highlights
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Status Breakdown (Implemented vs Planned) */}
        {project.statusBreakdown && (
          <div className="py-5 border-b border-slate-800">
            <div className="text-xs uppercase tracking-wider font-mono text-slate-400 mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-purple-400" /> Implementation Status Breakdown
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3 rounded-xl bg-slate-950/60 border border-emerald-500/30">
                <div className="text-[11px] font-mono font-bold text-emerald-400 uppercase mb-2">
                  ✓ Verified Implemented
                </div>
                <ul className="space-y-1 text-xs text-slate-300">
                  {project.statusBreakdown.implemented.map((item, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-emerald-400">▹</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/60 border border-purple-500/30">
                <div className="text-[11px] font-mono font-bold text-purple-400 uppercase mb-2">
                  ○ Planned / In Development
                </div>
                <ul className="space-y-1 text-xs text-slate-300">
                  {project.statusBreakdown.planned.map((item, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-purple-400">▹</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Modal Footer */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-500">
          <span>Configurable in: <code className="text-slate-400 font-mono">src/data/projects.ts</code></span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
