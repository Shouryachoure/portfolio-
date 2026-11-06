"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Scene3DProps {
  mousePosition?: { x: number; y: number };
  isMobile?: boolean;
}

export function Scene3D({ mousePosition = { x: 0, y: 0 }, isMobile = false }: Scene3DProps) {
  const outerGroupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const wireframeRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Target mouse values for smooth damping
  const targetRotation = useRef({ x: 0, y: 0 });

  // Generate particle constellation
  const particleCount = isMobile ? 80 : 180;
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const col = new Float32Array(particleCount * 3);
    const colorCyan = new THREE.Color("#38bdf8");
    const colorViolet = new THREE.Color("#a855f7");

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.5 + Math.random() * 3.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);

      const mixedColor = colorCyan.clone().lerp(colorViolet, Math.random());
      col[i * 3] = mixedColor.r;
      col[i * 3 + 1] = mixedColor.g;
      col[i * 3 + 2] = mixedColor.b;
    }
    return [pos, col];
  }, [particleCount]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Mouse parallax damping
    targetRotation.current.x = mousePosition.y * 0.45;
    targetRotation.current.y = mousePosition.x * 0.55;

    if (outerGroupRef.current) {
      outerGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        outerGroupRef.current.rotation.x,
        targetRotation.current.x,
        0.05
      );
      outerGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        outerGroupRef.current.rotation.y,
        targetRotation.current.y,
        0.05
      );
      // Gentle harmonic float
      outerGroupRef.current.position.y = Math.sin(t * 0.8) * 0.12;
    }

    // Inner core subtle pulse
    if (coreRef.current) {
      const scale = 1 + Math.sin(t * 2) * 0.05;
      coreRef.current.scale.set(scale, scale, scale);
    }

    // Wireframe cage rotation
    if (wireframeRef.current) {
      wireframeRef.current.rotation.x = t * 0.15;
      wireframeRef.current.rotation.y = t * 0.22;
    }

    // Concentric orbital rings rotation
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.25;
      ring1Ref.current.rotation.z = t * 0.18;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = t * -0.22;
      ring2Ref.current.rotation.x = t * 0.12;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z = t * 0.3;
      ring3Ref.current.rotation.y = t * 0.15;
    }

    // Particle constellation slow rotation
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.05;
      particlesRef.current.rotation.x = t * 0.02;
    }
  });

  return (
    <group ref={outerGroupRef}>
      {/* Lights */}
      <ambientLight intensity={0.6} color="#0f172a" />
      <pointLight position={[6, 6, 6]} intensity={35} color="#38bdf8" distance={20} />
      <pointLight position={[-6, -4, -4]} intensity={25} color="#a855f7" distance={20} />
      <directionalLight position={[0, 10, 5]} intensity={1.2} color="#ffffff" />

      {/* 1. Core AI Nucleus (Solid inner sphere with high roughness & emissive depth) */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.85, 32, 32]} />
        <meshStandardMaterial
          color="#091428"
          roughness={0.2}
          metalness={0.8}
          emissive="#1e3a8a"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* 2. Concentric Geodesic Wireframe Cage */}
      <mesh ref={wireframeRef}>
        <icosahedronGeometry args={[1.4, 2]} />
        <meshStandardMaterial
          color="#38bdf8"
          wireframe
          transparent
          opacity={0.45}
          emissive="#0284c7"
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* 3. Orbiting Gyroscope Rings */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.8, 0.018, 16, 64]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0ea5e9"
          emissiveIntensity={0.8}
          transparent
          opacity={0.7}
        />
      </mesh>

      <mesh ref={ring2Ref} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.05, 0.015, 16, 64]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#8b5cf6"
          emissiveIntensity={0.8}
          transparent
          opacity={0.65}
        />
      </mesh>

      <mesh ref={ring3Ref} rotation={[0, Math.PI / 4, Math.PI / 6]}>
        <torusGeometry args={[2.3, 0.012, 16, 64]} />
        <meshStandardMaterial
          color="#60a5fa"
          emissive="#3b82f6"
          emissiveIntensity={0.6}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* 4. Particle Field */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            count={particleCount}
            args={[colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.035 : 0.045}
          vertexColors
          transparent
          opacity={0.75}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
