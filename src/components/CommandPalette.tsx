"use client";

import React, { useEffect, useState } from "react";
import { Search, ExternalLink, ArrowRight, X, Sparkles, FileText, Mail, Code } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { personalData } from "@/data/personal";

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  category: "Navigation" | "Actions" | "Social";
  action: () => void;
}

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const commands: CommandItem[] = [
    {
      id: "case-study-cypher",
      title: "Cypher OS Case Study (Flagship)",
      subtitle: "Multi-modal AI Operating Environment & Voice Pipeline",
      icon: <Sparkles className="w-4 h-4 text-sky-400" />,
      category: "Navigation",
      action: () => {
        setIsOpen(false);
        window.location.href = "/projects/cypher-os";
      },
    },
    {
      id: "case-study-lifelink",
      title: "LifeLink Case Study",
      subtitle: "India-focused Emergency Healthcare & Dispatch Network",
      icon: <ArrowRight className="w-4 h-4 text-red-400" />,
      category: "Navigation",
      action: () => {
        setIsOpen(false);
        window.location.href = "/projects/lifelink";
      },
    },
    {
      id: "nav-about",
      title: "About Shourya",
      subtitle: "Read background, philosophy & education",
      icon: <Sparkles className="w-4 h-4 text-sky-400" />,
      category: "Navigation",
      action: () => scrollToSection("about"),
    },
    {
      id: "nav-skills",
      title: "Technical Skills",
      subtitle: "AI/ML, Python, TypeScript, React, Next.js, Node.js",
      icon: <Code className="w-4 h-4 text-purple-400" />,
      category: "Navigation",
      action: () => scrollToSection("skills"),
    },
    {
      id: "nav-projects",
      title: "Featured Projects",
      subtitle: "LifeLink, Cypher OS, FitMate, Midnight Builds",
      icon: <ArrowRight className="w-4 h-4 text-sky-400" />,
      category: "Navigation",
      action: () => scrollToSection("projects"),
    },
    {
      id: "nav-experience",
      title: "Experience & Venture",
      subtitle: "Midnight Builds freelance software engineering",
      icon: <ArrowRight className="w-4 h-4 text-purple-400" />,
      category: "Navigation",
      action: () => scrollToSection("experience"),
    },
    {
      id: "nav-contact",
      title: "Get In Touch",
      subtitle: "Send a message or internship inquiry",
      icon: <Mail className="w-4 h-4 text-emerald-400" />,
      category: "Navigation",
      action: () => scrollToSection("contact"),
    },
    {
      id: "action-resume",
      title: "Download Resume",
      subtitle: "Open official curriculum vitae (PDF)",
      icon: <FileText className="w-4 h-4 text-amber-400" />,
      category: "Actions",
      action: () => {
        setIsOpen(false);
        window.open(personalData.socials.resume, "_blank");
      },
    },
    {
      id: "social-github",
      title: "GitHub Profile",
      subtitle: "github.com/shouryachoure",
      icon: <GithubIcon className="w-4 h-4 text-slate-300" />,
      category: "Social",
      action: () => {
        setIsOpen(false);
        window.open(personalData.socials.github, "_blank");
      },
    },
    {
      id: "social-linkedin",
      title: "LinkedIn Profile",
      subtitle: "linkedin.com/in/shouryachoure",
      icon: <LinkedinIcon className="w-4 h-4 text-blue-400" />,
      category: "Social",
      action: () => {
        setIsOpen(false);
        window.open(personalData.socials.linkedin, "_blank");
      },
    },
  ];

  const filtered = commands.filter(
    (cmd) =>
      cmd.title.toLowerCase().includes(query.toLowerCase()) ||
      cmd.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-xl overflow-hidden rounded-2xl bg-slate-900/90 border border-slate-700/60 shadow-2xl shadow-sky-950/50 backdrop-blur-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-800">
          <Search className="w-5 h-5 text-slate-400 mr-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or jump to section... (Esc to close)"
            className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
            autoFocus
          />
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command list */}
        <div className="max-h-80 overflow-y-auto p-2 divide-y divide-slate-800/40">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-sm text-slate-500">
              No matching commands found.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                onClick={item.action}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left hover:bg-slate-800/80 transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-slate-800/80 border border-slate-700/50 group-hover:border-sky-500/40 transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-200 group-hover:text-sky-300 transition-colors">
                      {item.title}
                    </div>
                    <div className="text-xs text-slate-400">{item.subtitle}</div>
                  </div>
                </div>
                <div className="flex items-center text-slate-500 group-hover:text-slate-300 text-xs">
                  <span className="mr-1.5 opacity-60">{item.category}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </button>
            ))
          )}
        </div>

        {/* Footer shortcuts helper */}
        <div className="px-4 py-2.5 bg-slate-950/60 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <span>Navigation: <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[10px]">Enter</kbd></span>
            <span>Close: <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[10px]">Esc</kbd></span>
          </div>
          <span className="text-[11px] text-sky-400/80">Shourya Choure • Portfolio v1.0</span>
        </div>
      </div>
    </div>
  );
}
