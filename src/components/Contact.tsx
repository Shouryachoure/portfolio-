"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, Copy, Check, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { personalData } from "@/data/personal";
import { ResumeModal } from "./ResumeModal";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    hp_website: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(personalData.socials.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.name.trim()) {
      setStatus("error");
      setErrorMessage("Please enter your name.");
      return;
    }

    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (!formData.subject.trim()) {
      setStatus("error");
      setErrorMessage("Please specify a subject for your inquiry.");
      return;
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setStatus("error");
      setErrorMessage("Please enter a message of at least 10 characters.");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to deliver message.");
      }

      setStatus("success");
      confetti({
        particleCount: 70,
        spread: 55,
        origin: { y: 0.7 },
        colors: ["#8b5cf6", "#c084fc", "#ffffff"],
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        hp_website: "",
      });
    } catch (err: unknown) {
      setStatus("error");
      const errText = err instanceof Error ? err.message : "Something went wrong. Please reach out via email directly.";
      setErrorMessage(errText);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#040407]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14 pb-4 border-b border-white/[0.06]">
          <div className="text-xs font-mono tracking-wider text-violet-400 uppercase mb-2">
            07 / CONTACT
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight max-w-3xl">
            Have an interesting opportunity?{" "}
            <span className="text-slate-400 font-normal">
              Let&apos;s build something meaningful.
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-xl">
            {personalData.supportingText}
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct channels (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Card with 1-click copy */}
            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.08]">
              <div className="flex items-center justify-between mb-2">
                <span className="flex items-center gap-1.5 text-xs font-mono text-violet-400">
                  <Mail className="w-3.5 h-3.5" />
                  <span>DIRECT INBOX</span>
                </span>
                <button
                  onClick={copyEmailToClipboard}
                  className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white text-[11px] font-mono transition-colors cursor-pointer border border-white/[0.06]"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={`mailto:${personalData.socials.email}`}
                className="text-base font-semibold text-white hover:text-violet-300 transition-colors break-all"
              >
                {personalData.socials.email}
              </a>
              <p className="text-xs text-slate-400 mt-2">
                Fastest response for internships, engineering roles, and technical collaborations.
              </p>
            </div>

            {/* Location & Relocation */}
            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.08]">
              <span className="flex items-center gap-1.5 text-xs font-mono text-violet-400 mb-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>BASE OF OPERATIONS</span>
              </span>
              <div className="text-sm font-bold text-white font-heading">{personalData.location}</div>
              <p className="text-xs text-slate-400 mt-1">
                Open to remote, hybrid, or on-site engineering roles worldwide.
              </p>
            </div>

            {/* Social channels */}
            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.08]">
              <span className="text-xs font-mono text-slate-400 block mb-3 uppercase">
                Verified Profiles
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={personalData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-2.5 rounded-lg bg-black/40 border border-white/[0.06] hover:border-white/[0.15] text-slate-300 hover:text-white text-xs font-medium transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5 text-slate-400" />
                  <span>GitHub</span>
                </a>
                <a
                  href={personalData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-2.5 rounded-lg bg-black/40 border border-white/[0.06] hover:border-white/[0.15] text-slate-300 hover:text-white text-xs font-medium transition-colors"
                >
                  <LinkedinIcon className="w-3.5 h-3.5 text-slate-400" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Resume CTA */}
            <button
              onClick={() => setResumeModalOpen(true)}
              className="w-full flex items-center justify-center gap-2 p-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.1] hover:border-violet-400/40 text-slate-200 hover:text-white text-xs font-medium transition-all cursor-pointer"
            >
              <FileText className="w-4 h-4 text-violet-400" />
              <span>Inspect Official Curriculum Vitae</span>
            </button>
          </div>

          {/* Right Column: Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-7 rounded-xl bg-white/[0.02] border border-white/[0.08]">
              <div className="mb-5">
                <h3 className="text-lg font-bold font-heading text-white">Send a Message</h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Direct submission connected to Next.js API with verification.
                </p>
              </div>

              {status === "success" && (
                <div className="mb-5 p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                  <div>
                    <strong className="block font-semibold">Message delivered successfully!</strong>
                    <span>Shourya has received your inquiry and will respond shortly.</span>
                  </div>
                </div>
              )}

              {status === "error" && errorMessage && (
                <div className="mb-5 p-3.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
                  <div>
                    <strong className="block font-semibold">Notice:</strong>
                    <span>{errorMessage}</span>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <input
                  type="text"
                  name="hp_website"
                  value={formData.hp_website}
                  onChange={(e) => setFormData({ ...formData, hp_website: e.target.value })}
                  style={{ display: "none" }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 mb-1 uppercase">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Alex Vance"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-black/50 border border-white/[0.08] text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-violet-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 mb-1 uppercase">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-black/50 border border-white/[0.08] text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-violet-400 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-slate-400 mb-1 uppercase">
                    Subject / Opportunity *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="AI/ML Engineering Internship Opportunity"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-black/50 border border-white/[0.08] text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-violet-400 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-slate-400 mb-1 uppercase">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Provide details regarding the role, timeline, or engineering initiative..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-black/50 border border-white/[0.08] text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-violet-400 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-slate-200 text-black font-semibold text-xs sm:text-sm transition-all disabled:opacity-50 cursor-pointer"
                >
                  {status === "submitting" ? (
                    <>
                      <div className="w-3.5 h-3.5 rounded-full border-2 border-black border-t-transparent animate-spin" />
                      <span>Transmitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </section>
  );
}
