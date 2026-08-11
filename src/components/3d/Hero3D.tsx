'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import Image from 'next/image';
import PerfumeBottle3D from './PerfumeBottle3D';

interface Hero3DProps {
  rotationX?: number;
  rotationY?: number;
  scale?: number;
}

export default function Hero3D({ rotationX = 0, rotationY = 0, scale = 1.3 }: Hero3DProps) {
  const [webGLAvailable, setWebGLAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      setWebGLAvailable(!!gl);
    } catch {
      setWebGLAvailable(false);
    }
  }, []);

  if (webGLAvailable === false) {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <Image
          src="/images/products/hero-fallback.jpg"
          alt="ÉLÉVANE Perfume"
          fill
          priority
          sizes="100vw"
          className="object-contain filter drop-shadow-[0_20px_50px_rgba(200,169,107,0.3)] animate-float-slow"
        />
      </div>
    );
  }

  return (
    <div className="w-full h-full relative canvas-container">
      <Canvas gl={{ antialias: true, alpha: true }}>
        <PerspectiveCamera makeDefault position={[0, 0, 6.5]} fov={45} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 8, 5]} intensity={2.2} color="#F5F0E8" castShadow />
        <directionalLight position={[-5, -4, -3]} intensity={0.8} color="#C8A96B" />
        <pointLight position={[0, 2, 3]} intensity={1.5} color="#C8A96B" />

        <Suspense fallback={null}>
          <PerfumeBottle3D
            rotationX={rotationX}
            rotationY={rotationY}
            scale={scale}
            floatAnimation={true}
          />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 1.7}
          minPolarAngle={Math.PI / 2.3}
          rotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
