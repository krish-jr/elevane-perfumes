import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { requireAuth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export default async function UserOrdersPage() {
  const user = await requireAuth();

  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: 'desc' },
    include: { items: { include: { product: true } } },
  });

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[#F5F0E8]/10">
        <h1 className="font-serif text-3xl text-[#F5F0E8] font-light uppercase tracking-wider">ORDER HISTORY</h1>
        <p className="text-xs text-[#F5F0E8]/60 font-light mt-1">Track and review your past ÉLÉVANE acquisitions.</p>
      </div>

      {orders.length === 0 ? (
        <div className="glass-panel p-12 text-center text-xs text-[#F5F0E8]/60 font-light space-y-4">
          <p>You have not placed any orders yet.</p>
          <Link href="/shop" className="inline-block bg-[#C8A96B] text-[#080808] px-6 py-2.5 uppercase font-medium tracking-widest">
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((ord) => (
            <div key={ord.id} className="glass-panel p-6 border border-[#C8A96B]/20 space-y-4">
              <div className="flex flex-wrap justify-between items-center pb-4 border-b border-[#F5F0E8]/10 text-xs gap-2">
                <div>
                  <span className="text-[10px] text-[#F5F0E8]/40 uppercase tracking-widest block">Order Reference</span>
                  <span className="font-serif text-lg text-[#F5F0E8]">{ord.id}</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#F5F0E8]/40 uppercase tracking-widest block">Date</span>
                  <span className="text-[#F5F0E8]">{new Date(ord.createdAt).toLocaleDateString()}</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#F5F0E8]/40 uppercase tracking-widest block">Status</span>
                  <span className="text-[#C8A96B] font-medium">{ord.status}</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#F5F0E8]/40 uppercase tracking-widest block">Total</span>
                  <span className="font-serif text-lg text-[#C8A96B] font-semibold">${ord.total.toFixed(2)}</span>
                </div>
              </div>

              <div className="divide-y divide-[#F5F0E8]/10">
                {ord.items.map((item) => (
                  <div key={item.id} className="py-3 flex items-center gap-4">
                    <div className="relative w-14 h-16 bg-[#121212] overflow-hidden shrink-0 border border-[#F5F0E8]/10">
                      <Image src={item.product.image} alt={item.product.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif text-base text-[#F5F0E8] truncate">{item.product.name}</h4>
                      <p className="text-[10px] text-[#F5F0E8]/50">Qty: {item.quantity} • {item.size}</p>
                    </div>
                    <p className="text-xs text-[#C8A96B] font-medium">${item.price * item.quantity}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
