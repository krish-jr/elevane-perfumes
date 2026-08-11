'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Heart, User, MapPin, LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function AccountSidebar() {
  const pathname = usePathname();
  const { logout, user } = useAuth();

  const links = [
    { href: '/account', label: 'Overview', icon: User },
    { href: '/account/orders', label: 'Orders', icon: ShoppingBag },
    { href: '/account/wishlist', label: 'Wishlist', icon: Heart },
    { href: '/account/profile', label: 'Profile', icon: User },
    { href: '/account/addresses', label: 'Addresses', icon: MapPin },
  ];

  return (
    <aside className="w-full lg:w-64 glass-panel p-6 border border-[#C8A96B]/20 space-y-6 h-fit shrink-0">
      <div className="pb-4 border-b border-[#F5F0E8]/10">
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#C8A96B]">Private Salon</span>
        <h3 className="font-serif text-xl text-[#F5F0E8] truncate">{user?.name || user?.email}</h3>
      </div>

      <nav className="space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-widest transition-all ${
                isActive
                  ? 'border-l-2 border-l-[#C8A96B] bg-[#C8A96B]/15 text-[#C8A96B] font-semibold'
                  : 'text-[#F5F0E8]/70 hover:text-[#C8A96B] hover:bg-[#121212]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="pt-4 border-t border-[#F5F0E8]/10">
        <button
          onClick={logout}
          className="flex items-center gap-3 w-full text-left px-4 py-2 text-xs uppercase tracking-widest text-red-400 hover:underline transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
