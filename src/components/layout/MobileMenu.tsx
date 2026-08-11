'use client';

import React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, Heart, User, ShieldAlert } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const { user, logout } = useAuth();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#080808]/80 backdrop-blur-sm z-50 lg:hidden"
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 bottom-0 w-4/5 max-w-sm bg-[#080808] border-r border-[#C8A96B]/20 z-50 p-8 flex flex-col justify-between lg:hidden"
          >
            <div>
              <div className="flex items-center justify-between pb-8 border-b border-[#F5F0E8]/10">
                <span className="font-serif text-2xl tracking-[0.3em] gold-gradient-text">ÉLÉVANE</span>
                <button onClick={onClose} className="text-[#F5F0E8]/70 hover:text-[#C8A96B]">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-6 text-sm tracking-[0.2em] uppercase font-light">
                <Link href="/" onClick={onClose} className="hover:text-[#C8A96B] transition-colors">
                  Home
                </Link>
                <Link href="/shop" onClick={onClose} className="hover:text-[#C8A96B] transition-colors">
                  Collection
                </Link>
                <Link href="/fragrance-finder" onClick={onClose} className="hover:text-[#C8A96B] transition-colors">
                  Fragrance Finder
                </Link>
                <Link href="/our-story" onClick={onClose} className="hover:text-[#C8A96B] transition-colors">
                  Our Story
                </Link>
                <Link href="/journal" onClick={onClose} className="hover:text-[#C8A96B] transition-colors">
                  Journal
                </Link>
                <Link href="/contact" onClick={onClose} className="hover:text-[#C8A96B] transition-colors">
                  Concierge / Contact
                </Link>
                {user?.role === 'ADMIN' && (
                  <Link href="/admin" onClick={onClose} className="text-[#C8A96B] font-medium flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4" /> Admin Portal
                  </Link>
                )}
              </nav>
            </div>

            <div className="pt-6 border-t border-[#F5F0E8]/10 flex flex-col gap-4 text-xs">
              {user ? (
                <>
                  <div className="flex items-center justify-between text-[#F5F0E8]/70">
                    <span>Signed in as <strong className="text-[#C8A96B]">{user.name || user.email}</strong></span>
                  </div>
                  <Link
                    href="/account"
                    onClick={onClose}
                    className="py-3 text-center border border-[#C8A96B]/30 hover:border-[#C8A96B] transition-colors tracking-widest uppercase"
                  >
                    My Account
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      onClose();
                    }}
                    className="text-left text-red-400 hover:underline uppercase tracking-wider"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <div className="flex flex-col gap-3">
                  <Link
                    href="/login"
                    onClick={onClose}
                    className="py-3 text-center bg-[#C8A96B] text-[#080808] font-medium tracking-widest uppercase hover:bg-[#D8B97B] transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/signup"
                    onClick={onClose}
                    className="py-3 text-center border border-[#C8A96B]/30 text-[#F5F0E8] tracking-widest uppercase hover:border-[#C8A96B] transition-colors"
                  >
                    Create Account
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
