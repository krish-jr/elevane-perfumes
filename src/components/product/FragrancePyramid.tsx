'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Crown } from 'lucide-react';

interface FragrancePyramidProps {
  topNotes: string;
  heartNotes: string;
  baseNotes: string;
}

export default function FragrancePyramid({ topNotes, heartNotes, baseNotes }: FragrancePyramidProps) {
  const cards = [
    {
      stage: 'TOP NOTES',
      sub: 'First Impression (0-30 Mins)',
      notes: topNotes,
      icon: Sparkles,
      delay: 0.1,
    },
    {
      stage: 'HEART NOTES',
      sub: 'The Core Essence (1-4 Hours)',
      notes: heartNotes,
      icon: Heart,
      delay: 0.2,
    },
    {
      stage: 'BASE NOTES',
      sub: 'Eternal Signature (5-14 Hours)',
      notes: baseNotes,
      icon: Crown,
      delay: 0.3,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center max-w-xl mx-auto mb-10">
        <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96B] font-medium">
          Olfactory Structure
        </span>
        <h3 className="font-serif text-3xl md:text-4xl text-[#F5F0E8] mt-2">
          THE FRAGRANCE PYRAMID
        </h3>
        <p className="text-xs text-[#F5F0E8]/60 font-light mt-2 leading-relaxed">
          Each ÉLÉVANE creation unfolds over hours in three harmonious stages.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: card.delay, duration: 0.5 }}
              className="glass-panel p-8 text-center border-t-2 border-t-[#C8A96B] flex flex-col justify-between items-center group hover:border-[#C8A96B] transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-[#C8A96B]/10 border border-[#C8A96B]/30 flex items-center justify-center text-[#C8A96B] mb-4 group-hover:scale-110 transition-transform">
                <Icon className="w-5 h-5" />
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C8A96B]">
                  {card.stage}
                </span>
                <span className="block text-[10px] text-[#F5F0E8]/40 tracking-wider uppercase mt-1 mb-4">
                  {card.sub}
                </span>

                <p className="font-serif text-xl text-[#F5F0E8] leading-relaxed">
                  {card.notes}
                </p>
              </div>

              <div className="w-8 h-px bg-[#C8A96B]/30 mt-6 group-hover:w-16 transition-all" />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
