import React from 'react';
import Link from 'next/link';
import { requireAuth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import ProductCard from '@/components/product/ProductCard';

export default async function WishlistPage() {
  const user = await requireAuth();

  const wishlist = await prisma.wishlist.findMany({
    where: { userId: user.id },
    include: { product: true },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[#F5F0E8]/10">
        <h1 className="font-serif text-3xl text-[#F5F0E8] font-light uppercase tracking-wider">SAVED WISHLIST</h1>
        <p className="text-xs text-[#F5F0E8]/60 font-light mt-1">Your curated collection of admired fragrances.</p>
      </div>

      {wishlist.length === 0 ? (
        <div className="glass-panel p-12 text-center text-xs text-[#F5F0E8]/60 font-light space-y-4">
          <p>Your wishlist is currently empty.</p>
          <Link href="/shop" className="inline-block bg-[#C8A96B] text-[#080808] px-6 py-2.5 uppercase font-medium tracking-widest">
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {wishlist.map((item) => (
            <ProductCard key={item.id} product={item.product} />
          ))}
        </div>
      )}
    </div>
  );
}
