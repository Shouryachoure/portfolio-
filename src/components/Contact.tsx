"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Mail,
  MapPin,
  Copy,
  Check,
  FileText,
  Building2,
  ExternalLink,
  ArrowUpRight,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { personalData } from "@/data/personal";
import { ResumeModal } from "./ResumeModal";
import {
  EditorialSectionHeader,
  MagneticWrapper,
  SwissStamp,
  SWISS_EASE,
} from "@/components/editorial/MotionPrimitives";

export function Contact() {
  const prefersReduced = useReducedMotion();
  const [copiedTarget, setCopiedTarget] = useState<"personal" | "business" | null>(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const copyEmailToClipboard = (email: string, target: "personal" | "business") => {
    navigator.clipboard.writeText(email);
    setCopiedTarget(target);
    setTimeout(() => {
      setCopiedTarget((prev) => (prev === target ? null : prev));
    }, 2500);
  };

  const renderCopyButton = (email: string, target: "personal" | "business", label: string) => {
    const isCopied = copiedTarget === target;
    return (
      <button
        type="button"
        onClick={() => copyEmailToClipboard(email, target)}
        className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#111111]/20 hover:border-[#ED252D] bg-[#F5F3EF] text-[#111111] text-[11px] font-mono transition-colors cursor-pointer shrink-0"
        title={`Copy ${label} to clipboard`}
        aria-label={`Copy ${label}`}
      >
        {isCopied ? (
          <>
            <Check className="w-3 h-3 text-[#ED252D]" />
            <span className="text-[#ED252D] font-semibold">Copied</span>
          </>
        ) : (
          <>
            <Copy className="w-3 h-3" />
            <span>Copy</span>
          </>
        )}
      </button>
    );
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 relative bg-[#F5F3EF] text-[#111111] border-b border-[#111111]/15 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <EditorialSectionHeader
          index="05"
          label="CONTACT"
          title="Let's Build Together"
          subtitle="Open for software engineering internships, AI/ML collaborations, and ambitious full-stack product roles."
          rightSlot={
            <SwissStamp
              text="OPEN FOR ROLES • 2026 • CONTACT • "
              centerText="HI!"
              size={96}
            />
          }
        />

        {/* Balanced 12-Column Editorial Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Primary Direct Personal Outreach Card (7 cols) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: SWISS_EASE }}
            className="lg:col-span-7 border-2 border-[#111111] bg-[#ECE8DF] p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8"
          >
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#ED252D] font-semibold">
                  <Mail className="w-4 h-4" />
                  <span>Direct Email • Internships &amp; Engineering Inquiries</span>
                </span>
                {renderCopyButton(personalData.socials.email, "personal", "personal email")}
              </div>

              <a
                href={`mailto:${personalData.socials.email}`}
                draggable={false}
                className="block text-2xl sm:text-3xl md:text-4xl font-bold font-heading text-[#111111] hover:text-[#ED252D] transition-colors break-all select-text tracking-tight"
              >
                {personalData.socials.email}
              </a>

              <p className="text-sm sm:text-base text-[#262523] leading-relaxed max-w-xl">
                Best way to reach me for software engineering roles, AI/ML research collaborations,
                and product development opportunities.
              </p>
            </div>

            <div className="pt-6 border-t border-[#111111]/15 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <MagneticWrapper strength={0.18}>
                  <a
                    href={`mailto:${personalData.socials.email}`}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#ED252D] hover:bg-[#111111] text-[#F5F3EF] text-xs font-mono uppercase tracking-[0.14em] font-semibold transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email Shourya</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </MagneticWrapper>

                <MagneticWrapper strength={0.18}>
                  <button
                    type="button"
                    onClick={() => setResumeModalOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-3 border border-[#111111] bg-[#F5F3EF] hover:bg-[#111111] hover:text-[#F5F3EF] text-[#111111] text-xs font-mono uppercase tracking-[0.12em] font-semibold transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#ED252D]" />
                    <span>View Resume</span>
                  </button>
                </MagneticWrapper>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#57534E]">
                <MapPin className="w-3.5 h-3.5 text-[#ED252D]" />
                <span>{personalData.location}</span>
              </span>
            </div>
          </motion.div>

          {/* Right Column: Social Profiles & Studio Identity (5 cols) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08, ease: SWISS_EASE }}
            className="lg:col-span-5 flex flex-col justify-between gap-5"
          >
            {/* GitHub & LinkedIn */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <a
                href={personalData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-card p-5 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="p-2.5 border border-[#111111]/15 bg-[#ECE8DF] group-hover:bg-[#111111] group-hover:text-[#F5F3EF] transition-colors shrink-0">
                    <GithubIcon className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-mono uppercase tracking-wider text-[#ED252D] font-semibold">
                      GitHub
                    </div>
                    <div className="text-sm font-bold font-heading text-[#111111] truncate">
                      github.com/shouryachoure
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#111111] group-hover:text-[#ED252D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
              </a>

              {personalData.socials.linkedin && (
                <a
                  href={personalData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-card p-5 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="p-2.5 border border-[#111111]/15 bg-[#ECE8DF] group-hover:bg-[#ED252D] group-hover:text-[#F5F3EF] transition-colors shrink-0">
                      <LinkedinIcon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-mono uppercase tracking-wider text-[#ED252D] font-semibold">
                        LinkedIn
                      </div>
                      <div className="text-sm font-bold font-heading text-[#111111] truncate">
                        linkedin.com/in/shourya-choure
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#111111] group-hover:text-[#ED252D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </a>
              )}
            </div>

            {/* Separate Midnight Builds Studio Identity */}
            <div className="p-5 sm:p-6 border border-[#111111]/25 bg-[#ECE8DF]/55 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#111111] font-semibold">
                  <Building2 className="w-3.5 h-3.5 text-[#ED252D]" />
                  <span>{personalData.business.name} • Studio</span>
                </span>
                <a
                  href={personalData.business.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-mono text-[#ED252D] hover:underline font-semibold"
                >
                  <span>Visit Website</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <p className="text-xs text-[#57534E] leading-relaxed">
                {personalData.business.description}
              </p>
              <div className="pt-2.5 border-t border-[#111111]/12 flex items-center justify-between gap-2 flex-wrap">
                <a
                  href={`mailto:${personalData.business.email}`}
                  draggable={false}
                  className="text-xs font-mono text-[#111111] hover:text-[#ED252D] transition-colors break-all select-text"
                >
                  {personalData.business.email}
                </a>
                {renderCopyButton(personalData.business.email, "business", "business email")}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </section>
  );
}
