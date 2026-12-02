"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { GraduationCap, MapPin, Compass, ArrowUpRight, Sparkles } from "lucide-react";
import { personalData } from "@/data/personal";
import { educationData } from "@/data/education";
import {
  EditorialSectionHeader,
  DrawingRule,
  SwissStamp,
  SWISS_EASE,
} from "@/components/editorial/MotionPrimitives";

export function About() {
  const prefersReduced = useReducedMotion();
  const [localTime, setLocalTime] = useState("");
  const [activeInterest, setActiveInterest] = useState<string | null>(null);
  const [sketchPulse, setSketchPulse] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const graphicY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      setLocalTime(new Intl.DateTimeFormat("en-US", options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-20 sm:py-28 relative bg-[#F5F3EF] text-[#111111] border-b border-[#111111]/15 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <EditorialSectionHeader
          index="01"
          label="ABOUT"
          title="Beyond the Code"
          subtitle="Engineering intelligent systems at the intersection of AI modeling, resilient backend architecture, and expressive full-stack craft."
          rightSlot={
            <SwissStamp
              text="SHOURYA CHOURE • NAGPUR • IN • "
              centerText="AIML"
              size={92}
            />
          }
        />

        {/* Editorial 12-Column Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Narrative, Philosophy & Interests (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Lead Pull Quote */}
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, ease: SWISS_EASE }}
              className="text-xl sm:text-2xl md:text-[26px] font-heading font-semibold leading-[1.35] text-[#111111] tracking-tight"
            >
              I bridge <span className="text-[#ED252D]">artificial intelligence</span> and{" "}
              <span className="underline decoration-[#ED252D] decoration-2 underline-offset-4">
                full-stack software engineering
              </span>{" "}
              to turn complex technical concepts into usable products.
            </motion.p>

            {/* Staggered Paragraphs */}
            <div className="space-y-5 text-sm sm:text-base text-[#262523] leading-relaxed">
              {personalData.aboutText.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  initial={prefersReduced ? false : { opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: SWISS_EASE }}
                  className="relative pl-5 border-l-2 border-[#ED252D]/60"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Philosophy Manifesto Frame */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5, delay: 0.1, ease: SWISS_EASE }}
              className="relative p-6 sm:p-7 bg-[#ECE8DF] border border-[#111111] shadow-[5px_5px_0px_#111111]"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#ED252D] font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Engineering Philosophy</span>
                </span>
                <span className="w-2 h-2 rounded-full bg-[#ED252D]" aria-hidden="true" />
              </div>
              <blockquote className="text-sm sm:text-base text-[#111111] font-medium leading-relaxed">
                &ldquo;{personalData.philosophy}&rdquo;
              </blockquote>
            </motion.div>

            {/* Interactive Technical Interests */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#57534E]">
                <Compass className="w-3.5 h-3.5 text-[#ED252D]" />
                <span>Technical Interests</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {personalData.interests.map((interest, idx) => {
                  const isFocused = activeInterest === interest;
                  return (
                    <motion.button
                      type="button"
                      key={interest}
                      initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.35, delay: idx * 0.04, ease: SWISS_EASE }}
                      whileHover={prefersReduced ? undefined : { y: -2 }}
                      onClick={() => setActiveInterest(isFocused ? null : interest)}
                      onMouseEnter={() => setActiveInterest(interest)}
                      className={`px-3.5 py-1.5 border text-xs font-mono transition-colors cursor-pointer ${
                        isFocused
                          ? "bg-[#ED252D] border-[#ED252D] text-[#F5F3EF]"
                          : "bg-[#F5F3EF] border-[#111111]/25 text-[#111111] hover:border-[#111111]"
                      }`}
                    >
                      {interest}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Swiss Schematic Graphic + Academic/Live Dossier (5 cols) */}
          <motion.div
            style={prefersReduced ? undefined : { y: graphicY }}
            className="lg:col-span-5 space-y-5"
          >
            {/* Interactive Original SVG Systems Composition */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: SWISS_EASE }}
              onClick={() => setSketchPulse((p) => p + 1)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSketchPulse((p) => p + 1);
                }
              }}
              aria-label="Interactive Swiss geometry diagram — click to rotate nodes"
              className="group relative border border-[#111111] bg-[#ECE8DF] p-5 cursor-pointer select-none overflow-hidden"
            >
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em] text-[#57534E] mb-3">
                <span>SYS.DIAGRAM // AI × WEB</span>
                <span className="text-[#ED252D] font-semibold">CLICK TO SHIFT</span>
              </div>

              <svg
                viewBox="0 0 360 190"
                className="w-full h-auto overflow-visible"
                aria-hidden="true"
              >
                {/* Swiss registration grid lines */}
                <line x1="0" y1="95" x2="360" y2="95" stroke="rgba(17,17,17,0.14)" strokeDasharray="3 4" />
                <line x1="180" y1="0" x2="180" y2="190" stroke="rgba(17,17,17,0.14)" strokeDasharray="3 4" />

                {/* Orbit rings */}
                <motion.circle
                  cx="180"
                  cy="95"
                  r="68"
                  fill="none"
                  stroke="#111111"
                  strokeWidth="1.4"
                  strokeDasharray="6 6"
                  animate={prefersReduced ? undefined : { rotate: sketchPulse * 45 + 360 }}
                  transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                  style={{ originX: "180px", originY: "95px" }}
                />

                <motion.circle
                  cx="180"
                  cy="95"
                  r="42"
                  fill="none"
                  stroke="#ED252D"
                  strokeWidth="2"
                  animate={prefersReduced ? undefined : { scale: [1, 1.04, 1] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                  style={{ originX: "180px", originY: "95px" }}
                />

                {/* Connected Nodes */}
                <line x1="60" y1="50" x2="180" y2="95" stroke="#111111" strokeWidth="1.6" />
                <line x1="300" y1="50" x2="180" y2="95" stroke="#ED252D" strokeWidth="1.6" />
                <line x1="72" y1="145" x2="180" y2="95" stroke="#ED252D" strokeWidth="1.6" />
                <line x1="292" y1="145" x2="180" y2="95" stroke="#111111" strokeWidth="1.6" />

                {/* Center core */}
                <motion.g
                  animate={{ rotate: sketchPulse * 45 }}
                  transition={{ duration: 0.45, ease: SWISS_EASE }}
                  style={{ originX: "180px", originY: "95px" }}
                >
                  <rect x="166" y="81" width="28" height="28" fill="#111111" />
                  <circle cx="180" cy="95" r="6" fill="#ED252D" />
                </motion.g>

                {/* Satellite labels */}
                {[
                  { x: 60, y: 50, text: "MODELS", fill: "#111111" },
                  { x: 300, y: 50, text: "AGENTS", fill: "#ED252D" },
                  { x: 72, y: 145, text: "APIS", fill: "#ED252D" },
                  { x: 292, y: 145, text: "INTERFACES", fill: "#111111" },
                ].map((node) => (
                  <g key={node.text}>
                    <circle cx={node.x} cy={node.y} r="5.5" fill={node.fill} />
                    <text
                      x={node.x}
                      y={node.y < 95 ? node.y - 12 : node.y + 18}
                      textAnchor="middle"
                      fill="#111111"
                      fontSize="10"
                      fontWeight="700"
                      className="font-mono"
                    >
                      {node.text}
                    </text>
                  </g>
                ))}
              </svg>
            </motion.div>

            {/* Location & Live Clock Dossier Card */}
            <div className="p-5 border border-[#111111]/20 bg-[#F5F3EF] space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="flex items-center gap-1.5 text-[#57534E]">
                  <MapPin className="w-3.5 h-3.5 text-[#ED252D]" />
                  <span>BASE STATION</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#111111] font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#ED252D] animate-pulse" />
                  <span>IST LIVE</span>
                </span>
              </div>
              <DrawingRule color="rgba(17,17,17,0.12)" dotColor="#111111" />
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <div className="text-lg font-bold font-heading text-[#111111]">
                    {personalData.location}
                  </div>
                  <div className="text-xs text-[#57534E]">Open for Engineering &amp; AI/ML Roles</div>
                </div>
                <div className="font-mono text-sm font-bold text-[#ED252D] tabular-nums">
                  {localTime || "—"}
                </div>
              </div>
            </div>

            {/* Education Credential Card */}
            <div className="p-5 border border-[#111111]/20 bg-[#F5F3EF] space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="flex items-center gap-1.5 text-[#57534E]">
                  <GraduationCap className="w-3.5 h-3.5 text-[#ED252D]" />
                  <span>ACADEMICS</span>
                </span>
                <a
                  href="#education"
                  className="inline-flex items-center gap-1 text-[#ED252D] hover:underline font-semibold"
                >
                  <span>Curriculum</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
              <div className="space-y-1">
                <div className="text-base font-bold font-heading text-[#111111]">
                  {educationData.degree} — {educationData.specialization}
                </div>
                <div className="text-xs font-medium text-[#262523]">
                  {educationData.institution}
                </div>
                <div className="text-[11px] font-mono text-[#57534E]">
                  {educationData.university}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
