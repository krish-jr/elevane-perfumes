import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import Hero3D from '@/components/3d/Hero3D';
import ScrollExperience from '@/components/3d/ScrollExperience';
import ProductCard from '@/components/product/ProductCard';

export const revalidate = 60; // SSR with 60s revalidation

async function getFeaturedProducts() {
  try {
    return await prisma.product.findMany({
      take: 6,
      orderBy: { isFeatured: 'desc' },
    });
  } catch (error) {
    return [];
  }
}

export default async function HomePage() {
  const products = await getFeaturedProducts();

  return (
    <div className="bg-[#080808] text-[#F5F0E8] overflow-hidden">
      {/* 1. Cinematic Hero Section */}
      <section className="relative w-full h-screen flex items-center justify-center pt-20">
        {/* Ambient Radial Lights */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-[#C8A96B]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/4 left-1/4 w-100 h-100 bg-[#3A1118]/30 rounded-full blur-[160px] pointer-events-none" />

        {/* 3D Bottle Background Layer */}
        <div className="absolute inset-0 z-10 opacity-90">
          <Hero3D scale={1.3} />
        </div>

        {/* Hero Text Overlay */}
        <div className="relative z-20 max-w-5xl mx-auto px-6 text-center space-y-6 pointer-events-none">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#C8A96B]/10 border border-[#C8A96B]/30 rounded-full text-[#C8A96B] text-xs uppercase tracking-[0.3em] font-medium pointer-events-auto">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Haute Parfumerie Paris</span>
          </div>

          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-tight gold-gradient-text uppercase leading-none">
            ÉLÉVANE
          </h1>

          <p className="font-serif text-2xl md:text-4xl text-[#F5F0E8] font-extralight tracking-widest uppercase">
            SCENT IS MEMORY.
          </p>

          <p className="text-xs md:text-sm text-[#F5F0E8]/70 font-light max-w-md mx-auto leading-relaxed">
            Luxury fragrances crafted for unforgettable moments. Experience olfactory art through rare botanicals and smoked agarwood.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 pointer-events-auto">
            <Link
              href="/shop"
              className="w-full sm:w-auto bg-[#C8A96B] hover:bg-[#D8B97B] text-[#080808] px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] transition-all flex items-center justify-center gap-3 shadow-xl"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/fragrance-finder"
              className="w-full sm:w-auto border border-[#C8A96B]/40 hover:border-[#C8A96B] glass-panel px-8 py-4 text-xs text-[#F5F0E8] uppercase tracking-[0.25em] transition-all flex items-center justify-center"
            >
              <span>Discover Your Scent</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. 5-Scene GSAP Scroll Experience */}
      <section className="relative z-30">
        <ScrollExperience />
      </section>

      {/* 3. Featured Products Collection */}
      <section className="py-28 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-[#F5F0E8]/10 pb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96B] font-medium block">
              Curated Fragrances
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#F5F0E8] mt-2 font-light">
              THE ESSENTIAL COLLECTION
            </h2>
          </div>
          <Link
            href="/shop"
            className="mt-4 md:mt-0 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#C8A96B] hover:text-[#D8B97B] transition-colors group"
          >
            <span>View All 6 Creations</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. Interactive Quiz Banner */}
      <section className="py-24 bg-[#0a0a0a] border-y border-[#C8A96B]/15 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96B] font-medium block">
              Personalized Olfactory Match
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#F5F0E8] font-light leading-tight">
              FIND YOUR SIGNATURE SCENT
            </h2>
            <p className="text-xs md:text-sm text-[#F5F0E8]/70 font-light leading-relaxed">
              Answer 3 refined questions regarding your atmosphere, botanical affinity, and aura to unlock your bespoke ÉLÉVANE recommendation.
            </p>
            <Link
              href="/fragrance-finder"
              className="inline-flex items-center gap-3 bg-[#C8A96B] hover:bg-[#D8B97B] text-[#080808] px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] transition-all shadow-lg"
            >
              <span>Begin Scent Quiz</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="relative aspect-video lg:aspect-square bg-[#121212] overflow-hidden border border-[#C8A96B]/20 rounded-xl">
            <Image
              src="/images/products/scent-finder-banner.jpg?v=2"
              alt="Fragrance Finder"
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#080808] via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* 5. Brand Heritage / Philosophy */}
      <section className="py-28 px-6 max-w-5xl mx-auto text-center space-y-8">
        <span className="text-xs uppercase tracking-[0.4em] text-[#C8A96B] font-medium block">
          ARTISANAL HERITAGE
        </span>
        <h2 className="font-serif text-3xl md:text-5xl text-[#F5F0E8] font-light leading-tight">
          "WE DO NOT DISTILL FRAGRANCES.<br />WE CAPTURE FLEETING MOMENTS OF DESIRE."
        </h2>
        <p className="text-xs md:text-sm text-[#F5F0E8]/60 font-light leading-relaxed max-w-2xl mx-auto">
          Every bottle of ÉLÉVANE is hand-poured in our Parisian atelier using aged agarwood from Cambodia, nocturnal Bulgarian roses harvested before dawn, and wild Sicilian bergamot.
        </p>
        <div>
          <Link
            href="/our-story"
            className="inline-flex items-center gap-2 border-b border-[#C8A96B] text-[#C8A96B] pb-1 text-xs uppercase tracking-widest hover:text-[#D8B97B] transition-colors"
          >
            <span>Explore Our Atelier Story</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* 6. Luxury Guarantees Banner */}
      <section className="py-16 bg-[#050505] border-t border-[#F5F0E8]/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-3 p-6 glass-panel">
            <Truck className="w-6 h-6 text-[#C8A96B] mx-auto" />
            <h4 className="font-serif text-lg text-[#F5F0E8] uppercase tracking-wider">Complimentary Express Shipping</h4>
            <p className="text-xs text-[#F5F0E8]/50 font-light">Worldwide insured courier delivery on all orders over $200.</p>
          </div>
          <div className="space-y-3 p-6 glass-panel">
            <ShieldCheck className="w-6 h-6 text-[#C8A96B] mx-auto" />
            <h4 className="font-serif text-lg text-[#F5F0E8] uppercase tracking-wider">Artisanal Authenticity</h4>
            <p className="text-xs text-[#F5F0E8]/50 font-light">Each flacon is individually numbered and certified by master perfumers.</p>
          </div>
          <div className="space-y-3 p-6 glass-panel">
            <RefreshCw className="w-6 h-6 text-[#C8A96B] mx-auto" />
            <h4 className="font-serif text-lg text-[#F5F0E8] uppercase tracking-wider">Discovery Sample Guarantee</h4>
            <p className="text-xs text-[#F5F0E8]/50 font-light">Every 100ml flacon includes a complimentary 2ml sample to test first.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
