import React from 'react';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export default async function AdminCustomersPage() {
  await requireAdmin();

  const customers = await prisma.user.findMany({
    where: { role: 'CUSTOMER' },
    orderBy: { createdAt: 'desc' },
    include: {
      orders: true,
    },
  });

  return (
    <div className="space-y-8">
      <div className="pb-6 border-b border-[#F5F0E8]/10">
        <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96B] font-medium block">Clientèle Directory</span>
        <h1 className="font-serif text-3xl text-[#F5F0E8] font-light">REGISTERED CUSTOMERS</h1>
      </div>

      <div className="glass-panel p-6 border border-[#C8A96B]/20">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-light">
            <thead>
              <tr className="border-b border-[#F5F0E8]/10 text-[10px] uppercase tracking-widest text-[#C8A96B]">
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Joined Date</th>
                <th className="py-3 px-4">Total Orders</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5F0E8]/10">
              {customers.map((c) => (
                <tr key={c.id} className="hover:bg-[#121212] transition-colors">
                  <td className="py-4 px-4 font-serif text-base text-[#F5F0E8]">{c.name || 'Anonymous Client'}</td>
                  <td className="py-4 px-4 text-[#F5F0E8]/80">{c.email}</td>
                  <td className="py-4 px-4 text-[#F5F0E8]/50">{new Date(c.createdAt).toLocaleDateString()}</td>
                  <td className="py-4 px-4 text-[#C8A96B] font-medium">{c.orders.length} orders</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
