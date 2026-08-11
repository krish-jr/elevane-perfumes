'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, ArrowRight } from 'lucide-react';
import { Product } from '@/lib/types';
import { useCart } from '@/context/CartContext';

interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductQuickView({ product, onClose }: ProductQuickViewProps) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState('100ml');

  if (!product) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#080808]/85 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl bg-[#0c0c0c] border border-[#C8A96B]/30 p-6 md:p-8 rounded-xl shadow-2xl z-10 grid grid-cols-1 md:grid-cols-2 gap-8 max-h-[90vh] overflow-y-auto"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-[#F5F0E8]/50 hover:text-[#C8A96B] transition-colors p-2 z-20"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Left Product Image */}
          <div className="relative aspect-square w-full bg-[#121212] overflow-hidden border border-[#F5F0E8]/5">
            <Image src={product.image} alt={product.name} fill className="object-cover" />
          </div>

          {/* Right Product Details */}
          <div className="flex flex-col justify-between space-y-6">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#C8A96B] font-medium block mb-1">
                {product.fragranceFamily}
              </span>
              <h2 className="font-serif text-3xl text-[#F5F0E8]">{product.name}</h2>
              <p className="text-xl font-serif text-[#C8A96B] font-medium mt-2">${product.price}</p>
              <p className="text-xs text-[#F5F0E8]/70 font-light leading-relaxed mt-4">
                {product.description}
              </p>
            </div>

            {/* Notes snippet */}
            <div className="space-y-2 text-xs border-t border-b border-[#F5F0E8]/10 py-4 text-[#F5F0E8]/80 font-light">
              <p><strong className="text-[#C8A96B] uppercase tracking-wider font-normal">Top:</strong> {product.topNotes}</p>
              <p><strong className="text-[#C8A96B] uppercase tracking-wider font-normal">Heart:</strong> {product.heartNotes}</p>
              <p><strong className="text-[#C8A96B] uppercase tracking-wider font-normal">Base:</strong> {product.baseNotes}</p>
            </div>

            {/* Size Selector */}
            <div>
              <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/60 block mb-2 font-medium">
                Bottle Size
              </label>
              <div className="flex gap-3">
                {['50ml', '100ml'].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`flex-1 py-2 text-xs font-medium uppercase tracking-wider border transition-all ${
                      selectedSize === size
                        ? 'border-[#C8A96B] bg-[#C8A96B]/10 text-[#C8A96B]'
                        : 'border-[#F5F0E8]/20 text-[#F5F0E8]/60 hover:border-[#F5F0E8]/50'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => {
                  addItem(product, selectedSize, 1);
                  onClose();
                }}
                className="flex-1 bg-[#C8A96B] hover:bg-[#D8B97B] text-[#080808] py-3 text-xs font-semibold uppercase tracking-widest transition-all flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag</span>
              </button>
              <Link
                href={`/shop/${product.slug}`}
                onClick={onClose}
                className="px-4 py-3 border border-[#C8A96B]/40 hover:border-[#C8A96B] text-[#F5F0E8] text-xs font-medium uppercase tracking-widest transition-all flex items-center justify-center gap-1"
              >
                <span>Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
