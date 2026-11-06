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
      // Normalize mouse coordinates from -1 to 1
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
    <div className="relative w-full h-[380px] sm:h-[480px] md:h-[560px] lg:h-[620px] flex items-center justify-center">
      {/* Background ambient radial glow under 3D canvas */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[320px] h-[320px] sm:w-[450px] sm:h-[450px] rounded-full bg-gradient-to-tr from-sky-500/15 via-indigo-600/10 to-purple-600/15 blur-[90px] animate-pulse" />
      </div>

      <Suspense fallback={<CanvasFallback />}>
        <Canvas
          camera={{ position: [0, 0, 5.2], fov: 48 }}
          dpr={[1, 2]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          className="cursor-grab active:cursor-grabbing"
          style={{ width: "100%", height: "100%", pointerEvents: "auto" }}
        >
          <Scene3D mousePosition={mousePosition} isMobile={isMobile} />
        </Canvas>
      </Suspense>
    </div>
  );
}

function CanvasFallback() {
  return (
    <div className="relative w-full h-[380px] sm:h-[480px] md:h-[560px] lg:h-[620px] flex items-center justify-center">
      <div className="relative w-48 h-48 sm:w-64 sm:h-64 flex items-center justify-center">
        {/* Animated concentric rings fallback */}
        <div className="absolute inset-0 rounded-full border border-sky-500/30 animate-ping opacity-25" />
        <div className="absolute inset-4 rounded-full border border-indigo-500/40 animate-pulse" />
        <div className="absolute inset-10 rounded-full border border-dashed border-purple-500/50 animate-spin [animation-duration:12s]" />
        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-sky-500 to-purple-600 opacity-80 blur-sm animate-pulse" />
        <div className="w-6 h-6 rounded-full bg-white shadow-lg shadow-sky-400" />
      </div>
    </div>
  );
}

