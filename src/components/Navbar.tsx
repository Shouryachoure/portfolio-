"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight, Command } from "lucide-react";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { ResumeModal } from "./ResumeModal";
import { MagneticWrapper, SWISS_EASE } from "@/components/editorial/MotionPrimitives";

const NAV_LINKS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const prefersReduced = useReducedMotion();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const activeSection = useScrollSpy(
    ["hero", "about", "skills", "projects", "experience", "education", "contact"],
    140,
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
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

  const triggerCommandPalette = () => {
    window.dispatchEvent(
      new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true }),
    );
  };

  const resolvedActive =
    activeSection === "" || activeSection === "hero"
      ? "hero"
      : activeSection === "skills"
        ? "about"
        : activeSection === "education"
          ? "experience"
          : activeSection;

  return (
    <>
      <header
        className={`fixed top-[3px] left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "py-2.5 bg-[#F5F3EF]/92 backdrop-blur-md border-b border-[#111111]/15 shadow-[0_1px_0_rgba(237,37,45,0.12)]"
            : "py-3.5 bg-[#F5F3EF]/80 backdrop-blur-sm border-b border-[#111111]/8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Brand Logo / Registration Mark */}
            <button
              type="button"
              onClick={() => scrollTo("hero")}
              className="group flex items-center gap-2.5 focus:outline-none cursor-pointer text-left"
              aria-label="Scroll to top of portfolio"
            >
              <span className="inline-flex items-center justify-center w-6 h-6 bg-[#ED252D] text-[#F5F3EF] font-heading font-bold text-xs tracking-tight transition-transform duration-300 group-hover:rotate-6">
                SC
              </span>
              <span className="font-heading font-bold text-sm sm:text-base tracking-tight text-[#111111] uppercase">
                Shourya Choure<span className="text-[#ED252D]">.</span>
              </span>
            </button>

            {/* Desktop Center Navigation with Animated Sliding Underline */}
            <nav className="hidden md:flex items-center gap-7 lg:gap-9" aria-label="Primary navigation">
              {NAV_LINKS.map((link) => {
                const isActive = resolvedActive === link.id;
                return (
                  <button
                    type="button"
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className={`group relative py-1.5 text-xs font-mono uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                      isActive ? "text-[#111111] font-semibold" : "text-[#57534E] hover:text-[#111111]"
                    }`}
                  >
                    <span>{link.label}</span>
                    {!isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#111111]/30 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="swiss-nav-underline"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#ED252D]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={triggerCommandPalette}
                title="Open command palette (Ctrl+K)"
                aria-label="Open command palette"
                className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[#111111]/15 hover:border-[#111111] text-[11px] font-mono text-[#57534E] hover:text-[#111111] transition-colors cursor-pointer bg-[#ECE8DF]/70"
              >
                <Command className="w-3 h-3" />
                <span>K</span>
              </button>

              <MagneticWrapper strength={0.18} className="hidden sm:inline-block">
                <button
                  type="button"
                  onClick={() => setResumeModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 border border-[#111111] bg-[#111111] hover:bg-[#ED252D] hover:border-[#ED252D] text-[#F5F3EF] text-xs font-mono uppercase tracking-[0.12em] font-semibold transition-colors cursor-pointer"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </MagneticWrapper>

              {/* Mobile Hamburger */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="md:hidden p-2 border border-[#111111]/20 text-[#111111] hover:border-[#ED252D] hover:text-[#ED252D] transition-colors cursor-pointer"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: SWISS_EASE }}
              className="md:hidden overflow-hidden border-t border-[#111111]/15 bg-[#F5F3EF]"
            >
              <div className="px-4 py-5 space-y-2">
                {NAV_LINKS.map((link, idx) => {
                  const isActive = resolvedActive === link.id;
                  return (
                    <button
                      type="button"
                      key={link.id}
                      onClick={() => scrollTo(link.id)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 text-left font-mono text-xs uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                        isActive
                          ? "border-[#ED252D] bg-[#ED252D]/8 text-[#ED252D] font-semibold"
                          : "border-transparent hover:border-[#111111]/20 text-[#111111]"
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="text-[10px] text-[#57534E]">0{idx + 1}</span>
                    </button>
                  );
                })}
                <div className="pt-3 border-t border-[#111111]/12 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setResumeModalOpen(true);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#111111] hover:bg-[#ED252D] text-[#F5F3EF] text-xs font-mono uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer"
                  >
                    <span>View Resume</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </>
  );
}
