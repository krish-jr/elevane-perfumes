'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { Product } from '@/lib/types';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addItem } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [isWishlisted, setIsWishlisted] = useState(false);

  const toggleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      showToast('Please log in to save items to your wishlist', 'info');
      return;
    }

    try {
      const res = await fetch('/api/wishlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id }),
      });
      const data = await res.json();
      if (res.ok) {
        setIsWishlisted(data.action === 'added');
        showToast(data.message);
      }
    } catch {
      showToast('Error updating wishlist', 'error');
    }
  };

  return (
    <div className="group relative bg-[#0f0f0f] border border-[#F5F0E8]/10 hover:border-[#C8A96B]/50 transition-all duration-500 rounded-none overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 shadow-xl">
      {/* Top Image Container */}
      <div className="relative aspect-3/4 w-full bg-[#121212] overflow-hidden">
        <Link href={`/shop/${product.slug}`} className="relative block w-full h-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        </Link>

        {/* Featured Tag */}
        {product.isFeatured && (
          <span className="absolute top-4 left-4 bg-[#C8A96B] text-[#080808] text-[9px] font-bold tracking-[0.2em] uppercase px-2.5 py-1">
            Featured
          </span>
        )}

        {/* Wishlist Button */}
        <button
          onClick={toggleWishlist}
          className={`absolute top-4 right-4 p-2 rounded-full glass-panel transition-all ${
            isWishlisted ? 'text-red-400 border-red-400/40' : 'text-[#F5F0E8]/70 hover:text-[#C8A96B]'
          }`}
          aria-label="Add to Wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-400' : ''}`} />
        </button>

        {/* Quick View Button */}
        {onQuickView && (
          <div className="absolute inset-x-4 bottom-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={() => onQuickView(product)}
              className="w-full bg-[#080808]/90 backdrop-blur-md text-[#F5F0E8] hover:text-[#C8A96B] py-2.5 text-xs uppercase tracking-widest border border-[#C8A96B]/30 flex items-center justify-center gap-2 transition-colors"
            >
              <Eye className="w-4 h-4" />
              <span>Quick View</span>
            </button>
          </div>
        )}
      </div>

      {/* Info Section */}
      <div className="p-6 flex flex-col flex-1 justify-between bg-[#0b0b0b]">
        <div>
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#C8A96B] font-medium block mb-1">
            {product.fragranceFamily}
          </span>
          <Link href={`/shop/${product.slug}`}>
            <h3 className="font-serif text-xl font-light text-[#F5F0E8] group-hover:text-[#C8A96B] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-[#F5F0E8]/50 font-light mt-1 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-5 mt-4 border-t border-[#F5F0E8]/10 flex items-center justify-between">
          <span className="font-serif text-lg text-[#C8A96B] font-medium">${product.price}</span>
          <button
            onClick={() => addItem(product)}
            className="px-4 py-2 border border-[#C8A96B]/40 hover:border-[#C8A96B] hover:bg-[#C8A96B] hover:text-[#080808] text-[#F5F0E8] text-xs uppercase tracking-widest font-medium transition-all flex items-center gap-2"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}
