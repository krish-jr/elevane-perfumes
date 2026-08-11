'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface PerfumeBottle3DProps {
  rotationX?: number;
  rotationY?: number;
  rotationZ?: number;
  scale?: number;
  floatAnimation?: boolean;
}

export default function PerfumeBottle3D({
  rotationX = 0,
  rotationY = 0,
  rotationZ = 0,
  scale = 1,
  floatAnimation = true,
}: PerfumeBottle3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const liquidRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Animate bottle floating and particle movement on frame
  useFrame((state, delta) => {
    if (!groupRef.current) return;

    if (floatAnimation) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.12;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.05;
    }
  });

  // Particle positions array
  const particleCount = 120;
  const particlePositions = React.useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 6;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return positions;
  }, []);

  return (
    <group
      ref={groupRef}
      rotation={[rotationX, rotationY, rotationZ]}
      scale={[scale, scale, scale]}
      position={[0, 0, 0]}
    >
      {/* 1. Main Outer Translucent Glass Body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.6, 2.4, 1.0]} />
        <meshPhysicalMaterial
          roughness={0.05}
          transmission={0.92}
          thickness={1.2}
          ior={1.52}
          color="#1a1815"
          attenuationColor="#C8A96B"
          attenuationDistance={0.8}
          transparent={true}
          opacity={0.85}
          reflectivity={0.9}
        />
      </mesh>

      {/* 2. Inner Golden Fragrance Liquid */}
      <mesh ref={liquidRef} position={[0, -0.1, 0]}>
        <boxGeometry args={[1.35, 2.0, 0.78]} />
        <meshPhysicalMaterial
          color="#3A1118"
          emissive="#2A0B10"
          roughness={0.2}
          transmission={0.65}
          thickness={0.5}
          ior={1.4}
        />
      </mesh>

      {/* 3. Gold Metallic Label Plate */}
      <mesh position={[0, 0.1, 0.52]}>
        <planeGeometry args={[1.1, 0.9]} />
        <meshStandardMaterial
          color="#C8A96B"
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>

      {/* Label Inner Dark Border */}
      <mesh position={[0, 0.1, 0.525]}>
        <planeGeometry args={[0.98, 0.78]} />
        <meshStandardMaterial
          color="#080808"
          roughness={0.8}
        />
      </mesh>

      {/* 4. Metallic Neck & Spray Nozzle */}
      <mesh position={[0, 1.35, 0]}>
        <cylinderGeometry args={[0.25, 0.28, 0.35, 32]} />
        <meshStandardMaterial
          color="#C8A96B"
          metalness={0.95}
          roughness={0.15}
        />
      </mesh>

      {/* 5. Heavy Square Gold Cap */}
      <mesh position={[0, 1.85, 0]}>
        <boxGeometry args={[0.9, 0.65, 0.7]} />
        <meshStandardMaterial
          color="#C8A96B"
          metalness={0.92}
          roughness={0.18}
        />
      </mesh>

      {/* 6. Gold Dust Particle Field */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.035}
          color="#C8A96B"
          transparent={true}
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
