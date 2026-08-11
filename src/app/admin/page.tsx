import React from 'react';
import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import AdminStats from '@/components/admin/AdminStats';
import { ArrowRight, Package, ShoppingCart } from 'lucide-react';

export default async function AdminDashboardPage() {
  await requireAdmin();

  const [orders, customersCount, productsCount, subscribersCount] = await Promise.all([
    prisma.order.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5,
      include: { user: { select: { name: true, email: true } }, items: true },
    }),
    prisma.user.count({ where: { role: 'CUSTOMER' } }),
    prisma.product.count(),
    prisma.newsletterSubscriber.count(),
  ]);

  const allOrders = await prisma.order.findMany();
  const totalRevenue = allOrders.reduce((sum, ord) => sum + ord.total, 0);

  return (
    <div className="space-y-10">
      <div className="flex justify-between items-center pb-6 border-b border-[#F5F0E8]/10">
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96B] font-medium block">Executive Overview</span>
          <h1 className="font-serif text-3xl md:text-4xl text-[#F5F0E8] font-light">ADMINISTRATIVE DASHBOARD</h1>
        </div>
        <Link
          href="/admin/products/new"
          className="bg-[#C8A96B] hover:bg-[#D8B97B] text-[#080808] px-6 py-3 text-xs font-semibold uppercase tracking-widest transition-all shadow-lg flex items-center gap-2"
        >
          <Package className="w-4 h-4" />
          <span>New Product</span>
        </Link>
      </div>

      {/* KPI Stats */}
      <AdminStats
        totalRevenue={totalRevenue}
        totalOrders={allOrders.length}
        totalCustomers={customersCount}
        totalProducts={productsCount}
        totalSubscribers={subscribersCount}
      />

      {/* Recent Orders Overview */}
      <div className="glass-panel p-8 space-y-6 border border-[#C8A96B]/20">
        <div className="flex justify-between items-center pb-4 border-b border-[#F5F0E8]/10">
          <h3 className="font-serif text-2xl text-[#F5F0E8] uppercase tracking-wider flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-[#C8A96B]" />
            <span>Latest Client Orders</span>
          </h3>
          <Link href="/admin/orders" className="text-xs uppercase text-[#C8A96B] hover:underline flex items-center gap-1">
            <span>View All Orders</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-light">
            <thead>
              <tr className="border-b border-[#F5F0E8]/10 text-[10px] uppercase tracking-widest text-[#C8A96B]">
                <th className="py-3 px-4">Order ID</th>
                <th className="py-3 px-4">Client</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Total</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5F0E8]/10">
              {orders.map((ord) => (
                <tr key={ord.id} className="hover:bg-[#121212] transition-colors">
                  <td className="py-4 px-4 font-serif text-sm text-[#F5F0E8]">{ord.id.slice(0, 8)}...</td>
                  <td className="py-4 px-4 text-[#F5F0E8]/80">{ord.user?.name || ord.guestEmail || 'Guest'}</td>
                  <td className="py-4 px-4 text-[#F5F0E8]/50">{new Date(ord.createdAt).toLocaleDateString()}</td>
                  <td className="py-4 px-4">
                    <span className="px-2.5 py-1 bg-[#C8A96B]/15 border border-[#C8A96B]/30 text-[10px] text-[#C8A96B] uppercase tracking-wider">
                      {ord.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-serif text-sm text-[#C8A96B]">${ord.total.toFixed(2)}</td>
                  <td className="py-4 px-4 text-right">
                    <Link href={`/admin/orders/${ord.id}`} className="text-[#C8A96B] hover:underline uppercase text-[10px] tracking-wider">
                      Manage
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
