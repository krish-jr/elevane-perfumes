'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, RotateCcw, ShoppingBag, Sparkles } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { Product } from '@/lib/types';

interface Question {
  id: number;
  question: string;
  sub: string;
  options: {
    label: string;
    description: string;
    family: string;
  }[];
}

const questions: Question[] = [
  {
    id: 1,
    question: 'What aura describes you best?',
    sub: 'Select the mood that defines your natural energy.',
    options: [
      { label: 'Mysterious', description: 'Enigmatic, deep, captivating after dark', family: 'Woody' },
      { label: 'Elegant', description: 'Refined, timeless, regal sophistication', family: 'Oriental' },
      { label: 'Romantic', description: 'Passionate, velvety, sensual floral allure', family: 'Floral' },
      { label: 'Fresh', description: 'Crisp, radiant, effortless luminous grace', family: 'Citrus' },
      { label: 'Bold', description: 'Unapologetic, warm, intense amber fire', family: 'Spicy' },
    ],
  },
  {
    id: 2,
    question: 'What setting is your signature domain?',
    sub: 'Where do you make your most unforgettable impression?',
    options: [
      { label: 'Night Soirée', description: 'Dimly lit cocktail lounges & private dinners', family: 'Woody' },
      { label: 'Opulent Formal Gala', description: 'Grand ballrooms & opera premieres', family: 'Oriental' },
      { label: 'Intimate Rendezvous', description: 'Private candlelit moments', family: 'Floral' },
      { label: 'Sunlit Coastal Escape', description: 'Morning breeze over Riviera terraces', family: 'Citrus' },
      { label: 'Private High-Society Club', description: 'Speakeasy leather armchairs & cigars', family: 'Spicy' },
    ],
  },
  {
    id: 3,
    question: 'Which raw botanical note moves you?',
    sub: 'Your innate elemental preference.',
    options: [
      { label: 'Smoked Oud & Agarwood', description: 'Deep dark woods and ancient resins', family: 'Woody' },
      { label: 'Tuscan Leather & Cardamom', description: 'Rich spicy accords and rare dry woods', family: 'Oriental' },
      { label: 'Bulgarian Crimson Rose', description: 'Lush floral petals harvested at dusk', family: 'Floral' },
      { label: 'Calabrian Neroli & White Tea', description: 'Sparkling citrus blossoms and crisp leaves', family: 'Citrus' },
      { label: 'Molten Amber & Madagascar Vanilla', description: 'Warm golden gourmand sweetness', family: 'Spicy' },
    ],
  },
];

export default function FragranceFinder({ products }: { products: Product[] }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [recommendedProduct, setRecommendedProduct] = useState<Product | null>(null);
  const { addItem } = useCart();

  const handleSelect = (family: string) => {
    const nextAnswers = [...answers, family];
    setAnswers(nextAnswers);

    if (currentStep < questions.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // Calculate best recommendation
      calculateRecommendation(nextAnswers);
    }
  };

  const calculateRecommendation = (finalAnswers: string[]) => {
    const familyCounts: Record<string, number> = {};
    finalAnswers.forEach((fam) => {
      familyCounts[fam] = (familyCounts[fam] || 0) + 1;
    });

    const dominantFamily = Object.keys(familyCounts).reduce((a, b) =>
      familyCounts[a] > familyCounts[b] ? a : b
    );

    const match = products.find(
      (p) => p.fragranceFamily.toLowerCase() === dominantFamily.toLowerCase()
    ) || products[0];

    setRecommendedProduct(match);
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers([]);
    setRecommendedProduct(null);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-12">
      <AnimatePresence mode="wait">
        {!recommendedProduct ? (
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="glass-panel p-8 md:p-12 rounded-xl border border-[#C8A96B]/30 space-y-8"
          >
            {/* Progress Header */}
            <div className="flex justify-between items-center border-b border-[#F5F0E8]/10 pb-6">
              <div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#C8A96B] font-medium block">
                  Interactive Scent Concierge
                </span>
                <h3 className="font-serif text-2xl md:text-3xl text-[#F5F0E8] mt-1">
                  Question {currentStep + 1} of {questions.length}
                </h3>
              </div>

              <div className="flex gap-1.5">
                {questions.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      i === currentStep
                        ? 'w-8 bg-[#C8A96B]'
                        : i < currentStep
                        ? 'w-3 bg-[#C8A96B]/50'
                        : 'w-3 bg-[#F5F0E8]/20'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Question Text */}
            <div>
              <h2 className="font-serif text-3xl md:text-4xl text-[#F5F0E8]">
                {questions[currentStep].question}
              </h2>
              <p className="text-xs text-[#F5F0E8]/60 font-light mt-2">
                {questions[currentStep].sub}
              </p>
            </div>

            {/* Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {questions[currentStep].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleSelect(opt.family)}
                  className="p-6 text-left border border-[#F5F0E8]/15 hover:border-[#C8A96B] bg-[#121212] hover:bg-[#C8A96B]/5 transition-all group rounded-none flex flex-col justify-between"
                >
                  <span className="font-serif text-xl text-[#F5F0E8] group-hover:text-[#C8A96B] transition-colors">
                    {opt.label}
                  </span>
                  <span className="text-xs text-[#F5F0E8]/50 font-light mt-2">
                    {opt.description}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel p-8 md:p-12 rounded-xl border border-[#C8A96B]/40 space-y-8 text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#C8A96B]/15 border border-[#C8A96B]/40 rounded-full text-[#C8A96B] text-xs uppercase tracking-widest">
              <Sparkles className="w-4 h-4" />
              <span>Your Signature Scent Match</span>
            </div>

            <div className="max-w-2xl mx-auto space-y-6">
              <div className="relative w-48 h-60 mx-auto bg-[#121212] overflow-hidden border border-[#C8A96B]/30 shadow-2xl">
                <Image
                  src={recommendedProduct.image}
                  alt={recommendedProduct.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div>
                <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96B]">
                  {recommendedProduct.fragranceFamily}
                </span>
                <h2 className="font-serif text-4xl text-[#F5F0E8] mt-1">
                  {recommendedProduct.name}
                </h2>
                <p className="font-serif text-2xl text-[#C8A96B] mt-2">
                  ${recommendedProduct.price}
                </p>
                <p className="text-xs text-[#F5F0E8]/70 font-light leading-relaxed max-w-md mx-auto mt-3">
                  {recommendedProduct.description}
                </p>
              </div>

              <div className="flex justify-center gap-4 pt-4">
                <button
                  onClick={() => addItem(recommendedProduct)}
                  className="bg-[#C8A96B] hover:bg-[#D8B97B] text-[#080808] px-8 py-3.5 text-xs font-semibold uppercase tracking-widest transition-all flex items-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add Signature Scent to Bag</span>
                </button>
                <button
                  onClick={resetQuiz}
                  className="px-5 py-3.5 border border-[#F5F0E8]/20 hover:border-[#C8A96B] text-[#F5F0E8] text-xs font-medium uppercase tracking-widest transition-all flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Retake</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
