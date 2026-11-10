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
            camera={{ position: [0.3, 0.15, 8.2], fov: 26 }}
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
  const rows = 22;
  const cols = 52;

  return (
    <div className="relative w-full h-[360px] sm:h-[440px] md:h-[520px] lg:h-[580px] flex items-center justify-center pointer-events-none select-none overflow-hidden">
      {/* Soft violet backdrop blur */}
      <div className="absolute w-[360px] h-[360px] rounded-full bg-violet-600/15 blur-[95px]" />

      <svg
        className="w-full h-full max-w-[680px] max-h-[480px] opacity-90"
        viewBox="0 0 680 400"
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
          const zOffset = (v - 0.5) * 70;

          return Array.from({ length: cols }).map((_, c) => {
            const u = c / (cols - 1); // 0 to 1
            const x = 30 + u * 620;

            // Mountain-ridge silhouette matching reference
            const peak1 = Math.exp(-Math.pow((u - 0.38) * 3.8, 2)) * 72 * (1 - Math.abs(v - 0.5) * 0.6);
            const peak2 = Math.exp(-Math.pow((u - 0.82) * 3.2, 2)) * 52 * (1 - Math.abs(v - 0.5) * 0.6);
            const wave = Math.sin(u * Math.PI * 3.2 - v * 2.4) * 14;

            const y = 230 + zOffset - peak1 - peak2 + wave;

            const elevation = peak1 + peak2 - wave;
            const isCrest = elevation > 50;
            const isMid = elevation > 25;

            const dotColor = isCrest ? "#ffffff" : isMid ? "#c084fc" : "#6d28d9";
            const dotOpacity = Math.max(0.18, Math.min(0.95, (1 - Math.abs(u - 0.5) * 1.5) * (elevation / 70 + 0.3)));
            const dotRadius = isCrest ? 1.7 : 1.2;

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
