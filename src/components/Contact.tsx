"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, Copy, Check, FileText, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { personalData } from "@/data/personal";
import { ResumeModal } from "./ResumeModal";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    hp_website: "", // Honeypot field for bot protection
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

    // Validation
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
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#38bdf8", "#818cf8", "#a855f7", "#ffffff"],
      });

      // Clear form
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
    <section id="contact" className="py-28 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-t from-sky-600/10 via-purple-600/5 to-transparent rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-sky-400 mb-4">
            <Terminal className="w-3.5 h-3.5" />
            <span>07 // INITIATE TRANSMISSION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight max-w-3xl">
            Have an interesting opportunity?{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-indigo-300 to-purple-400">
              Let&apos;s build something meaningful.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3 max-w-2xl">
            {personalData.supportingText}
          </p>
        </div>

        {/* Two-column layout: Info cards left, Contact form right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct channels (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Card with 1-click copy */}
            <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 backdrop-blur-md">
              <div className="flex items-center justify-between mb-3">
                <span className="flex items-center gap-2 text-xs font-mono text-sky-400">
                  <Mail className="w-4 h-4" />
                  <span>DIRECT EMAIL</span>
                </span>
                <button
                  onClick={copyEmailToClipboard}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-mono transition-colors cursor-pointer"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={`mailto:${personalData.socials.email}`}
                className="text-base sm:text-lg font-semibold text-white hover:text-sky-300 transition-colors break-all"
              >
                {personalData.socials.email}
              </a>
              <p className="text-xs text-slate-400 mt-2">
                Fastest response for internships, technical roles, or freelance inquiries.
              </p>
            </div>

            {/* Location & Relocation Readiness */}
            <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 backdrop-blur-md">
              <span className="flex items-center gap-2 text-xs font-mono text-purple-400 mb-2">
                <MapPin className="w-4 h-4" />
                <span>BASE OF OPERATIONS</span>
              </span>
              <div className="text-base font-bold text-white font-heading">{personalData.location}</div>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Available for on-site, hybrid, or remote internship positions globally.
              </p>
            </div>

            {/* Social & Code Repositories */}
            <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 backdrop-blur-md space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-1">
                Verified Profiles
              </span>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={personalData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white text-xs font-medium transition-colors"
                >
                  <GithubIcon className="w-4 h-4 text-slate-400" />
                  <span>GitHub</span>
                </a>
                <a
                  href={personalData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white text-xs font-medium transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4 text-blue-400" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Resume CTA */}
            <button
              onClick={() => setResumeModalOpen(true)}
              className="w-full flex items-center justify-center gap-2.5 p-4 rounded-2xl bg-gradient-to-r from-sky-500/15 via-purple-500/15 to-transparent border border-sky-500/30 hover:border-sky-400 text-sky-300 hover:text-white text-sm font-medium transition-all shadow-lg shadow-sky-500/5 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Inspect Official Curriculum Vitae</span>
            </button>
          </div>

          {/* Right Column: Interactive Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/70 border border-slate-800 backdrop-blur-md shadow-2xl">
              <div className="mb-6">
                <h3 className="text-xl font-bold font-heading text-white">Send a Message</h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Leave your details and message below. Submissions trigger real validation and server notification.
                </p>
              </div>

              {/* Status messages */}
              {status === "success" && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-400" />
                  <div>
                    <strong className="block font-semibold">Message delivered successfully!</strong>
                    <span>Thank you for reaching out. Shourya has received your transmission and will respond soon.</span>
                  </div>
                </div>
              )}

              {status === "error" && errorMessage && (
                <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs sm:text-sm flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-400" />
                  <div>
                    <strong className="block font-semibold">Transmission Notice:</strong>
                    <span>{errorMessage}</span>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Honeypot field (hidden from humans) */}
                <input
                  type="text"
                  name="hp_website"
                  value={formData.hp_website}
                  onChange={(e) => setFormData({ ...formData, hp_website: e.target.value })}
                  style={{ display: "none" }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Vance"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-800 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-sky-400 transition-colors"
                    />
                  </div>

                  {/* Email Input */}
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. alex@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-800 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-sky-400 transition-colors"
                    />
                  </div>
                </div>

                {/* Subject Input */}
                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">
                    Subject / Opportunity *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. AI/ML Engineering Internship Opportunity"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-800 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-sky-400 transition-colors"
                  />
                </div>

                {/* Message Input */}
                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">
                    Message Details *
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Provide context regarding the project, timeline, or internship requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-800 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-sky-400 transition-colors resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-slate-950 font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-sky-500/25 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {status === "submitting" ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-slate-950 border-t-transparent animate-spin" />
                      <span>Transmitting Payload...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Transmit Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Resume Modal */}
      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </section>
  );
}
