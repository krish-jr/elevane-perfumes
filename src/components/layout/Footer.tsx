'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Globe, Share2, Sparkles } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        showToast(data.message || 'Subscribed successfully');
        setEmail('');
      } else {
        showToast(data.error || 'Failed to subscribe', 'error');
      }
    } catch {
      showToast('An error occurred. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-[#050505] border-t border-[#C8A96B]/15 pt-20 pb-12 text-[#F5F0E8]/70">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-[#F5F0E8]/10">
        {/* Column 1: Brand */}
        <div className="lg:col-span-2 space-y-6">
          <Link href="/" className="inline-block">
            <span className="font-serif text-3xl tracking-[0.3em] font-light gold-gradient-text uppercase block">
              ÉLÉVANE
            </span>
            <span className="block text-[9px] tracking-[0.4em] text-[#C8A96B]/60 uppercase mt-1">
              PARIS • HAUTE PARFUMERIE
            </span>
          </Link>
          <p className="text-sm font-light leading-relaxed max-w-sm text-[#F5F0E8]/60">
            Crafting timeless liquid memories through rare botanicals, opulent agarwood, and century-old French perfumery heritage.
          </p>

          {/* Newsletter Form */}
          <div className="pt-2">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#C8A96B] font-medium mb-3">
              Join The House
            </h4>
            <form onSubmit={handleSubscribe} className="flex items-center gap-2 max-w-md">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full input-footer px-4 py-2.5 text-xs rounded-none"
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-[#C8A96B] hover:bg-[#D8B97B] text-[#080808] px-5 py-2.5 text-xs font-medium uppercase tracking-wider transition-colors flex items-center gap-2 shrink-0 disabled:opacity-50"
              >
                <span>{loading ? 'Joining...' : 'Subscribe'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Column 2: Navigation */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-[0.25em] text-[#F5F0E8] font-medium">Collection</h4>
          <ul className="space-y-2.5 text-xs tracking-wider font-light">
            <li><Link href="/shop" className="hover:text-[#C8A96B] transition-colors">All Perfumes</Link></li>
            <li><Link href="/shop?family=Woody" className="hover:text-[#C8A96B] transition-colors">Woody & Amber</Link></li>
            <li><Link href="/shop?family=Floral" className="hover:text-[#C8A96B] transition-colors">Floral & Oriental</Link></li>
            <li><Link href="/shop?family=Citrus" className="hover:text-[#C8A96B] transition-colors">Fresh & Citrus</Link></li>
            <li><Link href="/fragrance-finder" className="hover:text-[#C8A96B] transition-colors">Fragrance Finder</Link></li>
          </ul>
        </div>

        {/* Column 3: The House */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-[0.25em] text-[#F5F0E8] font-medium">The House</h4>
          <ul className="space-y-2.5 text-xs tracking-wider font-light">
            <li><Link href="/our-story" className="hover:text-[#C8A96B] transition-colors">Our Story</Link></li>
            <li><Link href="/our-story#craft" className="hover:text-[#C8A96B] transition-colors">Artisanal Craft</Link></li>
            <li><Link href="/journal" className="hover:text-[#C8A96B] transition-colors">Editorial Journal</Link></li>
            <li><Link href="/contact" className="hover:text-[#C8A96B] transition-colors">Concierge</Link></li>
          </ul>
        </div>

        {/* Column 4: Client Services */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-[0.25em] text-[#F5F0E8] font-medium">Services</h4>
          <ul className="space-y-2.5 text-xs tracking-wider font-light">
            <li><Link href="/contact" className="hover:text-[#C8A96B] transition-colors">Shipping & Returns</Link></li>
            <li><Link href="/contact" className="hover:text-[#C8A96B] transition-colors">Bespoke Gifting</Link></li>
            <li><Link href="/contact" className="hover:text-[#C8A96B] transition-colors">FAQ</Link></li>
            <li><Link href="/contact" className="hover:text-[#C8A96B] transition-colors">Privacy & Terms</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#F5F0E8]/40 tracking-wider font-light gap-4">
        <p>© {new Date().getFullYear()} ÉLÉVANE PARFUMS. ALL RIGHTS RESERVED.</p>
        <div className="flex items-center gap-6">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#C8A96B] transition-colors flex items-center gap-1">
            <Globe className="w-3.5 h-3.5" /> <span>PARIS</span>
          </a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-[#C8A96B] transition-colors flex items-center gap-1">
            <Share2 className="w-3.5 h-3.5" /> <span>SOCIAL</span>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-[#C8A96B] transition-colors flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> <span>ATELIER</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
