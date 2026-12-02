"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Mail } from "lucide-react";
import WavingPortfolioLanding from "@/components/ui/waving-portfolio-landing";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { personalData } from "@/data/personal";
import { educationData } from "@/data/education";
import { MagneticWrapper, SWISS_EASE } from "@/components/editorial/MotionPrimitives";

export function Hero() {
  const prefersReduced = useReducedMotion();

  const scrollTo = (id: string) => {
    const elem = document.getElementById(id);
    if (elem) elem.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative w-full bg-[#F5F3EF] text-[#111111] pt-[62px] sm:pt-[68px] border-b border-[#111111]/15 overflow-x-clip"
    >
      {/* Interactive Swiss Poster Stage */}
      <div className="relative w-full h-[68svh] min-h-[440px] sm:h-[75svh] sm:min-h-[540px] max-h-[820px]">
        <WavingPortfolioLanding
          name="Shourya Choure"
          year="2026"
          roles={["AI/ML Engineer", "Full-Stack Developer"]}
          lettersLeft={["SHO", "CHO"]}
          giantLetter="U"
          lettersRight={["RYA", "RE"]}
          title="Shourya Choure — Creative Engineering Portfolio"
          signature="SHOU/RYA"
          greeting="Hello!"
          accent="#ED252D"
          paper="#F5F3EF"
          ink="#111111"
          intro={true}
          height="100%"
        />
      </div>

      {/* Editorial Role Strip & Interactive Action Bar */}
      <div className="border-t border-[#111111]/15 bg-[#ECE8DF]/55">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-5 sm:py-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            {/* Titles & Academic Credential */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: SWISS_EASE }}
              className="space-y-1.5"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-mono uppercase tracking-[0.14em] text-[#111111] font-semibold">
                <span>AI/ML Engineer</span>
                <span className="text-[#ED252D]" aria-hidden="true">
                  •
                </span>
                <span>Full-Stack Developer</span>
                <span className="text-[#ED252D]" aria-hidden="true">
                  •
                </span>
                <span>Software Engineer</span>
              </div>
              <p className="text-xs sm:text-sm text-[#57534E]">
                {educationData.degree} in {educationData.specialization} —{" "}
                <span className="text-[#111111] font-medium">{educationData.institution}</span>
              </p>
            </motion.div>

            {/* Primary CTAs & Verified Social Channels */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: SWISS_EASE }}
              className="flex flex-wrap items-center gap-3"
            >
              <MagneticWrapper strength={0.2}>
                <button
                  type="button"
                  onClick={() => scrollTo("projects")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#ED252D] hover:bg-[#111111] text-[#F5F3EF] text-xs font-mono uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer"
                >
                  <span>Selected Work</span>
                  <ArrowDownRight className="w-4 h-4" />
                </button>
              </MagneticWrapper>

              <MagneticWrapper strength={0.18}>
                <button
                  type="button"
                  onClick={() => scrollTo("contact")}
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#111111] hover:bg-[#111111] hover:text-[#F5F3EF] text-[#111111] text-xs font-mono uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer bg-[#F5F3EF]"
                >
                  <span>Get in Touch</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </MagneticWrapper>

              <div className="h-6 w-px bg-[#111111]/15 hidden sm:block mx-0.5" aria-hidden="true" />

              {/* Social Icons */}
              <div className="flex items-center gap-2">
                <a
                  href={personalData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Shourya Choure on GitHub"
                  title="GitHub"
                  className="inline-flex items-center justify-center w-9 h-9 border border-[#111111]/20 bg-[#F5F3EF] text-[#111111] hover:border-[#ED252D] hover:text-[#ED252D] transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                {personalData.socials.linkedin && (
                  <a
                    href={personalData.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Shourya Choure on LinkedIn"
                    title="LinkedIn"
                    className="inline-flex items-center justify-center w-9 h-9 border border-[#111111]/20 bg-[#F5F3EF] text-[#111111] hover:border-[#ED252D] hover:text-[#ED252D] transition-colors"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={`mailto:${personalData.socials.email}`}
                  aria-label="Email Shourya Choure"
                  title={personalData.socials.email}
                  className="inline-flex items-center justify-center w-9 h-9 border border-[#111111]/20 bg-[#F5F3EF] text-[#111111] hover:border-[#ED252D] hover:text-[#ED252D] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
