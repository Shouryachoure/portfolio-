"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Mail, ExternalLink } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { personalData } from "@/data/personal";
import {
  DrawingRule,
  MagneticWrapper,
  SwissStamp,
} from "@/components/editorial/MotionPrimitives";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollTo = (id: string) => {
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#ECE8DF] text-[#111111] border-t-2 border-[#111111] pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          {/* Brand & Animated Stamp Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-4">
              <SwissStamp text="SHOURYA CHOURE • 2026 • " centerText="SC" size={72} />
              <div>
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="font-heading font-bold text-xl uppercase tracking-tight text-[#111111] hover:text-[#ED252D] transition-colors cursor-pointer text-left"
                >
                  Shourya Choure<span className="text-[#ED252D]">.</span>
                </button>
                <div className="text-xs font-mono text-[#ED252D] uppercase tracking-wider mt-0.5">
                  AI/ML Engineer • Full-Stack Developer
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#262523] max-w-sm leading-relaxed">
              B.Tech Artificial Intelligence &amp; Machine Learning student at SB Jain Institute of
              Technology, Management &amp; Research.
            </p>
          </div>

          {/* Section Index Navigation */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#ED252D] font-semibold block">
              Index
            </span>
            <ul className="space-y-2 text-xs font-mono uppercase tracking-wider">
              {[
                { id: "hero", label: "Home" },
                { id: "about", label: "About" },
                { id: "projects", label: "Projects" },
                { id: "skills", label: "Skills" },
                { id: "experience", label: "Experience" },
                { id: "contact", label: "Contact" },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className="hover:text-[#ED252D] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <Link href="/projects" className="hover:text-[#ED252D] transition-colors">
                  3D Project Wheel →
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Links */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#ED252D] font-semibold block">
              Channels
            </span>
            <div className="flex flex-col space-y-2.5 text-xs font-mono">
              <a
                href={`mailto:${personalData.socials.email}`}
                className="inline-flex items-center gap-2 text-[#111111] hover:text-[#ED252D] transition-colors select-text"
              >
                <Mail className="w-3.5 h-3.5 text-[#ED252D]" />
                <span>{personalData.socials.email}</span>
              </a>

              <a
                href={personalData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#111111] hover:text-[#ED252D] transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>github.com/shouryachoure</span>
              </a>

              {personalData.socials.linkedin && (
                <a
                  href={personalData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#111111] hover:text-[#ED252D] transition-colors"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  <span>linkedin.com/in/shourya-choure</span>
                </a>
              )}

              <a
                href={personalData.business.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#57534E] hover:text-[#111111] transition-colors pt-1"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#ED252D]" />
                <span>Midnight Builds Studio</span>
              </a>
            </div>
          </div>
        </div>

        <DrawingRule color="rgba(17, 17, 17, 0.2)" dotColor="#ED252D" withCenterDot />

        {/* Bottom Copyright & Magnetic Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#57534E]">
          <div>
            &copy; {currentYear} Shourya Choure. Engineered in {personalData.location}.
          </div>

          <MagneticWrapper strength={0.22}>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2 border border-[#111111] bg-[#F5F3EF] hover:bg-[#ED252D] hover:border-[#ED252D] hover:text-[#F5F3EF] text-[#111111] text-xs font-mono uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </MagneticWrapper>
        </div>
      </div>
    </footer>
  );
}
