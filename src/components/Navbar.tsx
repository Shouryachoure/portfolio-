"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, FileText, Search } from "lucide-react";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { ResumeModal } from "./ResumeModal";

const NAV_LINKS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const activeSection = useScrollSpy(
    ["hero", "about", "skills", "projects", "experience", "education", "achievements", "contact"],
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

  const openCommandPalette = () => {
    window.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "k",
        metaKey: true,
        bubbles: true,
      })
    );
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "py-3 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 shadow-lg shadow-black/40"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Left Brand Monogram */}
            <button
              onClick={() => scrollTo("hero")}
              className="group flex items-center gap-2.5 focus:outline-none cursor-pointer"
            >
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-sky-500/20 to-purple-500/20 border border-sky-500/40 group-hover:border-sky-400 transition-colors">
                <span className="font-heading font-bold text-sky-400 text-sm">S</span>
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-sky-400 animate-ping opacity-75" />
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-sky-400" />
              </div>
              <span className="font-heading font-bold text-lg tracking-wider text-white group-hover:text-sky-300 transition-colors">
                SHOURYA<span className="text-sky-400">.</span>
              </span>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1 lg:gap-2 px-3 py-1.5 rounded-full bg-slate-900/60 border border-slate-800/80 backdrop-blur-md">
              {NAV_LINKS.map((link) => {
                const isActive =
                  activeSection === link.id ||
                  (link.id === "hero" && activeSection === "") ||
                  (link.id === "about" && (activeSection === "education" || activeSection === "achievements"));

                return (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                      isActive
                        ? "text-sky-400 font-semibold"
                        : "text-slate-400 hover:text-slate-100"
                    }`}
                  >
                    {isActive && (
                      <span className="absolute inset-0 rounded-full bg-sky-500/15 border border-sky-500/30 -z-10 animate-in fade-in" />
                    )}
                    {link.label}
                  </button>
                );
              })}
            </nav>

            {/* Right Action Buttons */}
            <div className="hidden sm:flex items-center gap-3">
              {/* Cmd+K Quick Search Pill */}
              <button
                onClick={openCommandPalette}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200 text-xs transition-colors cursor-pointer"
                title="Quick search (Cmd+K)"
              >
                <Search className="w-3.5 h-3.5" />
                <span className="hidden lg:inline text-[11px] font-mono">Cmd+K</span>
              </button>

              {/* Resume Button */}
              <button
                onClick={() => setResumeModalOpen(true)}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-sky-500/20 to-purple-500/20 hover:from-sky-500/30 hover:to-purple-500/30 border border-sky-500/40 hover:border-sky-400 text-sky-300 hover:text-white text-xs font-medium transition-all shadow-sm shadow-sky-500/10 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Resume</span>
              </button>
            </div>

            {/* Mobile Menu Hamburger Button */}
            <div className="flex sm:hidden items-center gap-2">
              <button
                onClick={() => setResumeModalOpen(true)}
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-sky-400 text-xs"
                title="Resume"
              >
                <FileText className="w-4 h-4" />
              </button>
              <button
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="sm:hidden mt-2 mx-4 p-4 rounded-2xl bg-slate-900/95 border border-slate-800 backdrop-blur-xl shadow-2xl animate-in slide-in-from-top-4 duration-200">
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-sky-400 hover:bg-slate-800/80 transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openCommandPalette();
                  }}
                  className="flex items-center gap-2 text-xs text-slate-400 hover:text-slate-200"
                >
                  <Search className="w-4 h-4" />
                  <span>Search commands</span>
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setResumeModalOpen(true);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500 text-slate-950 text-xs font-semibold"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Resume</span>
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

