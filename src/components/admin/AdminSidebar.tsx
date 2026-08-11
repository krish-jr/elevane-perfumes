'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Package, ShoppingCart, Users, MessageSquare, Mail, Home } from 'lucide-react';

export default function AdminSidebar() {
  const pathname = usePathname();

  const links = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/products', label: 'Products', icon: Package },
    { href: '/admin/orders', label: 'Orders', icon: ShoppingCart },
    { href: '/admin/customers', label: 'Customers', icon: Users },
    { href: '/admin/reviews', label: 'Reviews', icon: MessageSquare },
    { href: '/admin/newsletter', label: 'Newsletter', icon: Mail },
  ];

  return (
    <aside className="w-64 bg-[#0a0a0a] border-r border-[#C8A96B]/20 min-h-screen p-6 flex flex-col justify-between shrink-0">
      <div>
        <div className="pb-8 border-b border-[#F5F0E8]/10 mb-8">
          <Link href="/admin" className="block">
            <span className="font-serif text-2xl tracking-[0.3em] gold-gradient-text">ÉLÉVANE</span>
            <span className="block text-[9px] tracking-[0.3em] text-[#C8A96B] uppercase mt-1">
              ADMIN PORTAL
            </span>
          </Link>
        </div>

        <nav className="space-y-2">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-wider transition-all rounded-none ${
                  isActive
                    ? 'bg-[#C8A96B] text-[#080808] font-semibold shadow-md'
                    : 'text-[#F5F0E8]/70 hover:text-[#C8A96B] hover:bg-[#121212]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="pt-6 border-t border-[#F5F0E8]/10">
        <Link
          href="/"
          className="flex items-center gap-2 text-xs text-[#F5F0E8]/50 hover:text-[#C8A96B] uppercase tracking-wider transition-colors"
        >
          <Home className="w-4 h-4" />
          <span>Exit to Main Site</span>
        </Link>
      </div>
    </aside>
  );
}
