import React from 'react';
import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export default async function AdminOrdersPage() {
  await requireAdmin();

  const orders = await prisma.order.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      user: { select: { name: true, email: true } },
      items: { include: { product: true } },
    },
  });

  return (
    <div className="space-y-8">
      <div className="pb-6 border-b border-[#F5F0E8]/10">
        <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96B] font-medium block">Fulfillment Center</span>
        <h1 className="font-serif text-3xl text-[#F5F0E8] font-light">ALL CLIENT ORDERS</h1>
      </div>

      <div className="glass-panel p-6 border border-[#C8A96B]/20">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-light">
            <thead>
              <tr className="border-b border-[#F5F0E8]/10 text-[10px] uppercase tracking-widest text-[#C8A96B]">
                <th className="py-3 px-4">Order ID</th>
                <th className="py-3 px-4">Client Email</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Fulfillment Status</th>
                <th className="py-3 px-4">Payment</th>
                <th className="py-3 px-4">Total</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5F0E8]/10">
              {orders.map((ord) => (
                <tr key={ord.id} className="hover:bg-[#121212] transition-colors">
                  <td className="py-4 px-4 font-serif text-sm text-[#F5F0E8]">{ord.id}</td>
                  <td className="py-4 px-4 text-[#F5F0E8]/80">{ord.user?.email || ord.guestEmail}</td>
                  <td className="py-4 px-4 text-[#F5F0E8]/50">{new Date(ord.createdAt).toLocaleDateString()}</td>
                  <td className="py-4 px-4">
                    <span className="px-2.5 py-1 bg-[#C8A96B]/15 border border-[#C8A96B]/30 text-[10px] text-[#C8A96B] uppercase tracking-wider">
                      {ord.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-green-400 font-medium">{ord.paymentStatus}</td>
                  <td className="py-4 px-4 font-serif text-sm text-[#C8A96B]">${ord.total.toFixed(2)}</td>
                  <td className="py-4 px-4 text-right">
                    <Link href={`/admin/orders/${ord.id}`} className="text-[#C8A96B] hover:underline uppercase text-[10px] tracking-wider">
                      Manage Order
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
