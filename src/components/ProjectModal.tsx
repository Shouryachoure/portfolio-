"use client";

import React from "react";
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
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { Project } from "@/types";
import { ProjectArtwork } from "@/components/editorial/ProjectArtwork";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  const hasDedicatedPage =
    project.caseStudyUrl &&
    (project.caseStudyUrl.startsWith("/projects/") || project.caseStudyUrl.startsWith("http"));
  const externalLink = project.relatedWebsite || project.demoUrl;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111111]/45 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-[#F5F3EF] border-2 border-[#111111] shadow-[10px_10px_0px_#ED252D] p-6 sm:p-8 text-[#111111]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 border border-[#111111]/20 bg-[#F5F3EF] text-[#111111] hover:border-[#ED252D] hover:text-[#ED252D] transition-colors z-10 cursor-pointer"
          aria-label="Close project preview"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Graphic Header */}
        <div className="relative w-full h-52 sm:h-64 overflow-hidden border border-[#111111] mb-6 bg-[#ECE8DF]">
          <ProjectArtwork projectId={project.id} />
          <div className="absolute bottom-3 left-3 flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 bg-[#111111] text-[#F5F3EF] text-[10px] font-mono uppercase tracking-wider">
              {project.wheelCategory ?? project.category}
            </span>
            {project.status && (
              <span className="px-2.5 py-1 bg-[#ED252D] text-[#F5F3EF] text-[10px] font-mono uppercase tracking-wider font-semibold">
                {project.status}
              </span>
            )}
            {project.pilotLocation && (
              <span className="px-2.5 py-1 bg-[#F5F3EF] text-[#111111] border border-[#111111] text-[10px] font-mono flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#ED252D]" />
                <span>{project.pilotLocation}</span>
              </span>
            )}
          </div>
        </div>

        {/* Title & Summary */}
        <div className="space-y-2">
          <div className="text-xs font-mono text-[#ED252D] uppercase tracking-[0.18em] font-semibold">
            0{project.rank} {"//"} SPECIFICATION
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold font-heading text-[#111111] uppercase tracking-tight">
            {project.title}
          </h3>
          <p className="text-sm sm:text-base text-[#57534E] font-medium">{project.tagline}</p>

          <p className="text-sm text-[#262523] leading-relaxed pt-2">
            {project.fullDescription || project.description}
          </p>
        </div>

        {/* Architecture Layers */}
        {project.architectureLayers && project.architectureLayers.length > 0 && (
          <div className="mt-6">
            <h4 className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#ED252D] mb-3">
              <Cpu className="w-3.5 h-3.5" /> Architecture Layers
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.architectureLayers.map((layer, idx) => (
                <div key={idx} className="p-3.5 bg-[#ECE8DF] border border-[#111111]/15">
                  <div className="text-xs font-bold font-heading text-[#111111] uppercase">
                    {layer.layer}
                  </div>
                  <div className="text-[11px] text-[#57534E] mt-0.5 mb-2">{layer.description}</div>
                  <ul className="space-y-1">
                    {layer.items.map((item, i) => (
                      <li key={i} className="text-[11px] text-[#262523] flex items-start gap-1.5">
                        <span className="text-[#ED252D] mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Highlights */}
        <div className="mt-6">
          <h4 className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#ED252D] mb-2.5">
            <Layers className="w-3.5 h-3.5" /> Key Capabilities
          </h4>
          <ul className="space-y-1.5 text-xs text-[#262523]">
            {project.highlights.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#ED252D] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Implementation Status Breakdown */}
        {project.statusBreakdown && (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 border border-[#111111]/20 bg-[#ECE8DF]/70">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#111111] font-semibold mb-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#ED252D]" /> Implemented
              </div>
              <ul className="space-y-1 text-xs text-[#262523]">
                {project.statusBreakdown.implemented.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>
            <div className="p-3.5 border border-[#111111]/20 bg-[#F5F3EF]">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#57534E] font-semibold mb-2">
                <Clock className="w-3.5 h-3.5 text-[#ED252D]" /> Next Roadmap
              </div>
              <ul className="space-y-1 text-xs text-[#57534E]">
                {project.statusBreakdown.planned.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Tags */}
        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span key={tag} className="editorial-pill">
              {tag}
            </span>
          ))}
        </div>

        {/* Verified Links Footer */}
        <div className="mt-7 pt-5 border-t border-[#111111]/15 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            {hasDedicatedPage && (
              <Link
                href={project.caseStudyUrl}
                onClick={onClose}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#ED252D] hover:bg-[#111111] text-[#F5F3EF] text-xs font-mono uppercase tracking-[0.14em] font-semibold transition-colors"
              >
                <span>Open Full Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}

            {externalLink && (
              <a
                href={externalLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 border border-[#111111] hover:bg-[#111111] hover:text-[#F5F3EF] text-[#111111] text-xs font-mono uppercase tracking-[0.14em] font-semibold transition-colors"
              >
                <span>{project.relatedWebsite ? "Midnight Builds" : "Live Site"}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#111111]/25 hover:border-[#111111] text-[#111111] text-xs font-mono uppercase tracking-wider transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-xs font-mono text-[#57534E] hover:text-[#111111] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
