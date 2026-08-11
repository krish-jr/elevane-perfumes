import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Feather, Compass, Gem } from 'lucide-react';

export const metadata = {
  title: 'Our Story — ÉLÉVANE Paris',
  description: 'The philosophy, craftsmanship, and botanical sourcing behind ÉLÉVANE Haute Parfumerie.',
};

export default function OurStoryPage() {
  return (
    <div className="pt-28 pb-24 bg-[#080808] text-[#F5F0E8]">
      {/* Hero Header */}
      <section className="max-w-5xl mx-auto px-6 text-center space-y-6 pb-20 border-b border-[#F5F0E8]/10">
        <span className="text-xs uppercase tracking-[0.4em] text-[#C8A96B] font-medium block">
          L’ATELIER ÉLÉVANE
        </span>
        <h1 className="font-serif text-5xl sm:text-7xl font-light tracking-wide text-[#F5F0E8] leading-tight">
          CRAFTING LIQUID MEMORIES
        </h1>
        <p className="text-xs md:text-sm text-[#F5F0E8]/70 font-light max-w-2xl mx-auto leading-relaxed">
          Founded in Grasse, France, ÉLÉVANE unites century-old French distillation traditions with contemporary minimalist luxury.
        </p>
      </section>

      {/* Section 1: The House */}
      <section className="py-24 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96B] font-medium block">
            01 • THE HOUSE
          </span>
          <h2 className="font-serif text-4xl text-[#F5F0E8] font-light">
            AN ODE TO UNFORGETTABLE MOMENTS
          </h2>
          <p className="text-xs md:text-sm text-[#F5F0E8]/70 font-light leading-relaxed">
            Memory is inextricably bound to scent. A single lingering whiff of smoked agarwood or nocturnal Bulgarian rose can instantly resurrect forgotten candlelit evenings, distant travels, and intense emotional bonds.
          </p>
          <p className="text-xs md:text-sm text-[#F5F0E8]/70 font-light leading-relaxed">
            At ÉLÉVANE, we do not follow commercial mass-production trends. We formulate each flacon as a piece of sensory art, allowing formulas to macerate for up to eight months in dark oak casks.
          </p>
        </div>

        <div className="relative aspect-4/5 bg-[#121212] rounded-xl overflow-hidden border border-[#C8A96B]/30 shadow-2xl">
          <Image
            src="/images/products/our-story-flacon.jpg"
            alt="The Atelier House"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Section 2: Three Pillars */}
      <section className="py-20 bg-[#050505] border-y border-[#C8A96B]/15">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-panel p-8 space-y-4 border-t-2 border-t-[#C8A96B]">
            <Feather className="w-6 h-6 text-[#C8A96B]" />
            <h3 className="font-serif text-2xl text-[#F5F0E8]">Artisanal Precision</h3>
            <p className="text-xs text-[#F5F0E8]/60 font-light leading-relaxed">
              Every drop is blended by master perfumers in Grasse using non-filtered botanical extractions for pristine purity.
            </p>
          </div>

          <div className="glass-panel p-8 space-y-4 border-t-2 border-t-[#C8A96B]">
            <Compass className="w-6 h-6 text-[#C8A96B]" />
            <h3 className="font-serif text-2xl text-[#F5F0E8]">Ethical Sourcing</h3>
            <p className="text-xs text-[#F5F0E8]/60 font-light leading-relaxed">
              We directly partner with sustainable family farms in Madagascar, Morocco, Bulgaria, and Calabria to source rare harvests.
            </p>
          </div>

          <div className="glass-panel p-8 space-y-4 border-t-2 border-t-[#C8A96B]">
            <Gem className="w-6 h-6 text-[#C8A96B]" />
            <h3 className="font-serif text-2xl text-[#F5F0E8]">Heavyweight Crystal</h3>
            <p className="text-xs text-[#F5F0E8]/60 font-light leading-relaxed">
              Flacons are crafted from weighted French crystal glass topped with hand-finished metallic gold caps.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Call to Action */}
      <section className="py-24 max-w-4xl mx-auto px-6 text-center space-y-6">
        <h2 className="font-serif text-4xl text-[#F5F0E8] font-light">BEGIN YOUR OLFACTORY JOURNEY</h2>
        <p className="text-xs md:text-sm text-[#F5F0E8]/60 font-light leading-relaxed">
          Explore our six signature fragrances or consult our Scent Concierge.
        </p>
        <div className="pt-2">
          <Link
            href="/shop"
            className="inline-flex items-center gap-3 bg-[#C8A96B] hover:bg-[#D8B97B] text-[#080808] px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] transition-all shadow-xl"
          >
            <span>Explore The Collection</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
