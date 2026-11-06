"use client";

import React from "react";
import { ArrowUp, Mail, ExternalLink } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { personalData } from "@/data/personal";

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
    <footer className="relative border-t border-slate-800/80 bg-slate-950/90 py-16 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800/60">
          {/* Col 1: Brand & Bio (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 group cursor-pointer focus:outline-none"
            >
              <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-400 font-heading font-bold text-xs">
                S
              </div>
              <span className="font-heading font-bold text-xl tracking-wider text-white group-hover:text-sky-300 transition-colors">
                SHOURYA<span className="text-sky-400">.</span>
              </span>
            </button>
            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              AI &amp; Machine Learning engineering student and full-stack software developer architecting resilient, intelligent systems for the modern web.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
              <span>Based in {personalData.location}</span>
            </div>
          </div>

          {/* Col 2: Navigation Links (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-300 block">
              Navigation
            </span>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button
                  onClick={() => scrollTo("hero")}
                  className="hover:text-sky-400 transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo("about")}
                  className="hover:text-sky-400 transition-colors cursor-pointer"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo("skills")}
                  className="hover:text-sky-400 transition-colors cursor-pointer"
                >
                  Technical Skills
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo("projects")}
                  className="hover:text-sky-400 transition-colors cursor-pointer"
                >
                  Featured Projects
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo("experience")}
                  className="hover:text-sky-400 transition-colors cursor-pointer"
                >
                  Experience
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo("contact")}
                  className="hover:text-sky-400 transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Social & External Channels (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-300 block">
              Connected Networks
            </span>
            <div className="flex flex-col space-y-2 text-xs sm:text-sm">
              <a
                href={personalData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
              >
                <GithubIcon className="w-4 h-4 text-slate-400" />
                <span>github.com/shouryachoure</span>
              </a>
              <a
                href={personalData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors"
              >
                <LinkedinIcon className="w-4 h-4 text-blue-400" />
                <span>linkedin.com/in/shouryachoure</span>
              </a>
              <a
                href={`mailto:${personalData.socials.email}`}
                className="flex items-center gap-2 text-slate-400 hover:text-sky-400 transition-colors"
              >
                <Mail className="w-4 h-4 text-sky-400" />
                <span>{personalData.socials.email}</span>
              </a>
              <a
                href={personalData.socials.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 hover:text-purple-400 transition-colors pt-1"
              >
                <ExternalLink className="w-4 h-4 text-purple-400" />
                <span>midnightbuildsdev.ai.studio</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-1.5 text-center sm:text-left">
            <span>&copy; {currentYear} {personalData.name}. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden md:inline text-slate-600">
              Built with Next.js, Three.js, TypeScript &amp; Tailwind CSS
            </span>
            <button
              onClick={scrollToTop}
              className="group flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-sky-500/40 text-slate-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Back to top of page"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
