'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SlidersHorizontal, Search, RotateCcw } from 'lucide-react';
import ProductCard from '@/components/product/ProductCard';
import ProductQuickView from '@/components/product/ProductQuickView';
import { Product } from '@/lib/types';

function ShopContent() {
  const searchParams = useSearchParams();
  const familyQuery = searchParams.get('family') || 'all';

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFamily, setSelectedFamily] = useState(familyQuery);
  const [priceLimit, setPriceLimit] = useState<number>(300);
  const [sortOption, setSortOption] = useState<string>('featured');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetchProducts();
  }, [selectedFamily, priceLimit, sortOption, searchQuery]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedFamily !== 'all') params.set('family', selectedFamily);
      if (priceLimit < 300) params.set('maxPrice', priceLimit.toString());
      if (sortOption) params.set('sort', sortOption);
      if (searchQuery) params.set('search', searchQuery);

      const res = await fetch(`/api/products?${params.toString()}`);
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const families = ['all', 'Woody', 'Floral', 'Oriental', 'Citrus', 'Amber', 'Spicy'];

  return (
    <div className="pt-28 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96B] font-medium block">
          Haute Parfumerie Catalog
        </span>
        <h1 className="font-serif text-4xl md:text-6xl text-[#F5F0E8] font-light">
          THE COMPLETE COLLECTION
        </h1>
        <p className="text-xs md:text-sm text-[#F5F0E8]/60 font-light leading-relaxed">
          Discover our six artisanal flacons. Each perfume is formulated with rare botanical extracts and hand-poured in Grasse, France.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        {/* Sidebar Filters */}
        <aside className="space-y-8 glass-panel p-6 rounded-xl border border-[#C8A96B]/20 h-fit">
          <div className="flex items-center justify-between pb-4 border-b border-[#F5F0E8]/10">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#C8A96B] font-semibold">
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filter Catalog</span>
            </div>
            <button
              onClick={() => {
                setSelectedFamily('all');
                setPriceLimit(300);
                setSortOption('featured');
                setSearchQuery('');
              }}
              className="text-[10px] uppercase text-[#F5F0E8]/40 hover:text-[#C8A96B] transition-colors flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          {/* Search Input */}
          <div>
            <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">Search</label>
            <div className="relative flex items-center">
              <input
                type="text"
                placeholder="Notes or name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full input-luxury px-3 py-2 text-xs"
              />
              <Search className="absolute right-3 w-4 h-4 text-[#F5F0E8]/40" />
            </div>
          </div>

          {/* Fragrance Family */}
          <div>
            <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-3 font-medium">Fragrance Family</label>
            <div className="space-y-2">
              {families.map((fam) => (
                <button
                  key={fam}
                  onClick={() => setSelectedFamily(fam)}
                  className={`w-full text-left px-3 py-2 text-xs uppercase tracking-wider transition-all border ${
                    selectedFamily === fam
                      ? 'border-[#C8A96B] bg-[#C8A96B]/15 text-[#C8A96B] font-semibold'
                      : 'border-transparent text-[#F5F0E8]/70 hover:text-[#F5F0E8]'
                  }`}
                >
                  {fam === 'all' ? 'All Families' : fam}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div>
            <div className="flex justify-between items-center text-xs uppercase tracking-widest text-[#F5F0E8]/70 mb-2 font-medium">
              <span>Max Price</span>
              <span className="text-[#C8A96B] font-semibold">${priceLimit}</span>
            </div>
            <input
              type="range"
              min="150"
              max="300"
              step="5"
              value={priceLimit}
              onChange={(e) => setPriceLimit(parseFloat(e.target.value))}
              className="w-full accent-[#C8A96B] bg-[#121212]"
            />
          </div>

          {/* Sort By */}
          <div>
            <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">Sort By</label>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="w-full input-luxury px-3 py-2 text-xs"
            >
              <option value="featured">Featured First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Alphabetical</option>
            </select>
          </div>
        </aside>

        {/* Main Product Grid */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="bg-[#121212] aspect-3/4 animate-pulse border border-[#F5F0E8]/5" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-24 glass-panel">
              <p className="font-serif text-2xl text-[#F5F0E8]/60 mb-2">No perfumes found</p>
              <p className="text-xs text-[#F5F0E8]/40">Try adjusting your filters or search terms.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={(p) => setQuickViewProduct(p)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick View Modal */}
      <ProductQuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#080808]" />}>
      <ShopContent />
    </Suspense>
  );
}
