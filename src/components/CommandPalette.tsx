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
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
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
    } else {
      window.location.href = `/#${id}`;
    }
  };

  const commands: CommandItem[] = [
    {
      id: "case-study-cypher",
      title: "CYPHER OS Case Study",
      subtitle: "Intelligent AI Assistant & System Interface",
      icon: <Sparkles className="w-4 h-4 text-[#ED252D]" />,
      category: "Navigation",
      action: () => {
        setIsOpen(false);
        window.location.href = "/projects/cypher-os";
      },
    },
    {
      id: "case-study-lifelink",
      title: "LifeLink Case Study",
      subtitle: "Emergency Healthcare Coordination Platform",
      icon: <ArrowRight className="w-4 h-4 text-[#ED252D]" />,
      category: "Navigation",
      action: () => {
        setIsOpen(false);
        window.location.href = "/projects/lifelink";
      },
    },
    {
      id: "all-projects",
      title: "Interactive Projects Wheel (/projects)",
      subtitle: "Explore all 5 case studies in 3D archive index",
      icon: <ArrowRight className="w-4 h-4 text-[#111111]" />,
      category: "Navigation",
      action: () => {
        setIsOpen(false);
        window.location.href = "/projects";
      },
    },
    {
      id: "nav-about",
      title: "About Shourya",
      subtitle: "Introduction, B.Tech AI & ML and interests",
      icon: <Sparkles className="w-4 h-4 text-[#111111]" />,
      category: "Navigation",
      action: () => scrollToSection("about"),
    },
    {
      id: "nav-skills",
      title: "Skills & Technologies",
      subtitle: "Python, TypeScript, React, Next.js, FastAPI, Supabase",
      icon: <Code className="w-4 h-4 text-[#111111]" />,
      category: "Navigation",
      action: () => scrollToSection("skills"),
    },
    {
      id: "nav-projects",
      title: "Selected Projects",
      subtitle: "CYPHER OS, LifeLink, FITMATE, Force Fitness",
      icon: <ArrowRight className="w-4 h-4 text-[#ED252D]" />,
      category: "Navigation",
      action: () => scrollToSection("projects"),
    },
    {
      id: "nav-experience",
      title: "Journey & Experience",
      subtitle: "Education & software development timeline",
      icon: <ArrowRight className="w-4 h-4 text-[#111111]" />,
      category: "Navigation",
      action: () => scrollToSection("experience"),
    },
    {
      id: "nav-contact",
      title: "Contact",
      subtitle: "Send a message or internship inquiry",
      icon: <Mail className="w-4 h-4 text-[#ED252D]" />,
      category: "Navigation",
      action: () => scrollToSection("contact"),
    },
    {
      id: "action-resume",
      title: "Open Resume PDF",
      subtitle: "View official curriculum vitae",
      icon: <FileText className="w-4 h-4 text-[#ED252D]" />,
      category: "Actions",
      action: () => {
        setIsOpen(false);
        window.open(personalData.socials.resume, "_blank", "noopener,noreferrer");
      },
    },
    {
      id: "action-personal-email",
      title: "Email Shourya Choure",
      subtitle: personalData.socials.email,
      icon: <Mail className="w-4 h-4 text-[#111111]" />,
      category: "Social",
      action: () => {
        setIsOpen(false);
        window.location.href = `mailto:${personalData.socials.email}`;
      },
    },
    {
      id: "social-github",
      title: "GitHub Profile",
      subtitle: "github.com/shouryachoure",
      icon: <GithubIcon className="w-4 h-4 text-[#111111]" />,
      category: "Social",
      action: () => {
        setIsOpen(false);
        window.open(personalData.socials.github, "_blank", "noopener,noreferrer");
      },
    },
    ...(personalData.socials.linkedin
      ? [
          {
            id: "social-linkedin",
            title: "LinkedIn Profile",
            subtitle: "linkedin.com/in/shourya-choure",
            icon: <LinkedinIcon className="w-4 h-4 text-[#111111]" />,
            category: "Social" as const,
            action: () => {
              setIsOpen(false);
              window.open(personalData.socials.linkedin, "_blank", "noopener,noreferrer");
            },
          },
        ]
      : []),
    {
      id: "business-website",
      title: `${personalData.business.name} Website`,
      subtitle: personalData.business.website,
      icon: <ExternalLink className="w-4 h-4 text-[#ED252D]" />,
      category: "Social",
      action: () => {
        setIsOpen(false);
        window.open(personalData.business.website, "_blank", "noopener,noreferrer");
      },
    },
  ];

  const filtered = commands.filter(
    (cmd) =>
      cmd.title.toLowerCase().includes(query.toLowerCase()) ||
      cmd.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      cmd.category.toLowerCase().includes(query.toLowerCase()),
  );

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-[#111111]/40 backdrop-blur-sm"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="relative w-full max-w-xl overflow-hidden bg-[#F5F3EF] border-2 border-[#111111] shadow-[8px_8px_0px_#ED252D]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-[#111111]/15">
          <Search className="w-4 h-4 text-[#ED252D] mr-3 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, project, or action... (Esc to close)"
            className="w-full bg-transparent text-sm text-[#111111] placeholder:text-[#57534E] focus:outline-none font-mono"
            autoFocus
          />
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="p-1.5 text-[#111111] hover:text-[#ED252D] transition-colors cursor-pointer"
            aria-label="Close command palette"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command List */}
        <div className="max-h-80 overflow-y-auto p-2 divide-y divide-[#111111]/8">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs font-mono text-[#57534E]">
              No matching commands found.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={item.action}
                className="w-full flex items-center justify-between px-3 py-2.5 text-left hover:bg-[#ECE8DF] transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2 border border-[#111111]/15 bg-[#F5F3EF] group-hover:border-[#ED252D] transition-colors shrink-0">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#111111] group-hover:text-[#ED252D] transition-colors truncate">
                      {item.title}
                    </div>
                    <div className="text-xs text-[#57534E] truncate">{item.subtitle}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[#57534E] group-hover:text-[#111111] text-[11px] font-mono shrink-0 ml-3">
                  <span className="hidden sm:inline uppercase">{item.category}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </button>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 bg-[#ECE8DF] border-t border-[#111111]/15 flex items-center justify-between text-[11px] font-mono text-[#57534E]">
          <div className="flex items-center gap-3">
            <span>
              Close:{" "}
              <kbd className="px-1.5 py-0.5 bg-[#F5F3EF] border border-[#111111]/20 text-[#111111]">
                Esc
              </kbd>
            </span>
          </div>
          <span className="text-[#ED252D] font-semibold">SHOURYA CHOURE • 2026</span>
        </div>
      </div>
    </div>
  );
}
