"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Scene3DProps {
  mousePosition?: { x: number; y: number };
  isMobile?: boolean;
}

export function Scene3D({ mousePosition = { x: 0, y: 0 }, isMobile = false }: Scene3DProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const targetRotation = useRef({ x: -0.22, y: 0.35 });

  // Grid dimensions
  const cols = isMobile ? 42 : 72;
  const rows = isMobile ? 32 : 52;
  const count = cols * rows;

  const [positions, initialXZ, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const xz = new Float32Array(count * 2);
    const colsArr = new Float32Array(count * 3);

    const xSpan = 8.5;
    const zSpan = 6.5;

    const baseViolet = new THREE.Color("#6d28d9"); // Deep violet
    const midViolet = new THREE.Color("#a78bfa");  // Light lavender

    let i = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const u = c / (cols - 1);
        const v = r / (rows - 1);

        const x = (u - 0.5) * xSpan;
        const z = (v - 0.5) * zSpan;

        const idx3 = i * 3;
        pos[idx3] = x;
        pos[idx3 + 1] = 0; // Will be animated
        pos[idx3 + 2] = z;

        const idx2 = i * 2;
        xz[idx2] = x;
        xz[idx2 + 1] = z;

        // Radial edge fade calculation
        const distFromCenter = Math.sqrt((u - 0.5) * (u - 0.5) + (v - 0.5) * (v - 0.5)) * 2;
        const edgeFactor = Math.max(0, 1 - Math.pow(distFromCenter, 2.5));

        // Mixed subtle violet color
        const vertexColor = baseViolet.clone().lerp(midViolet, u * 0.7);
        vertexColor.multiplyScalar(Math.max(0.2, edgeFactor));

        colsArr[idx3] = vertexColor.r;
        colsArr[idx3 + 1] = vertexColor.g;
        colsArr[idx3 + 2] = vertexColor.b;

        i++;
      }
    }

    return [pos, xz, colsArr];
  }, [cols, rows, count]);

  // Dynamic wave animation loop
  useFrame((state) => {
    if (!pointsRef.current) return;

    const t = state.clock.getElapsedTime() * 0.5; // Majestic slow pace
    const posAttr = pointsRef.current.geometry.attributes.position;
    const colAttr = pointsRef.current.geometry.attributes.color;
    const posArray = posAttr.array as Float32Array;
    const colArray = colAttr.array as Float32Array;

    const baseViolet = new THREE.Color("#581c87");
    const midLavender = new THREE.Color("#c084fc");
    const crestWhite = new THREE.Color("#ffffff");

    // Smooth cursor responsiveness (understated & gentle)
    targetRotation.current.x = -0.25 + mousePosition.y * 0.08;
    targetRotation.current.y = 0.35 + mousePosition.x * 0.12;

    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      targetRotation.current.x,
      0.04
    );
    pointsRef.current.rotation.y = THREE.MathUtils.lerp(
      pointsRef.current.rotation.y,
      targetRotation.current.y,
      0.04
    );

    // Compute topographical harmonics
    for (let i = 0; i < count; i++) {
      const x = initialXZ[i * 2];
      const z = initialXZ[i * 2 + 1];

      // Multi-octave sinusoidal wave equation
      const wave1 = Math.sin(x * 0.55 + t * 0.8) * Math.cos(z * 0.65 + t * 0.6) * 0.6;
      const wave2 = Math.sin((x + z) * 0.45 + t * 0.5) * 0.45;
      const wave3 = Math.cos(Math.sqrt(x * x + z * z) * 0.5 - t * 0.7) * 0.35;

      const y = wave1 + wave2 + wave3;
      posArray[i * 3 + 1] = y;

      // Dynamic color by height (crests glow white, mid slopes violet, valleys deep dark purple)
      const normalizedHeight = (y + 1.2) / 2.4; // Range ~ 0 to 1
      let dynamicCol = baseViolet.clone();
      if (normalizedHeight > 0.6) {
        dynamicCol = midLavender.clone().lerp(crestWhite, (normalizedHeight - 0.6) / 0.4);
      } else {
        dynamicCol = baseViolet.clone().lerp(midLavender, normalizedHeight / 0.6);
      }

      // Distance fade
      const u = (x / 8.5) + 0.5;
      const v = (z / 6.5) + 0.5;
      const dist = Math.sqrt((u - 0.5) ** 2 + (v - 0.5) ** 2) * 2;
      const edgeFade = Math.max(0.1, 1 - Math.pow(dist, 2.2));

      dynamicCol.multiplyScalar(edgeFade);

      colArray[i * 3] = dynamicCol.r;
      colArray[i * 3 + 1] = dynamicCol.g;
      colArray[i * 3 + 2] = dynamicCol.b;
    }

    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
  });

  return (
    <group position={[0.4, -0.2, 0]}>
      {/* Minimal subtle violet ambient lighting */}
      <ambientLight intensity={0.4} color="#1e1b4b" />
      <pointLight position={[4, 5, 4]} intensity={18} color="#a855f7" distance={15} />
      <pointLight position={[-4, -3, -2]} intensity={12} color="#7c3aed" distance={15} />

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={count}
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            count={count}
            args={[colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.038 : 0.046}
          vertexColors
          transparent
          opacity={0.88}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
