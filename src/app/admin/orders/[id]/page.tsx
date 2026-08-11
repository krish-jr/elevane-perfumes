import React from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import AdminOrderStatusUpdater from '@/components/admin/AdminOrderStatusUpdater';

export default async function AdminOrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;

  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      user: { select: { name: true, email: true } },
      items: { include: { product: true } },
    },
  });

  if (!order) notFound();

  return (
    <div className="glass-panel p-8 space-y-8 border border-[#C8A96B]/30 max-w-4xl">
      <div className="pb-6 border-b border-[#F5F0E8]/10 flex justify-between items-start">
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96B]">Order Management</span>
          <h1 className="font-serif text-3xl text-[#F5F0E8] font-light mt-1">ID: {order.id}</h1>
          <p className="text-xs text-[#F5F0E8]/50 mt-1">
            Client: {order.user?.name || order.user?.email || order.guestEmail}
          </p>
        </div>

        {/* Status Updater Client Dropdown */}
        <AdminOrderStatusUpdater orderId={order.id} currentStatus={order.status} currentPayment={order.paymentStatus} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-light text-[#F5F0E8]/70">
        <div className="bg-[#121212] p-4 border border-[#F5F0E8]/10 space-y-1">
          <strong className="text-[#F5F0E8] block uppercase tracking-wider mb-2 font-normal">Shipping Destination</strong>
          <p>{order.shippingAddress}</p>
        </div>

        <div className="bg-[#121212] p-4 border border-[#F5F0E8]/10 space-y-1">
          <strong className="text-[#F5F0E8] block uppercase tracking-wider mb-2 font-normal">Payment Details</strong>
          <p>Method: {order.paymentMethod}</p>
          <p>Status: <span className="text-green-400 font-semibold">{order.paymentStatus}</span></p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-serif text-xl text-[#F5F0E8] uppercase tracking-wider">Ordered Products</h3>
        <div className="divide-y divide-[#F5F0E8]/10">
          {order.items.map((item) => (
            <div key={item.id} className="py-4 flex items-center gap-4">
              <div className="relative w-16 h-20 bg-[#121212] overflow-hidden shrink-0 border border-[#F5F0E8]/10">
                <Image src={item.product.image} alt={item.product.name} fill className="object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-serif text-base text-[#F5F0E8] truncate">{item.product.name}</h4>
                <p className="text-[10px] text-[#F5F0E8]/50">Size: {item.size} • Qty: {item.quantity}</p>
              </div>
              <p className="font-serif text-base text-[#C8A96B]">${item.price * item.quantity}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
