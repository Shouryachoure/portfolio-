"use client";

import React, { useState, useEffect, Suspense, Component, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { Scene3D } from "./Scene3D";

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.warn("WebGL canvas encountered error, using resilient SVG wave fallback:", error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

export default function ThreeCanvas() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [webGLSupported, setWebGLSupported] = useState(true);

  useEffect(() => {
    setMounted(true);
    setWebGLSupported(checkWebGLSupport());

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  if (!mounted) {
    return <DottedWaveFallback />;
  }

  if (!webGLSupported) {
    return <DottedWaveFallback />;
  }

  return (
    <div className="relative w-full h-[360px] sm:h-[440px] md:h-[520px] lg:h-[580px] flex items-center justify-center pointer-events-none select-none">
      {/* Subtle ambient violet radial glow backdrop */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] rounded-full bg-gradient-to-tr from-violet-600/15 via-purple-700/5 to-transparent blur-[120px]" />
      </div>

      <CanvasErrorBoundary fallback={<DottedWaveFallback />}>
        <Suspense fallback={<DottedWaveFallback />}>
          <Canvas
            camera={{ position: [0, 1.6, 5.4], fov: 44 }}
            dpr={[1, 2]}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
              failIfMajorPerformanceCaveat: false,
            }}
            style={{ width: "100%", height: "100%", pointerEvents: "none" }}
          >
            <Scene3D mousePosition={mousePosition} isMobile={isMobile} />
          </Canvas>
        </Suspense>
      </CanvasErrorBoundary>
    </div>
  );
}

/**
 * Resilient SVG Dotted Wave Fallback
 * Visually replicates the undulating dotted 3D wave terrain when WebGL is disabled or unsupported.
 */
function DottedWaveFallback() {
  // Generate multi-octave sinusoidal rows of dots
  const rows = 14;
  const cols = 28;

  return (
    <div className="relative w-full h-[360px] sm:h-[440px] md:h-[520px] lg:h-[580px] flex items-center justify-center pointer-events-none select-none overflow-hidden">
      {/* Soft violet backdrop blur */}
      <div className="absolute w-[320px] h-[320px] rounded-full bg-violet-600/15 blur-[90px]" />

      <svg
        className="w-full h-full max-w-[620px] max-h-[460px] opacity-80"
        viewBox="0 0 600 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="fallbackWaveGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#4c1d95" stopOpacity="0" />
          </radialGradient>
        </defs>

        {Array.from({ length: rows }).map((_, r) => {
          const v = r / (rows - 1); // 0 to 1
          const zOffset = (v - 0.5) * 60;

          return Array.from({ length: cols }).map((_, c) => {
            const u = c / (cols - 1); // 0 to 1
            const x = 40 + u * 520;

            // Harmonious layered sinusoids
            const wave1 = Math.sin(u * Math.PI * 2.8 + v * 1.5) * 42;
            const wave2 = Math.cos(u * Math.PI * 1.6 - v * 2.2) * 26;
            const y = 190 + zOffset + wave1 + wave2;

            // Height-based color & opacity
            const normalizedHeight = (wave1 + wave2 + 68) / 136;
            const isCrest = normalizedHeight > 0.7;
            const isMid = normalizedHeight > 0.45;

            const dotColor = isCrest ? "#ffffff" : isMid ? "#c084fc" : "#7c3aed";
            const dotOpacity = Math.max(0.2, Math.min(0.9, (1 - Math.abs(u - 0.5) * 1.4) * normalizedHeight));
            const dotRadius = isCrest ? 1.8 : 1.3;

            return (
              <circle
                key={`${r}-${c}`}
                cx={x}
                cy={y}
                r={dotRadius}
                fill={dotColor}
                fillOpacity={dotOpacity}
              />
            );
          });
        })}
      </svg>
    </div>
  );
}
