'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, ShoppingBag, User, Heart, Menu, X, ShieldAlert } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import MobileMenu from './MobileMenu';

export default function Navbar() {
  const pathname = usePathname();
  const { itemCount, openCart } = useCart();
  const { user } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openSearch = () => {
    window.dispatchEvent(new CustomEvent('toggle-search'));
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#080808]/90 backdrop-blur-md py-4 border-b border-[#C8A96B]/15 shadow-xl'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Left Nav */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden text-[#F5F0E8] hover:text-[#C8A96B] transition-colors"
              aria-label="Open Menu"
            >
              <Menu className="w-6 h-6" />
            </button>

            <nav className="hidden lg:flex items-center gap-8 text-xs tracking-[0.25em] uppercase font-medium">
              <Link
                href="/shop"
                className={`transition-colors duration-300 hover:text-[#C8A96B] ${
                  pathname === '/shop' ? 'text-[#C8A96B]' : 'text-[#F5F0E8]/80'
                }`}
              >
                Collection
              </Link>
              <Link
                href="/fragrance-finder"
                className={`transition-colors duration-300 hover:text-[#C8A96B] ${
                  pathname === '/fragrance-finder' ? 'text-[#C8A96B]' : 'text-[#F5F0E8]/80'
                }`}
              >
                Scent Finder
              </Link>
              <Link
                href="/our-story"
                className={`transition-colors duration-300 hover:text-[#C8A96B] ${
                  pathname === '/our-story' ? 'text-[#C8A96B]' : 'text-[#F5F0E8]/80'
                }`}
              >
                Our Story
              </Link>
              <Link
                href="/journal"
                className={`transition-colors duration-300 hover:text-[#C8A96B] ${
                  pathname === '/journal' ? 'text-[#C8A96B]' : 'text-[#F5F0E8]/80'
                }`}
              >
                Journal
              </Link>
            </nav>
          </div>

          {/* Logo Center */}
          <div className="text-center">
            <Link href="/" className="group inline-block">
              <span className="font-serif text-2xl lg:text-3xl tracking-[0.3em] font-light gold-gradient-text uppercase block">
                ÉLÉVANE
              </span>
              <span className="block text-[9px] tracking-[0.4em] text-[#C8A96B]/60 uppercase -mt-1 group-hover:text-[#C8A96B] transition-colors">
                PARIS
              </span>
            </Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-5">
            <button
              onClick={openSearch}
              className="text-[#F5F0E8]/80 hover:text-[#C8A96B] transition-colors p-1"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              href={user ? '/account/wishlist' : '/login'}
              className="hidden sm:block text-[#F5F0E8]/80 hover:text-[#C8A96B] transition-colors p-1"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
            </Link>

            <Link
              href={user ? (user.role === 'ADMIN' ? '/admin' : '/account') : '/login'}
              className="text-[#F5F0E8]/80 hover:text-[#C8A96B] transition-colors p-1 flex items-center gap-1"
              aria-label="Account"
            >
              {user?.role === 'ADMIN' ? (
                <ShieldAlert className="w-5 h-5 text-[#C8A96B]" />
              ) : (
                <User className="w-5 h-5" />
              )}
            </Link>

            <button
              onClick={openCart}
              className="relative text-[#F5F0E8]/80 hover:text-[#C8A96B] transition-colors p-1 flex items-center gap-2 group"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5 group-hover:scale-105 transition-transform" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-[#C8A96B] text-[#080808] text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
}
