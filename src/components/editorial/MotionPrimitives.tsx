"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";

export const SWISS_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Fixed top scroll-progress hairline indicator in vivid Swiss red.
 */
export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-50 pointer-events-none bg-transparent"
    >
      <motion.div
        className="h-full bg-[#ED252D] origin-left"
        style={{ scaleX: prefersReduced ? scrollYProgress : scaleX }}
      />
    </div>
  );
}

/**
 * Animated thin horizontal rule with Swiss registration dots.
 */
interface DrawingRuleProps {
  className?: string;
  color?: string;
  dotColor?: string;
  withCenterDot?: boolean;
  delay?: number;
}

export function DrawingRule({
  className = "",
  color = "rgba(17, 17, 17, 0.18)",
  dotColor = "#ED252D",
  withCenterDot = false,
  delay = 0.05,
}: DrawingRuleProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className={`relative w-full h-3 flex items-center select-none ${className}`} aria-hidden="true">
      {/* Left registration dot */}
      <motion.span
        initial={prefersReduced ? false : { scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.35, delay, ease: SWISS_EASE }}
        className="w-1.5 h-1.5 rounded-full shrink-0 z-10"
        style={{ backgroundColor: dotColor }}
      />

      {/* Drawing line */}
      <motion.span
        initial={prefersReduced ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7, delay: delay + 0.05, ease: SWISS_EASE }}
        className="h-px flex-1 origin-left"
        style={{ backgroundColor: color }}
      />

      {withCenterDot && (
        <motion.span
          initial={prefersReduced ? false : { scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.35, delay: delay + 0.25, ease: SWISS_EASE }}
          className="w-1.5 h-1.5 rounded-full shrink-0 z-10"
          style={{ backgroundColor: dotColor }}
        />
      )}

      {withCenterDot && (
        <motion.span
          initial={prefersReduced ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, delay: delay + 0.1, ease: SWISS_EASE }}
          className="h-px flex-1 origin-right"
          style={{ backgroundColor: color }}
        />
      )}

      {/* Right registration dot */}
      <motion.span
        initial={prefersReduced ? false : { scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.35, delay: delay + 0.35, ease: SWISS_EASE }}
        className="w-1.5 h-1.5 rounded-full shrink-0 z-10"
        style={{ backgroundColor: dotColor }}
      />
    </div>
  );
}

/**
 * Masked character-by-character / word-safe reveal for oversized headlines.
 */
interface SplitTextRevealProps {
  text: string;
  accentSuffix?: string;
  className?: string;
  stagger?: number;
}

export function SplitTextReveal({
  text,
  accentSuffix = ".",
  className = "",
  stagger = 0.024,
}: SplitTextRevealProps) {
  const prefersReduced = useReducedMotion();
  const words = text.split(" ");
  let globalCharIdx = 0;

  if (prefersReduced) {
    return (
      <span className={className}>
        {text}
        {accentSuffix && <span className="text-[#ED252D]">{accentSuffix}</span>}
      </span>
    );
  }

  return (
    <span className={`inline-block ${className}`}>
      {words.map((word, wIdx) => (
        <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.26em] last:mr-0">
          {Array.from(word).map((char, cIdx) => {
            const idx = globalCharIdx++;
            return (
              <span key={cIdx} className="inline-block overflow-hidden align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: "105%", opacity: 0 }}
                  whileInView={{ y: "0%", opacity: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(idx * stagger, 0.45),
                    ease: SWISS_EASE,
                  }}
                >
                  {char}
                </motion.span>
              </span>
            );
          })}
          {wIdx === words.length - 1 && accentSuffix && (
            <span className="inline-block overflow-hidden align-bottom">
              <motion.span
                className="inline-block text-[#ED252D]"
                initial={{ y: "105%", opacity: 0 }}
                whileInView={{ y: "0%", opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(globalCharIdx * stagger, 0.5),
                  ease: SWISS_EASE,
                }}
              >
                {accentSuffix}
              </motion.span>
            </span>
          )}
        </span>
      ))}
    </span>
  );
}

/**
 * Standardized editorial header used cleanly across every section.
 */
interface EditorialSectionHeaderProps {
  index: string;
  label: string;
  title: string;
  accentSuffix?: string;
  subtitle?: string;
  rightSlot?: React.ReactNode;
}

export function EditorialSectionHeader({
  index,
  label,
  title,
  accentSuffix = ".",
  subtitle,
  rightSlot,
}: EditorialSectionHeaderProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="mb-12 sm:mb-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6">
        <div className="space-y-3 max-w-3xl">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.45, ease: SWISS_EASE }}
            className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-[#ED252D] font-semibold"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-[#ED252D]" />
            <span>
              {index} {"//"} {label}
            </span>
          </motion.div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-heading tracking-[-0.03em] leading-[0.98] text-[#111111] uppercase">
            <SplitTextReveal text={title} accentSuffix={accentSuffix} />
          </h2>

          {subtitle && (
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.15, ease: SWISS_EASE }}
              className="text-sm sm:text-base text-[#57534E] max-w-xl leading-relaxed pt-1"
            >
              {subtitle}
            </motion.p>
          )}
        </div>

        {rightSlot && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, delay: 0.2, ease: SWISS_EASE }}
            className="shrink-0"
          >
            {rightSlot}
          </motion.div>
        )}
      </div>

      <DrawingRule color="rgba(237, 37, 45, 0.45)" dotColor="#ED252D" withCenterDot />
    </div>
  );
}

/**
 * Subtle magnetic pointer-pull wrapper for high-priority CTA controls.
 */
interface MagneticWrapperProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticWrapper({
  children,
  className = "",
  strength = 0.24,
}: MagneticWrapperProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 20 });
  const springY = useSpring(y, { stiffness: 280, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      data-magnetic={hovered ? "active" : "idle"}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Rotating graphic Swiss stamp SVG used for visual continuity across sections.
 */
export function SwissStamp({
  text = "SHOURYA CHOURE • AI & FULL-STACK • ",
  size = 104,
  centerText = "SC",
  className = "",
}: {
  text?: string;
  size?: number;
  centerText?: string;
  className?: string;
}) {
  const uid = React.useId().replace(/:/g, "");

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 120 120"
        width={size}
        height={size}
        className="animate-slow-spin overflow-visible"
      >
        <defs>
          <path
            id={`stamp-circle-${uid}`}
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke="#ED252D"
          strokeWidth="1.2"
          strokeDasharray="3 4"
        />
        <text
          fill="#111111"
          fontSize="8.8"
          fontWeight="700"
          letterSpacing="2.4"
          className="font-mono uppercase"
        >
          <textPath href={`#stamp-circle-${uid}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-heading font-bold text-sm tracking-tight text-[#ED252D]">
          {centerText}
        </span>
      </div>
    </div>
  );
}

