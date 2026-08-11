'use client';

import React, { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PerfumeBottle3D from './PerfumeBottle3D';
import { useCart } from '@/context/CartContext';
import { ShoppingBag, ArrowRight } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ScrollExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bottleGroupRef = useRef<any>({ rotY: 0, rotX: 0, posX: 0, posY: 0, scale: 1.3 });
  
  const [rotY, setRotY] = useState(0);
  const [rotX, setRotX] = useState(0);
  const [posX, setPosX] = useState(0);
  const [scale, setScale] = useState(1.3);

  const [activeScene, setActiveScene] = useState(1);
  const { addItem } = useCart();

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=400%',
          scrub: 1,
          pin: true,
          onUpdate: (self) => {
            const p = self.progress;
            if (p < 0.2) setActiveScene(1);
            else if (p < 0.45) setActiveScene(2);
            else if (p < 0.7) setActiveScene(3);
            else if (p < 0.88) setActiveScene(4);
            else setActiveScene(5);
          },
        },
      });

      // Scene 1 -> Scene 2: Rotate 90deg
      tl.to(bottleGroupRef.current, {
        rotY: Math.PI / 2,
        rotX: 0.1,
        posX: 0,
        scale: 1.4,
        duration: 1,
        onUpdate: updateState,
      })
      // Scene 2 -> Scene 3: Zoom Close-up (The Heart)
      .to(bottleGroupRef.current, {
        rotY: Math.PI,
        rotX: -0.15,
        posX: 0,
        scale: 1.8,
        duration: 1,
        onUpdate: updateState,
      })
      // Scene 3 -> Scene 4: Signature Angle (The Signature)
      .to(bottleGroupRef.current, {
        rotY: Math.PI * 1.6,
        rotX: 0.2,
        posX: 0,
        scale: 1.5,
        duration: 1,
        onUpdate: updateState,
      })
      // Scene 4 -> Scene 5: Move to side for Purchase panel
      .to(bottleGroupRef.current, {
        rotY: Math.PI * 2,
        rotX: 0,
        posX: -1.8,
        scale: 1.2,
        duration: 1,
        onUpdate: updateState,
      });

      function updateState() {
        setRotY(bottleGroupRef.current.rotY);
        setRotX(bottleGroupRef.current.rotX);
        setPosX(bottleGroupRef.current.posX);
        setScale(bottleGroupRef.current.scale);
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const sampleProduct = {
    id: 'noir-eclat-hero',
    name: '01 — NOIR ÉCLAT',
    slug: 'noir-eclat',
    description: 'Nocturnal symphony of rich dark oud, warm amber, and bergamot.',
    shortDescription: 'Nocturnal symphony of rich dark oud, warm amber, and bergamot.',
    price: 185,
    stock: 45,
    fragranceFamily: 'Woody / Amber',
    topNotes: 'Bergamot, Black Pepper',
    heartNotes: 'Oud, Damask Rose',
    baseNotes: 'Amber, Sandalwood',
    sillage: 'Intense',
    longevity: '12+ Hours',
    isFeatured: true,
    image: '/images/products/noir-eclat.jpg',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden bg-[#080808]">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-10">
        <Canvas gl={{ antialias: true, alpha: true }}>
          <PerspectiveCamera makeDefault position={[0, 0, 6.5]} fov={45} />
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 8, 5]} intensity={2.2} color="#F5F0E8" />
          <directionalLight position={[-5, -4, -3]} intensity={0.8} color="#C8A96B" />
          <pointLight position={[0, 2, 3]} intensity={1.5} color="#C8A96B" />

          <group position={[posX, 0, 0]}>
            <PerfumeBottle3D
              rotationX={rotX}
              rotationY={rotY}
              scale={scale}
              floatAnimation={activeScene === 1 || activeScene === 5}
            />
          </group>
        </Canvas>
      </div>

      {/* Overlay Narrative Text Scenes */}
      <div className="relative z-20 w-full h-full max-w-7xl mx-auto px-6 flex items-center justify-center pointer-events-none">
        {/* Scene 1: Intro */}
        <div
          className={`transition-all duration-700 text-center max-w-2xl ${
            activeScene === 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
          }`}
        >
          <span className="text-xs uppercase tracking-[0.4em] text-[#C8A96B] font-medium block mb-4">
            CHAPTER I • THE ODYSSEY
          </span>
          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl font-light tracking-wide text-[#F5F0E8] leading-tight mb-6">
            SCENT IS MEMORY.
          </h2>
          <p className="text-sm md:text-base text-[#F5F0E8]/70 font-light leading-relaxed max-w-md mx-auto">
            Scroll to embark on a olfactory journey through top, heart, and base notes.
          </p>
        </div>

        {/* Scene 2: Top Notes */}
        <div
          className={`absolute left-6 md:left-16 max-w-md transition-all duration-700 ${
            activeScene === 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
          }`}
        >
          <div className="glass-panel p-8 border-l-2 border-l-[#C8A96B]">
            <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96B] font-medium block mb-2">
              01 • TOP NOTES
            </span>
            <h3 className="font-serif text-3xl text-[#F5F0E8] mb-3">THE FIRST IMPRESSION</h3>
            <p className="text-xs text-[#F5F0E8]/70 leading-relaxed font-light mb-4">
              Calabrian Bergamot & Cracked Black Pepper. Instant luminous burst awakening the senses like twilight mist.
            </p>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-[#C8A96B]/10 border border-[#C8A96B]/30 text-[10px] text-[#C8A96B] uppercase tracking-wider">
                Bergamot
              </span>
              <span className="px-3 py-1 bg-[#C8A96B]/10 border border-[#C8A96B]/30 text-[10px] text-[#C8A96B] uppercase tracking-wider">
                Black Pepper
              </span>
            </div>
          </div>
        </div>

        {/* Scene 3: Heart Notes */}
        <div
          className={`absolute right-6 md:right-16 max-w-md transition-all duration-700 ${
            activeScene === 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
          }`}
        >
          <div className="glass-panel p-8 border-r-2 border-r-[#C8A96B] text-right">
            <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96B] font-medium block mb-2">
              02 • HEART NOTES
            </span>
            <h3 className="font-serif text-3xl text-[#F5F0E8] mb-3">THE HEART</h3>
            <p className="text-xs text-[#F5F0E8]/70 leading-relaxed font-light mb-4">
              Smoked Agarwood & Damask Rose. Intoxicating floral mystery blending with deep resinous warmth.
            </p>
            <div className="flex justify-end gap-2">
              <span className="px-3 py-1 bg-[#C8A96B]/10 border border-[#C8A96B]/30 text-[10px] text-[#C8A96B] uppercase tracking-wider">
                Smoked Oud
              </span>
              <span className="px-3 py-1 bg-[#C8A96B]/10 border border-[#C8A96B]/30 text-[10px] text-[#C8A96B] uppercase tracking-wider">
                Damask Rose
              </span>
            </div>
          </div>
        </div>

        {/* Scene 4: Base Notes */}
        <div
          className={`absolute left-6 md:left-16 max-w-md transition-all duration-700 ${
            activeScene === 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
          }`}
        >
          <div className="glass-panel p-8 border-l-2 border-l-[#C8A96B]">
            <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96B] font-medium block mb-2">
              03 • BASE NOTES
            </span>
            <h3 className="font-serif text-3xl text-[#F5F0E8] mb-3">THE SIGNATURE</h3>
            <p className="text-xs text-[#F5F0E8]/70 leading-relaxed font-light mb-4">
              Mysore Sandalwood & Golden Amber. An eternal dry-down lingering for up to 14 hours on warm skin.
            </p>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-[#C8A96B]/10 border border-[#C8A96B]/30 text-[10px] text-[#C8A96B] uppercase tracking-wider">
                Sandalwood
              </span>
              <span className="px-3 py-1 bg-[#C8A96B]/10 border border-[#C8A96B]/30 text-[10px] text-[#C8A96B] uppercase tracking-wider">
                Golden Amber
              </span>
            </div>
          </div>
        </div>

        {/* Scene 5: Purchase Panel */}
        <div
          className={`absolute right-6 md:right-16 w-full max-w-md transition-all duration-700 ${
            activeScene === 5 ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-8 pointer-events-none'
          }`}
        >
          <div className="glass-panel p-8 rounded-xl border border-[#C8A96B]/40 shadow-2xl space-y-6">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#C8A96B] font-medium">
                HAUTE PARFUMERIE
              </span>
              <h3 className="font-serif text-3xl text-[#F5F0E8] mt-1">01 — NOIR ÉCLAT</h3>
              <p className="text-sm font-semibold text-[#C8A96B] mt-1">$185.00</p>
            </div>

            <p className="text-xs text-[#F5F0E8]/70 leading-relaxed font-light">
              Nocturnal symphony of rich dark oud, warm amber, and bergamot. Crafted in Grasse, France.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => addItem(sampleProduct, '100ml', 1)}
                className="flex-1 bg-[#C8A96B] hover:bg-[#D8B97B] text-[#080808] py-3 text-xs font-semibold uppercase tracking-widest transition-all flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag</span>
              </button>
              <Link
                href="/shop/noir-eclat"
                className="px-4 py-3 border border-[#C8A96B]/40 hover:border-[#C8A96B] text-[#F5F0E8] text-xs font-medium uppercase tracking-widest transition-all flex items-center justify-center"
              >
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
