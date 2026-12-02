"use client";

import React from "react";

/**
 * Custom Swiss graphic SVG artwork for each of the 5 verified projects,
 * strictly rendered in Cream (#F5F3EF), Ink (#111111), and Red (#ED252D).
 */
export function ProjectArtwork({ projectId }: { projectId: string }) {
  switch (projectId) {
    case "cypher-os":
      return (
        <svg
          viewBox="0 0 420 260"
          className="w-full h-full object-cover select-none"
          aria-hidden="true"
        >
          <rect width="420" height="260" fill="#111111" />
          {/* Registration corner ticks */}
          <path d="M 18 32 V 18 H 32 M 388 18 H 402 V 32 M 18 228 V 242 H 32 M 388 242 H 402 V 228" fill="none" stroke="#F5F3EF" strokeWidth="1.5" opacity="0.45" />
          {/* Orbiting rings */}
          <circle
            cx="210"
            cy="130"
            r="88"
            fill="none"
            stroke="#F5F3EF"
            strokeOpacity="0.18"
            strokeWidth="1"
            strokeDasharray="4 6"
            className="transition-transform duration-700 origin-[210px_130px] group-hover:rotate-45"
          />
          <circle
            cx="210"
            cy="130"
            r="62"
            fill="none"
            stroke="#ED252D"
            strokeWidth="2.5"
            strokeDasharray="110 28"
            className="transition-transform duration-700 origin-[210px_130px] group-hover:-rotate-90"
          />
          <circle cx="210" cy="130" r="24" fill="#ED252D" className="transition-transform duration-500 origin-[210px_130px] group-hover:scale-110" />
          <circle cx="210" cy="130" r="7" fill="#F5F3EF" />

          {/* Voice waveform bars */}
          {[74, 88, 102, 318, 332, 346].map((x, idx) => {
            const h = [26, 48, 34, 34, 52, 22][idx];
            return (
              <rect
                key={x}
                x={x - 3}
                y={130 - h / 2}
                width="6"
                height={h}
                fill={idx % 2 === 0 ? "#F5F3EF" : "#ED252D"}
                className="transition-all duration-500 origin-center group-hover:scale-y-125"
              />
            );
          })}

          <text x="24" y="242" fill="#F5F3EF" fontSize="9.5" fontFamily="monospace" letterSpacing="2" opacity="0.7">
            VOICE • MULTI-MODEL • AGENT CORE
          </text>
        </svg>
      );

    case "lifelink":
      return (
        <svg
          viewBox="0 0 380 220"
          className="w-full h-full object-cover select-none"
          aria-hidden="true"
        >
          <rect width="380" height="220" fill="#ECE8DF" />
          {/* Coordinate grid */}
          {[55, 110, 165].map((y) => (
            <line key={y} x1="0" y1={y} x2="380" y2={y} stroke="#111111" strokeOpacity="0.1" strokeWidth="1" />
          ))}
          {[95, 190, 285].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="220" stroke="#111111" strokeOpacity="0.1" strokeWidth="1" />
          ))}

          {/* Route polyline */}
          <path
            d="M 68 158 L 138 158 L 188 106 L 266 106 L 308 64"
            fill="none"
            stroke="#ED252D"
            strokeWidth="3.5"
            strokeLinecap="square"
            className="transition-all duration-500"
          />

          {/* Nodes: Patient -> Ambulance -> Hospital */}
          <circle cx="68" cy="158" r="9" fill="#111111" />
          <circle cx="68" cy="158" r="18" fill="none" stroke="#ED252D" strokeWidth="1.5" className="transition-transform duration-500 origin-[68px_158px] group-hover:scale-125" />

          <rect x="176" y="94" width="24" height="24" fill="#F5F3EF" stroke="#111111" strokeWidth="2.5" className="transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-2" />
          <circle cx="188" cy="106" r="4.5" fill="#ED252D" />

          {/* Hospital Cross */}
          <g className="transition-transform duration-500 origin-[308px_64px] group-hover:scale-110">
            <rect x="291" y="47" width="34" height="34" fill="#ED252D" />
            <path d="M 308 55 V 73 M 299 64 H 317" stroke="#F5F3EF" strokeWidth="4" />
          </g>

          <text x="20" y="200" fill="#111111" fontSize="9.5" fontFamily="monospace" letterSpacing="1.8" fontWeight="700">
            PATIENT ── DISPATCH ── HOSPITAL
          </text>
        </svg>
      );

    case "fitmate":
      return (
        <svg
          viewBox="0 0 380 220"
          className="w-full h-full object-cover select-none"
          aria-hidden="true"
        >
          <rect width="380" height="220" fill="#F5F3EF" />
          {/* Structured nutrition columns */}
          {[
            { x: 48, h: 108, fill: "#111111" },
            { x: 96, h: 76, fill: "#ED252D" },
            { x: 144, h: 128, fill: "#111111" },
            { x: 192, h: 92, fill: "#111111" },
          ].map((bar, i) => (
            <rect
              key={bar.x}
              x={bar.x}
              y={170 - bar.h}
              width="28"
              height={bar.h}
              fill={bar.fill}
              className="transition-transform duration-500 origin-bottom group-hover:scale-y-110"
              style={{ transitionDelay: `${i * 45}ms` }}
            />
          ))}
          <line x1="36" y1="170" x2="238" y2="170" stroke="#111111" strokeWidth="2" />

          {/* Circular rhythm wheel */}
          <circle cx="305" cy="108" r="46" fill="none" stroke="#111111" strokeWidth="2" strokeDasharray="5 5" />
          <circle
            cx="305"
            cy="108"
            r="34"
            fill="none"
            stroke="#ED252D"
            strokeWidth="7"
            strokeDasharray="135 90"
            className="transition-transform duration-700 origin-[305px_108px] group-hover:rotate-90"
          />
          <circle cx="305" cy="108" r="7" fill="#111111" />

          <text x="36" y="200" fill="#57534E" fontSize="9.5" fontFamily="monospace" letterSpacing="1.8" fontWeight="700">
            FOOD LOGS • WORKOUT CADENCE
          </text>
        </svg>
      );

    case "force-fitness":
    default:
      return (
        <svg
          viewBox="0 0 380 220"
          className="w-full h-full object-cover select-none"
          aria-hidden="true"
        >
          <rect width="380" height="220" fill="#111111" />
          {/* Ledger modular blocks */}
          <rect x="34" y="34" width="146" height="68" fill="#F5F3EF" className="transition-transform duration-500 group-hover:translate-x-1" />
          <rect x="46" y="48" width="54" height="8" fill="#ED252D" />
          <rect x="46" y="64" width="110" height="6" fill="#111111" />
          <rect x="46" y="76" width="84" height="6" fill="#111111" opacity="0.45" />

          <rect x="198" y="34" width="148" height="68" fill="#ED252D" className="transition-transform duration-500 group-hover:-translate-y-1" />
          <path d="M 216 82 L 244 58 L 274 72 L 322 46" fill="none" stroke="#F5F3EF" strokeWidth="3.5" />

          <rect x="34" y="116" width="312" height="58" fill="none" stroke="#F5F3EF" strokeOpacity="0.35" strokeWidth="1.5" />
          {[0, 1, 2, 3, 4].map((idx) => (
            <rect
              key={idx}
              x={48 + idx * 58}
              y="130"
              width="44"
              height="30"
              fill={idx === 2 ? "#ED252D" : "#F5F3EF"}
              fillOpacity={idx === 2 ? 1 : 0.16}
            />
          ))}

          <text x="34" y="200" fill="#F5F3EF" fontSize="9.5" fontFamily="monospace" letterSpacing="1.8" opacity="0.75">
            MEMBERSHIP • FINANCES • OPERATIONS
          </text>
        </svg>
      );
  }
}

