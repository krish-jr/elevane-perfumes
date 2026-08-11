import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { CheckCircle2, Package, ArrowRight, ShieldCheck } from 'lucide-react';
import { prisma } from '@/lib/prisma';

export default async function OrderConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string }>;
}) {
  const { orderId } = await searchParams;
  if (!orderId) notFound();

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: {
      items: {
        include: { product: true },
      },
    },
  });

  if (!order) notFound();

  return (
    <div className="pt-28 pb-24 px-6 max-w-4xl mx-auto min-h-screen">
      <div className="glass-panel p-8 md:p-12 space-y-8 border border-[#C8A96B]/40 text-center shadow-2xl">
        <div className="w-16 h-16 rounded-full bg-[#C8A96B]/15 border border-[#C8A96B]/40 flex items-center justify-center text-[#C8A96B] mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96B] font-medium block">
            Order Confirmation
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-[#F5F0E8] font-light">
            THANK YOU FOR YOUR ORDER
          </h1>
          <p className="text-xs text-[#F5F0E8]/60 font-light">
            Order Reference: <strong className="text-[#C8A96B] font-normal">{order.id}</strong>
          </p>
        </div>

        <p className="text-xs md:text-sm text-[#F5F0E8]/70 font-light leading-relaxed max-w-lg mx-auto">
          Your flacons are now being carefully hand-inspected and prepared by our Parisian atelier. A confirmation receipt has been dispatched to your email.
        </p>

        {/* Order Details */}
        <div className="text-left space-y-6 pt-6 border-t border-[#F5F0E8]/10">
          <h3 className="font-serif text-xl text-[#F5F0E8] uppercase tracking-wider">ORDERED ITEMS</h3>

          <div className="divide-y divide-[#F5F0E8]/10">
            {order.items.map((item) => (
              <div key={item.id} className="py-4 flex items-center gap-4">
                <div className="relative w-16 h-20 bg-[#121212] overflow-hidden shrink-0 border border-[#F5F0E8]/10">
                  <Image src={item.product.image} alt={item.product.name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-serif text-base text-[#F5F0E8] truncate">{item.product.name}</h4>
                  <p className="text-[10px] text-[#F5F0E8]/50 uppercase tracking-widest">
                    Qty: {item.quantity} • {item.size}
                  </p>
                </div>
                <p className="font-serif text-base text-[#C8A96B]">${item.price * item.quantity}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#121212] p-4 text-xs font-light space-y-2 border border-[#F5F0E8]/10 text-[#F5F0E8]/70">
            <p><strong className="text-[#F5F0E8]">Shipping Address:</strong> {order.shippingAddress}</p>
            <p><strong className="text-[#F5F0E8]">Payment Status:</strong> <span className="text-green-400">{order.paymentStatus}</span></p>
            <p><strong className="text-[#F5F0E8]">Fulfillment Status:</strong> <span className="text-[#C8A96B]">{order.status}</span></p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/shop"
            className="w-full sm:w-auto bg-[#C8A96B] hover:bg-[#D8B97B] text-[#080808] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/account/orders"
            className="w-full sm:w-auto px-6 py-3.5 border border-[#F5F0E8]/20 hover:border-[#C8A96B] text-[#F5F0E8] text-xs font-medium uppercase tracking-widest transition-all"
          >
            View My Orders
          </Link>
        </div>
      </div>
    </div>
  );
}
