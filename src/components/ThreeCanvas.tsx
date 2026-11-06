"use client";

import React, { useState, useEffect, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Scene3D } from "./Scene3D";

export default function ThreeCanvas() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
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
    return <CanvasFallback />;
  }

  return (
    <div className="relative w-full h-[360px] sm:h-[440px] md:h-[520px] lg:h-[580px] flex items-center justify-center pointer-events-none select-none">
      {/* Subtle ambient violet radial glow backdrop */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] rounded-full bg-gradient-to-tr from-violet-600/10 via-purple-700/5 to-transparent blur-[120px]" />
      </div>

      <Suspense fallback={<CanvasFallback />}>
        <Canvas
          camera={{ position: [0, 1.6, 5.4], fov: 44 }}
          dpr={[1, 2]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          style={{ width: "100%", height: "100%", pointerEvents: "none" }}
        >
          <Scene3D mousePosition={mousePosition} isMobile={isMobile} />
        </Canvas>
      </Suspense>
    </div>
  );
}

function CanvasFallback() {
  return (
    <div className="relative w-full h-[360px] sm:h-[440px] md:h-[520px] lg:h-[580px] flex items-center justify-center">
      <div className="w-48 h-48 rounded-full border border-violet-500/10 animate-pulse" />
    </div>
  );
}
