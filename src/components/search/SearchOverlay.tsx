'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight, Loader2 } from 'lucide-react';
import { Product } from '@/lib/types';

export default function SearchOverlay() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleToggle = () => setIsOpen((prev) => !prev);
    window.addEventListener('toggle-search', handleToggle);
    return () => window.removeEventListener('toggle-search', handleToggle);
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/products?search=${encodeURIComponent(query)}`);
        const data = await res.json();
        setResults(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-[#080808]/95 backdrop-blur-xl z-50 p-6 flex flex-col items-center overflow-y-auto"
        >
          <div className="w-full max-w-4xl flex items-center justify-between pt-4 pb-8 border-b border-[#C8A96B]/20">
            <span className="font-serif text-2xl tracking-[0.3em] gold-gradient-text">ÉLÉVANE</span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#F5F0E8]/70 hover:text-[#C8A96B] transition-colors p-2"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="w-full max-w-3xl mt-12 mb-8 relative">
            <div className="relative flex items-center">
              <Search className="absolute left-0 w-6 h-6 text-[#C8A96B]" />
              <input
                type="text"
                autoFocus
                placeholder="Search perfumes, notes, or fragrance families..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="input-search-overlay font-serif text-xl md:text-2xl"
              />
              {loading && <Loader2 className="absolute right-0 w-6 h-6 text-[#C8A96B] animate-spin" />}
            </div>

            {/* Quick suggestions */}
            {!query && (
              <div className="mt-6 flex flex-wrap gap-2 text-xs uppercase tracking-widest text-[#F5F0E8]/50">
                <span>Popular:</span>
                <button onClick={() => setQuery('Oud')} className="hover:text-[#C8A96B] transition-colors">
                  Oud
                </button>
                <span>•</span>
                <button onClick={() => setQuery('Rose')} className="hover:text-[#C8A96B] transition-colors">
                  Rose
                </button>
                <span>•</span>
                <button onClick={() => setQuery('Woody')} className="hover:text-[#C8A96B] transition-colors">
                  Woody
                </button>
                <span>•</span>
                <button onClick={() => setQuery('Amber')} className="hover:text-[#C8A96B] transition-colors">
                  Amber
                </button>
              </div>
            )}
          </div>

          {/* Results section */}
          <div className="w-full max-w-3xl flex-1 pb-12">
            {query.trim() && !loading && results.length === 0 && (
              <div className="text-center py-16">
                <p className="font-serif text-xl text-[#F5F0E8]/60 mb-2">No fragrances found matching "{query}"</p>
                <p className="text-xs text-[#F5F0E8]/40 tracking-wider">Try searching for notes like Bergamot, Oud, Jasmine, or Amber.</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {results.map((product) => (
                <Link
                  key={product.id}
                  href={`/shop/${product.slug}`}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-4 p-4 glass-card hover:border-[#C8A96B]/40 transition-all group"
                >
                  <div className="relative w-20 h-24 bg-[#121212] overflow-hidden shrink-0">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] uppercase tracking-widest text-[#C8A96B]">
                      {product.fragranceFamily}
                    </span>
                    <h4 className="font-serif text-lg text-[#F5F0E8] truncate group-hover:text-[#C8A96B] transition-colors">
                      {product.name}
                    </h4>
                    <p className="text-xs text-[#F5F0E8]/60 line-clamp-1 mt-1 font-light">
                      {product.topNotes}
                    </p>
                    <p className="text-sm font-medium text-[#C8A96B] mt-2">${product.price}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#F5F0E8]/30 group-hover:text-[#C8A96B] group-hover:translate-x-1 transition-all" />
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
