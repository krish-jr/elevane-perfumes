import React from 'react';
import Link from 'next/link';
import { requireAuth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { ShoppingBag, Heart, ArrowRight } from 'lucide-react';

export default async function AccountOverviewPage() {
  const user = await requireAuth();

  const recentOrders = await prisma.order.findMany({
    where: { userId: user.id },
    take: 3,
    orderBy: { createdAt: 'desc' },
    include: { items: { include: { product: true } } },
  });

  const wishlistCount = await prisma.wishlist.count({
    where: { userId: user.id },
  });

  return (
    <div className="space-y-8">
      {/* Welcome Card */}
      <div className="glass-panel p-8 border border-[#C8A96B]/30 space-y-2">
        <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96B] font-medium">Welcome Back</span>
        <h1 className="font-serif text-3xl md:text-4xl text-[#F5F0E8] font-light">
          {user.name || user.email}
        </h1>
        <p className="text-xs text-[#F5F0E8]/60 font-light pt-1">
          Member since {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </p>
      </div>

      {/* Quick Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-6 border border-[#F5F0E8]/10 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#F5F0E8]/50 block">Recent Orders</span>
            <span className="font-serif text-3xl text-[#C8A96B] font-medium mt-1 block">{recentOrders.length}</span>
          </div>
          <ShoppingBag className="w-8 h-8 text-[#C8A96B]/40 stroke-1" />
        </div>

        <div className="glass-panel p-6 border border-[#F5F0E8]/10 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#F5F0E8]/50 block">Saved Wishlist</span>
            <span className="font-serif text-3xl text-[#C8A96B] font-medium mt-1 block">{wishlistCount}</span>
          </div>
          <Heart className="w-8 h-8 text-[#C8A96B]/40 stroke-1" />
        </div>
      </div>

      {/* Recent Orders List */}
      <div className="glass-panel p-8 border border-[#F5F0E8]/10 space-y-6">
        <div className="flex justify-between items-center pb-4 border-b border-[#F5F0E8]/10">
          <h3 className="font-serif text-xl text-[#F5F0E8] uppercase tracking-wider">Recent Orders</h3>
          <Link href="/account/orders" className="text-xs uppercase text-[#C8A96B] hover:underline flex items-center gap-1">
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <p className="text-xs text-[#F5F0E8]/50 font-light py-4">No recent orders found.</p>
        ) : (
          <div className="divide-y divide-[#F5F0E8]/10">
            {recentOrders.map((ord) => (
              <div key={ord.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-serif text-base text-[#F5F0E8]">Ref: {ord.id.slice(0, 8)}...</h4>
                  <p className="text-[10px] text-[#F5F0E8]/50 mt-0.5">
                    {new Date(ord.createdAt).toLocaleDateString('en-US', { dateStyle: 'medium' })} • {ord.items.length} items
                  </p>
                </div>
                <div className="flex items-center gap-6">
                  <span className="px-3 py-1 bg-[#C8A96B]/15 border border-[#C8A96B]/30 text-[10px] text-[#C8A96B] uppercase tracking-wider">
                    {ord.status}
                  </span>
                  <span className="font-serif text-base text-[#C8A96B]">${ord.total.toFixed(2)}</span>
                  <Link href={`/account/orders/${ord.id}`} className="text-xs text-[#F5F0E8]/70 hover:text-[#C8A96B]">
                    Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
