"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { ResumeModal } from "./ResumeModal";

const NAV_LINKS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const activeSection = useScrollSpy(
    ["hero", "about", "projects", "experience", "education", "contact"],
    120
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "py-3 bg-[#040407]/90 backdrop-blur-md border-b border-white/[0.06]"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex items-center justify-between">
            {/* Left Brand Monogram: > SHOURYA. */}
            <button
              onClick={() => scrollTo("hero")}
              className="group flex items-center gap-1.5 focus:outline-none cursor-pointer text-left"
            >
              <span className="font-mono text-violet-400 font-bold text-sm select-none">&gt;</span>
              <span className="font-heading font-bold text-base sm:text-lg tracking-wider text-white group-hover:text-slate-200 transition-colors">
                SHOURYA<span className="text-violet-400">.</span>
              </span>
            </button>

            {/* Desktop Center Navigation Links with Subtle Violet Underline Indicator */}
            <nav className="hidden md:flex items-center gap-7 lg:gap-8">
              {NAV_LINKS.map((link) => {
                const isActive =
                  activeSection === link.id ||
                  (link.id === "hero" && activeSection === "") ||
                  (link.id === "about" && activeSection === "education");

                return (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className={`relative py-1 text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "text-white"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-violet-400 rounded-full" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right Action: Resume ↗ Button */}
            <div className="hidden sm:flex items-center gap-3">
              <button
                onClick={() => setResumeModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-white/[0.14] hover:border-violet-400/50 text-slate-300 hover:text-white text-xs font-medium transition-all cursor-pointer bg-white/[0.02] hover:bg-white/[0.05]"
              >
                <span>Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex sm:hidden items-center gap-2">
              <button
                onClick={() => setResumeModalOpen(true)}
                className="px-2.5 py-1 rounded-full border border-white/[0.12] text-slate-300 text-xs"
              >
                Resume ↗
              </button>
              <button
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="p-1.5 rounded-lg border border-white/[0.08] text-slate-400 hover:text-white focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="sm:hidden mt-2 mx-4 p-4 rounded-xl bg-[#09090e] border border-white/[0.08] shadow-2xl animate-in slide-in-from-top-3 duration-200">
            <div className="flex flex-col space-y-2">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/[0.04] transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setResumeModalOpen(true);
                  }}
                  className="w-full text-center py-2 rounded-lg bg-violet-600/20 text-violet-300 border border-violet-500/30 text-xs font-medium"
                >
                  View Curriculum Vitae ↗
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Resume Preview Modal */}
      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </>
  );
}
