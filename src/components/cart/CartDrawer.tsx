'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartDrawer() {
  const { cart, isOpen, closeCart, updateQuantity, removeItem, subtotal, tax, shipping, total } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-[#080808]/80 backdrop-blur-md z-50"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[#0a0a0a] border-l border-[#C8A96B]/20 z-50 flex flex-col justify-between shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#F5F0E8]/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-[#C8A96B]" />
                <h3 className="font-serif text-xl tracking-wider text-[#F5F0E8] uppercase">Shopping Bag</h3>
              </div>
              <button
                onClick={closeCart}
                className="text-[#F5F0E8]/50 hover:text-[#C8A96B] transition-colors p-1"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 divide-y divide-[#F5F0E8]/10">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-12 h-12 text-[#C8A96B]/30 mb-4 stroke-1" />
                  <p className="font-serif text-xl text-[#F5F0E8]/60 mb-2">Your bag is currently empty</p>
                  <p className="text-xs text-[#F5F0E8]/40 mb-6 max-w-xs leading-relaxed">
                    Explore our haute parfumerie collection to find your signature fragrance.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="px-6 py-3 border border-[#C8A96B] text-[#C8A96B] hover:bg-[#C8A96B] hover:text-[#080808] text-xs font-medium uppercase tracking-widest transition-all"
                  >
                    Explore Perfumes
                  </Link>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="py-5 flex gap-4">
                    <div className="relative w-20 h-24 bg-[#141414] overflow-hidden shrink-0 border border-[#F5F0E8]/5">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="font-serif text-base text-[#F5F0E8] truncate">{item.name}</h4>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-[#F5F0E8]/30 hover:text-red-400 transition-colors p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <span className="text-[10px] tracking-widest text-[#C8A96B] uppercase block">
                          Size: {item.size}
                        </span>
                      </div>

                      <div className="flex justify-between items-end mt-3">
                        <div className="flex items-center border border-[#F5F0E8]/20 bg-[#121212]">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="px-2 py-1 text-[#F5F0E8]/70 hover:text-[#C8A96B]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-xs text-[#F5F0E8] font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="px-2 py-1 text-[#F5F0E8]/70 hover:text-[#C8A96B]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <p className="font-medium text-[#C8A96B] text-sm">${item.price * item.quantity}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-[#F5F0E8]/10 bg-[#080808]/90 space-y-4">
                <div className="space-y-2 text-xs text-[#F5F0E8]/70 font-light">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-[#F5F0E8]">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Tax (10%)</span>
                    <span className="text-[#F5F0E8]">${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Complimentary Express Shipping</span>
                    <span className="text-[#C8A96B]">{shipping === 0 ? 'FREE' : `$${shipping}`}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[#F5F0E8]/10 font-serif text-lg text-[#F5F0E8]">
                    <span>Total</span>
                    <span className="text-[#C8A96B] font-semibold">${total.toFixed(2)}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="w-full bg-[#C8A96B] hover:bg-[#D8B97B] text-[#080808] py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 shadow-lg"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
