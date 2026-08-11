import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { Plus, Edit, Trash2 } from 'lucide-react';
import AdminProductActions from '@/components/admin/AdminProductActions';

export default async function AdminProductsPage() {
  await requireAdmin();

  const products = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center pb-6 border-b border-[#F5F0E8]/10">
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96B] font-medium block">Inventory Catalog</span>
          <h1 className="font-serif text-3xl text-[#F5F0E8] font-light">PRODUCTS MANAGEMENT</h1>
        </div>
        <Link
          href="/admin/products/new"
          className="bg-[#C8A96B] hover:bg-[#D8B97B] text-[#080808] px-6 py-3 text-xs font-semibold uppercase tracking-widest transition-all shadow-lg flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Perfume</span>
        </Link>
      </div>

      <div className="glass-panel p-6 border border-[#C8A96B]/20">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-light">
            <thead>
              <tr className="border-b border-[#F5F0E8]/10 text-[10px] uppercase tracking-widest text-[#C8A96B]">
                <th className="py-3 px-4">Image</th>
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Family</th>
                <th className="py-3 px-4">Price</th>
                <th className="py-3 px-4">Stock</th>
                <th className="py-3 px-4">Featured</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5F0E8]/10">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-[#121212] transition-colors">
                  <td className="py-3 px-4">
                    <div className="relative w-12 h-14 bg-[#141414] overflow-hidden border border-[#F5F0E8]/10">
                      <Image src={p.image} alt={p.name} fill className="object-cover" />
                    </div>
                  </td>
                  <td className="py-3 px-4 font-serif text-base text-[#F5F0E8]">{p.name}</td>
                  <td className="py-3 px-4 text-[#C8A96B] uppercase tracking-wider text-[10px]">{p.fragranceFamily}</td>
                  <td className="py-3 px-4 font-serif text-sm text-[#F5F0E8]">${p.price}</td>
                  <td className="py-3 px-4 text-[#F5F0E8]/70">{p.stock} units</td>
                  <td className="py-3 px-4">
                    {p.isFeatured ? (
                      <span className="px-2 py-0.5 bg-[#C8A96B]/20 text-[#C8A96B] text-[9px] uppercase tracking-widest border border-[#C8A96B]/40">
                        Yes
                      </span>
                    ) : (
                      <span className="text-[#F5F0E8]/30">No</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <AdminProductActions slug={p.slug} />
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
