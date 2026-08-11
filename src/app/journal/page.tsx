import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Journal — ÉLÉVANE Paris',
  description: 'Editorial essays on perfumery culture, rare botanicals, and sensory lifestyle.',
};

export default function JournalPage() {
  const articles = [
    {
      id: 1,
      title: 'The Sacred Harvest of Bulgarian Damask Roses at Dawn',
      category: 'BOTANICAL SOURCING',
      date: 'AUGUST 2026',
      readTime: '5 MIN READ',
      excerpt: 'Why harvesting rose petals before sunrise preserves fragile aromatic essential oils.',
      image: '/images/products/journal-rose.jpg',
    },
    {
      id: 2,
      title: 'Smoked Oud: The Black Gold of High Perfumery',
      category: 'INGREDIENT SPOTLIGHT',
      date: 'JULY 2026',
      readTime: '7 MIN READ',
      excerpt: 'Tracing the centuries-old history of agarwood resin across Cambodian forests.',
      image: '/images/products/journal-oud.jpg',
    },
    {
      id: 3,
      title: 'How to Layer Fragrance for Intoxicating Sillage',
      category: 'PERFUMERY GUIDE',
      date: 'JUNE 2026',
      readTime: '4 MIN READ',
      excerpt: 'Master perfumer secrets to prolonging fragrance longevity on pulse points.',
      image: '/images/products/journal-layering.jpg',
    },
  ];

  return (
    <div className="pt-28 pb-24 bg-[#080808] text-[#F5F0E8]">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96B] font-medium block">
            The ÉLÉVANE Journal
          </span>
          <h1 className="font-serif text-4xl md:text-6xl text-[#F5F0E8] font-light">
            CULTURE & ESSAYS
          </h1>
          <p className="text-xs md:text-sm text-[#F5F0E8]/60 font-light leading-relaxed">
            Explorations into rare ingredients, olfactory art history, and fragrance rituals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((art) => (
            <article key={art.id} className="glass-panel group overflow-hidden border border-[#C8A96B]/20 flex flex-col justify-between">
              <div>
                <div className="relative aspect-16/10 bg-[#121212] overflow-hidden">
                  <Image
                    src={art.image}
                    alt={art.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex justify-between items-center text-[10px] text-[#C8A96B] uppercase tracking-widest font-medium">
                    <span>{art.category}</span>
                    <span className="text-[#F5F0E8]/40">{art.readTime}</span>
                  </div>

                  <h3 className="font-serif text-xl text-[#F5F0E8] group-hover:text-[#C8A96B] transition-colors leading-snug">
                    {art.title}
                  </h3>

                  <p className="text-xs text-[#F5F0E8]/60 font-light leading-relaxed">
                    {art.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link
                  href="#"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#C8A96B] hover:text-[#D8B97B] group-hover:translate-x-1 transition-all"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
