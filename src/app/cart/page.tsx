'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const { cart, updateQuantity, removeItem, subtotal, tax, shipping, total } = useCart();

  if (cart.length === 0) {
    return (
      <div className="pt-32 pb-24 px-6 text-center max-w-xl mx-auto min-h-screen flex flex-col items-center justify-center">
        <ShoppingBag className="w-16 h-16 text-[#C8A96B]/30 mb-6 stroke-1" />
        <h1 className="font-serif text-4xl text-[#F5F0E8] font-light mb-2">YOUR BAG IS EMPTY</h1>
        <p className="text-xs text-[#F5F0E8]/60 font-light mb-8 leading-relaxed">
          Discover our haute parfumerie collection and find your signature flacon.
        </p>
        <Link
          href="/shop"
          className="bg-[#C8A96B] hover:bg-[#D8B97B] text-[#080808] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-all shadow-lg"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="text-center max-w-xl mx-auto mb-12">
        <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96B] font-medium block">
          Shopping Selection
        </span>
        <h1 className="font-serif text-4xl md:text-5xl text-[#F5F0E8] font-light mt-1">
          YOUR SELECTIONS
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Cart Table */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-6 divide-y border border-[#C8A96B]/20">
            {cart.map((item) => (
              <div key={item.id} className="py-6 flex flex-col sm:flex-row items-center gap-6">
                <div className="relative w-24 h-28 bg-[#141414] overflow-hidden shrink-0 border border-[#F5F0E8]/5">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>

                <div className="flex-1 min-w-0 text-center sm:text-left">
                  <span className="text-[10px] uppercase tracking-widest text-[#C8A96B]">
                    {item.fragranceFamily}
                  </span>
                  <h3 className="font-serif text-xl text-[#F5F0E8] truncate">{item.name}</h3>
                  <p className="text-xs text-[#F5F0E8]/50 mt-0.5">Size: {item.size}</p>
                  <p className="font-serif text-lg text-[#C8A96B] mt-2">${item.price}</p>
                </div>

                <div className="flex items-center gap-6">
                  <div className="flex items-center border border-[#F5F0E8]/20 bg-[#121212]">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="px-3 py-1.5 text-[#F5F0E8]/70 hover:text-[#C8A96B]"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-4 text-xs font-medium text-[#F5F0E8]">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="px-3 py-1.5 text-[#F5F0E8]/70 hover:text-[#C8A96B]"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <p className="font-serif text-xl text-[#F5F0E8] font-medium w-20 text-right">
                    ${item.price * item.quantity}
                  </p>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-[#F5F0E8]/30 hover:text-red-400 p-2 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Summary */}
        <div className="glass-panel p-8 space-y-6 border border-[#C8A96B]/20 h-fit">
          <h3 className="font-serif text-2xl text-[#F5F0E8] uppercase tracking-wider">ORDER SUMMARY</h3>

          <div className="space-y-3 text-xs text-[#F5F0E8]/70 font-light border-b border-[#F5F0E8]/10 pb-6">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="text-[#F5F0E8]">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Estimated Tax (10%)</span>
              <span className="text-[#F5F0E8]">${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Complimentary Shipping</span>
              <span className="text-[#C8A96B]">{shipping === 0 ? 'FREE' : `$${shipping}`}</span>
            </div>
          </div>

          <div className="flex justify-between font-serif text-2xl text-[#F5F0E8]">
            <span>Total</span>
            <span className="text-[#C8A96B]">${total.toFixed(2)}</span>
          </div>

          <Link
            href="/checkout"
            className="w-full bg-[#C8A96B] hover:bg-[#D8B97B] text-[#080808] py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 shadow-xl"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
