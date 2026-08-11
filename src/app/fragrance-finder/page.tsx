import React from 'react';
import { prisma } from '@/lib/prisma';
import FragranceFinder from '@/components/quiz/FragranceFinder';

export const metadata = {
  title: 'Fragrance Finder — ÉLÉVANE Paris',
  description: 'Discover your signature fragrance through our interactive scent finder quiz.',
};

export default async function FragranceFinderPage() {
  const products = await prisma.product.findMany();

  return (
    <div className="pt-28 pb-24 bg-[#080808] min-h-screen">
      <FragranceFinder products={products} />
    </div>
  );
}
