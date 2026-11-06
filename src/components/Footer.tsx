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
    <footer className="border-t border-white/[0.06] bg-[#030306] py-14 text-slate-400">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/[0.06]">
          {/* Col 1 */}
          <div className="md:col-span-5 space-y-3">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 group cursor-pointer focus:outline-none"
            >
              <span className="font-mono text-violet-400 text-sm">&gt;</span>
              <span className="font-heading font-bold text-base tracking-wider text-white group-hover:text-slate-200 transition-colors">
                SHOURYA<span className="text-violet-400">.</span>
              </span>
            </button>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              AI &amp; Machine Learning engineering student and full-stack software developer architecting resilient, intelligent systems.
            </p>
            <div className="text-[11px] font-mono text-slate-500">
              Nagpur, India • Open for Opportunities
            </div>
          </div>

          {/* Col 2 */}
          <div className="md:col-span-3 space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-300 block mb-2">
              Navigation
            </span>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button
                  onClick={() => scrollTo("hero")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo("about")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo("projects")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Featured Work
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo("experience")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Experience
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo("contact")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-300 block mb-2">
              Verified Channels
            </span>
            <div className="flex flex-col space-y-2 text-xs">
              <a
                href={personalData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>github.com/shouryachoure</span>
              </a>
              <a
                href={personalData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 hover:text-violet-300 transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                <span>linkedin.com/in/shouryachoure</span>
              </a>
              <a
                href={`mailto:${personalData.socials.email}`}
                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{personalData.socials.email}</span>
              </a>
              <a
                href={personalData.socials.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 hover:text-violet-400 transition-colors pt-0.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>midnightbuildsdev.ai.studio</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {currentYear} {personalData.name}. All rights reserved.
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
