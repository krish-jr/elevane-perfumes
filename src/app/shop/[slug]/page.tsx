import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Star, ShieldCheck, Heart, Sparkles, Clock, Wind } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import ProductClientDetails from '@/components/product/ProductClientDetails';
import FragrancePyramid from '@/components/product/FragrancePyramid';
import ReviewForm from '@/components/product/ReviewForm';
import ProductCard from '@/components/product/ProductCard';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product) return { title: 'Product Not Found — ÉLÉVANE' };

  return {
    title: `${product.name} — ÉLÉVANE Paris`,
    description: product.description,
    openGraph: {
      title: `${product.name} — Haute Parfumerie`,
      description: product.shortDescription,
      images: [{ url: product.image }],
    },
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      reviews: {
        include: { user: { select: { name: true, email: true } } },
        orderBy: { createdAt: 'desc' },
      },
    },
  });

  if (!product) {
    notFound();
  }

  const relatedProducts = await prisma.product.findMany({
    where: {
      NOT: { id: product.id },
      fragranceFamily: product.fragranceFamily,
    },
    take: 3,
  });

  const fallbackRelated = relatedProducts.length < 3
    ? await prisma.product.findMany({ where: { NOT: { id: product.id } }, take: 3 })
    : relatedProducts;

  const avgRating = product.reviews.length > 0
    ? (product.reviews.reduce((a, b) => a + b.rating, 0) / product.reviews.length).toFixed(1)
    : '5.0';

  return (
    <div className="pt-28 pb-24 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6 space-y-24">
        {/* Main Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Product Image & 3D Toggle Container */}
          <div className="space-y-4 sticky top-28">
            <div className="relative aspect-square w-full bg-[#101010] border border-[#C8A96B]/20 rounded-xl overflow-hidden shadow-2xl">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                className="object-cover"
              />
              <div className="absolute top-4 left-4 bg-[#C8A96B] text-[#080808] text-[9px] font-bold tracking-[0.25em] uppercase px-3 py-1">
                {product.fragranceFamily}
              </div>
            </div>
          </div>

          {/* Right: Product Details Client Logic */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex text-[#C8A96B]">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-[#C8A96B]" />
                  ))}
                </div>
                <span className="text-xs text-[#F5F0E8]/70 font-light">
                  {avgRating} ({product.reviews.length} reviews)
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl text-[#F5F0E8] font-light leading-tight">
                {product.name}
              </h1>

              <p className="font-serif text-3xl text-[#C8A96B] font-medium mt-3">
                ${product.price}
              </p>

              <p className="text-xs sm:text-sm text-[#F5F0E8]/70 font-light leading-relaxed mt-4">
                {product.description}
              </p>
            </div>

            {/* Sillage & Longevity Meters */}
            <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#F5F0E8]/10 text-xs">
              <div className="flex items-center gap-3 p-4 glass-panel">
                <Clock className="w-5 h-5 text-[#C8A96B]" />
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#F5F0E8]/50 block">Longevity</span>
                  <span className="text-[#F5F0E8] font-medium">{product.longevity}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 glass-panel">
                <Wind className="w-5 h-5 text-[#C8A96B]" />
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#F5F0E8]/50 block">Sillage</span>
                  <span className="text-[#F5F0E8] font-medium">{product.sillage}</span>
                </div>
              </div>
            </div>

            {/* Size & Add to Cart Client Component */}
            <ProductClientDetails product={product} />

            {/* Extra Artisanal Info */}
            <div className="space-y-4 text-xs font-light text-[#F5F0E8]/60 pt-4 border-t border-[#F5F0E8]/10">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C8A96B]" />
                <span>Formulated without parabens or phthalates. Cruelty-free.</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#C8A96B]" />
                <span>Includes a complimentary 2ml travel vial for discovery.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Fragrance Pyramid Section */}
        <section className="py-12 border-t border-[#F5F0E8]/10">
          <FragrancePyramid
            topNotes={product.topNotes}
            heartNotes={product.heartNotes}
            baseNotes={product.baseNotes}
          />
        </section>

        {/* Reviews Section */}
        <section className="py-12 border-t border-[#F5F0E8]/10 space-y-12">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96B] font-medium block">
                Patron Impressions
              </span>
              <h3 className="font-serif text-3xl md:text-4xl text-[#F5F0E8] mt-1">
                REVIEWS & EXPERIENCES
              </h3>
            </div>
            <div className="text-right">
              <div className="font-serif text-3xl text-[#C8A96B]">{avgRating} / 5.0</div>
              <p className="text-xs text-[#F5F0E8]/50">Based on {product.reviews.length} verified reviews</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {product.reviews.length === 0 ? (
                <div className="glass-panel p-8 text-center text-xs text-[#F5F0E8]/60 font-light">
                  Be the first patron to review {product.name}.
                </div>
              ) : (
                product.reviews.map((rev) => (
                  <div key={rev.id} className="glass-panel p-6 space-y-3 border-l-2 border-l-[#C8A96B]">
                    <div className="flex justify-between items-center">
                      <div className="flex text-[#C8A96B]">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-[#C8A96B]" />
                        ))}
                      </div>
                      <span className="text-[10px] text-[#F5F0E8]/40">
                        {new Date(rev.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </div>
                    <h4 className="font-serif text-lg text-[#F5F0E8]">{rev.title}</h4>
                    <p className="text-xs text-[#F5F0E8]/70 font-light leading-relaxed">{rev.content}</p>
                    <p className="text-[10px] text-[#C8A96B] uppercase tracking-wider">— {rev.user?.name || 'Verified Client'}</p>
                  </div>
                ))
              )}
            </div>

            <div>
              <ReviewForm productId={product.id} />
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section className="py-12 border-t border-[#F5F0E8]/10 space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96B] font-medium block">
              You May Also Admire
            </span>
            <h3 className="font-serif text-3xl text-[#F5F0E8]">COMPLEMENTARY CREATIONS</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {fallbackRelated.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
