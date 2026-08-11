'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShoppingBag, Heart, Plus, Minus, Zap } from 'lucide-react';
import { Product } from '@/lib/types';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

export default function ProductClientDetails({ product }: { product: Product }) {
  const router = useRouter();
  const { addItem } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [selectedSize, setSelectedSize] = useState('100ml');
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const priceMultiplier = selectedSize === '50ml' ? 0.75 : 1.0;
  const currentPrice = Math.round(product.price * priceMultiplier);

  const handleAddToCart = () => {
    addItem({ ...product, price: currentPrice }, selectedSize, quantity);
  };

  const handleBuyNow = () => {
    addItem({ ...product, price: currentPrice }, selectedSize, quantity);
    router.push('/checkout');
  };

  const toggleWishlist = async () => {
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
      showToast('Failed to update wishlist', 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Size Selector */}
      <div>
        <div className="flex justify-between items-center mb-2 text-xs uppercase tracking-widest font-medium">
          <span className="text-[#F5F0E8]/70">Select Volume</span>
          <span className="text-[#C8A96B]">${currentPrice} USD</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {['50ml', '100ml'].map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`py-3 text-xs font-medium uppercase tracking-widest border transition-all ${
                selectedSize === size
                  ? 'border-[#C8A96B] bg-[#C8A96B]/15 text-[#C8A96B] shadow-md'
                  : 'border-[#F5F0E8]/20 text-[#F5F0E8]/70 hover:border-[#F5F0E8]/50'
              }`}
            >
              {size} Flacon
            </button>
          ))}
        </div>
      </div>

      {/* Quantity & Actions */}
      <div className="space-y-3">
        <div className="flex gap-4">
          <div className="flex items-center border border-[#F5F0E8]/20 bg-[#121212] px-3">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="text-[#F5F0E8]/70 hover:text-[#C8A96B] p-2"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="px-4 text-xs font-medium text-[#F5F0E8]">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="text-[#F5F0E8]/70 hover:text-[#C8A96B] p-2"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={handleAddToCart}
            className="flex-1 bg-[#C8A96B] hover:bg-[#D8B97B] text-[#080808] py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 shadow-xl"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Add to Bag</span>
          </button>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleBuyNow}
            className="flex-1 border border-[#C8A96B]/50 hover:border-[#C8A96B] text-[#F5F0E8] py-3.5 text-xs font-medium uppercase tracking-widest transition-all flex items-center justify-center gap-2 glass-panel"
          >
            <Zap className="w-3.5 h-3.5 text-[#C8A96B]" />
            <span>Instant Checkout</span>
          </button>

          <button
            onClick={toggleWishlist}
            className={`p-3.5 border transition-all ${
              isWishlisted
                ? 'border-red-400/50 text-red-400 bg-red-400/10'
                : 'border-[#F5F0E8]/20 text-[#F5F0E8]/70 hover:border-[#C8A96B] hover:text-[#C8A96B]'
            }`}
            aria-label="Wishlist"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-400' : ''}`} />
          </button>
        </div>
      </div>
    </div>
  );
}
