"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Scene3DProps {
  mousePosition?: { x: number; y: number };
  isMobile?: boolean;
}

// Generate soft circular glowing dot texture for rounded particles
function getCircleTexture(): THREE.Texture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.25, "rgba(255, 255, 255, 0.85)");
  grad.addColorStop(0.65, "rgba(192, 132, 252, 0.3)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

export function Scene3D({ mousePosition = { x: 0, y: 0 }, isMobile = false }: Scene3DProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const targetRotation = useRef({ x: -0.08, y: 0.02 });

  const circleTexture = useMemo(() => getCircleTexture(), []);

  // Dense grid for silky, continuous particle waves
  const cols = isMobile ? 64 : 110;
  const rows = isMobile ? 38 : 52;
  const count = cols * rows;

  const [positions, initialXZ, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const xz = new Float32Array(count * 2);
    const colsArr = new Float32Array(count * 3);

    // Lateral mountain ribbon dimensions
    const xSpan = 11.4;
    const zSpan = 3.2;

    const baseViolet = new THREE.Color("#4c1d95");
    const midViolet = new THREE.Color("#a855f7");

    let i = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const u = c / (cols - 1);
        const v = r / (rows - 1);

        const x = (u - 0.5) * xSpan;
        const z = (v - 0.5) * zSpan;

        const idx3 = i * 3;
        pos[idx3] = x;
        pos[idx3 + 1] = 0;
        pos[idx3 + 2] = z;

        const idx2 = i * 2;
        xz[idx2] = x;
        xz[idx2 + 1] = z;

        // Subtle lateral fade
        const uDist = Math.abs(u - 0.5) * 2;
        const edgeFactor = Math.max(0.15, 1 - Math.pow(uDist, 2.8));

        const vertexColor = baseViolet.clone().lerp(midViolet, u * 0.6);
        vertexColor.multiplyScalar(edgeFactor);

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

    const t = state.clock.getElapsedTime() * 0.4;
    const posAttr = pointsRef.current.geometry.attributes.position;
    const colAttr = pointsRef.current.geometry.attributes.color;
    const posArray = posAttr.array as Float32Array;
    const colArray = colAttr.array as Float32Array;

    const baseViolet = new THREE.Color("#2e1065");
    const midLavender = new THREE.Color("#c084fc");
    const crestWhite = new THREE.Color("#ffffff");

    // Very gentle cursor responsiveness
    targetRotation.current.x = -0.08 + mousePosition.y * 0.04;
    targetRotation.current.y = 0.02 + mousePosition.x * 0.05;

    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      targetRotation.current.x,
      0.03
    );
    pointsRef.current.rotation.y = THREE.MathUtils.lerp(
      pointsRef.current.rotation.y,
      targetRotation.current.y,
      0.03
    );

    // Compute topographical harmonics to match the reference mountain wave
    for (let i = 0; i < count; i++) {
      const x = initialXZ[i * 2];
      const z = initialXZ[i * 2 + 1];

      // Dual crest mountain landscape:
      // Peak 1: prominent sharp mountain peak at center-left
      const peak1 = Math.exp(-Math.pow((x + 0.4) / 1.7, 2)) * 1.45 * Math.cos(z * 0.7);
      // Peak 2: smooth undulating crest on the right
      const peak2 = Math.exp(-Math.pow((x - 3.2) / 2.0, 2)) * 1.15 * Math.cos(z * 0.65);
      
      // Secondary flowing harmonic wave
      const flow1 = Math.sin(x * 0.95 + t * 0.65) * Math.cos(z * 0.9 + t * 0.45) * 0.28;
      const flow2 = Math.cos(x * 0.6 - t * 0.5) * 0.2;

      const y = peak1 + peak2 + flow1 + flow2;
      posArray[i * 3 + 1] = y;

      // Color mapping: crests glow white, slopes lavender, valleys dark purple
      const normalizedHeight = (y + 0.6) / 2.2;
      let dynamicCol: THREE.Color;
      if (normalizedHeight > 0.62) {
        dynamicCol = midLavender.clone().lerp(crestWhite, (normalizedHeight - 0.62) / 0.38);
      } else {
        dynamicCol = baseViolet.clone().lerp(midLavender, Math.max(0, normalizedHeight / 0.62));
      }

      // Edge fade
      const u = (x / 11.4) + 0.5;
      const uDist = Math.abs(u - 0.5) * 2;
      const edgeFade = Math.max(0.12, 1 - Math.pow(uDist, 2.5));

      dynamicCol.multiplyScalar(edgeFade);

      colArray[i * 3] = dynamicCol.r;
      colArray[i * 3 + 1] = dynamicCol.g;
      colArray[i * 3 + 2] = dynamicCol.b;
    }

    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
  });

  return (
    <group position={[0.2, -0.22, 0]}>
      <ambientLight intensity={0.4} color="#1e1b4b" />
      <pointLight position={[2, 3, 3]} intensity={18} color="#c084fc" distance={15} />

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
          size={isMobile ? 0.048 : 0.058}
          map={circleTexture || undefined}
          vertexColors
          transparent
          opacity={0.92}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
