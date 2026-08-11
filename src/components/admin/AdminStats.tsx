'use client';

import React from 'react';
import { DollarSign, ShoppingCart, Users, Package, Mail } from 'lucide-react';

interface AdminStatsProps {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  totalProducts: number;
  totalSubscribers: number;
}

export default function AdminStats({
  totalRevenue,
  totalOrders,
  totalCustomers,
  totalProducts,
  totalSubscribers,
}: AdminStatsProps) {
  const stats = [
    { title: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}`, icon: DollarSign },
    { title: 'Orders', value: totalOrders.toString(), icon: ShoppingCart },
    { title: 'Customers', value: totalCustomers.toString(), icon: Users },
    { title: 'Products', value: totalProducts.toString(), icon: Package },
    { title: 'Subscribers', value: totalSubscribers.toString(), icon: Mail },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <div
            key={i}
            className="glass-panel p-6 border border-[#C8A96B]/20 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-[#C8A96B] mb-4">
              <span className="text-[10px] uppercase tracking-widest text-[#F5F0E8]/60 font-medium">
                {stat.title}
              </span>
              <Icon className="w-5 h-5" />
            </div>
            <p className="font-serif text-3xl font-light text-[#F5F0E8]">{stat.value}</p>
          </div>
        );
      })}
    </div>
  );
}
