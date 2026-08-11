import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import { ToastProvider } from '@/context/ToastContext';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import SearchOverlay from '@/components/search/SearchOverlay';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ÉLÉVANE — Haute Parfumerie & Luxury Fragrances',
  description: 'Discover ÉLÉVANE, a luxury French perfume house crafting sensory memories through rare botanicals and opulent artisanal fragrances.',
  keywords: ['luxury perfume', 'niche fragrance', 'haute parfumerie', 'ÉLÉVANE', 'oud', 'rose nocturne', 'fragrance finder'],
  openGraph: {
    title: 'ÉLÉVANE — Haute Parfumerie',
    description: 'Scent is Memory. Explore our 3D immersive luxury fragrance collection.',
    url: 'https://elevane.com',
    siteName: 'ÉLÉVANE',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ÉLÉVANE — Luxury Fragrances',
    description: 'Scent is Memory.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="bg-[#080808] text-[#F5F0E8] antialiased selection:bg-[#C8A96B] selection:text-[#080808]">
        <ToastProvider>
          <AuthProvider>
            <CartProvider>
              <div className="flex flex-col min-h-screen relative">
                <Navbar />
                <main className="grow font-sans">{children}</main>
                <Footer />
                <CartDrawer />
                <SearchOverlay />
              </div>
            </CartProvider>
          </AuthProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
